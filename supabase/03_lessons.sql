-- =====================================================================
-- TOEIC Hub — Bài học trên lớp, ghi chú kiến thức, homework chấm tự động
-- Chạy 1 lần trong Supabase → SQL Editor → New query → Run
-- =====================================================================

-- 1. Homework gắn với bài học (chấm tự động)
alter table public.homework add column if not exists lesson_id  text;
alter table public.homework add column if not exists answers    jsonb not null default '{}'::jsonb;
alter table public.homework add column if not exists results    jsonb;
alter table public.homework add column if not exists auto_total int;

-- Học sinh được lưu nháp câu trả lời; hệ thống chấm (submit_homework) được ghi điểm
create or replace function public.guard_homework()
returns trigger language plpgsql set search_path = public as $$
declare sub text; st text; ans jsonb;
begin
  if coalesce(current_setting('app.grading', true), '') = 'on' then
    return new;  -- đang chấm tự động
  end if;
  if public.acting_as_student() then
    if old.status = 'graded' then
      raise exception 'Bài này đã được chấm, không sửa được nữa.';
    end if;
    sub := new.submission;
    st  := new.status;
    ans := new.answers;
    new := old;
    new.submission := sub;
    new.answers := ans;
    if st in ('assigned','submitted') and old.lesson_id is null then new.status := st; end if;
  end if;
  if new.status = 'submitted' and old.status is distinct from 'submitted' then
    new.submitted_at := now();
  end if;
  if new.status = 'graded' and old.status is distinct from 'graded' then
    new.graded_at := now();
  end if;
  return new;
end;
$$;

-- 2. Đáp án (ẩn với học sinh — chỉ giáo viên đọc được)
create table if not exists public.exercise_keys (
  lesson_id   text not null,
  exercise_id text not null,
  item_id     text not null,
  kind        text not null default 'class' check (kind in ('class','homework')),
  accepted    text[] not null,
  primary key (lesson_id, exercise_id, item_id)
);
alter table public.exercise_keys enable row level security;
drop policy if exists "keys teacher only" on public.exercise_keys;
create policy "keys teacher only" on public.exercise_keys for all to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

-- 3. Bài làm trên lớp + ghi chú kiến thức (mỗi học sinh × bài học × bài tập)
create table if not exists public.lesson_progress (
  student_id  uuid not null references public.profiles(id) on delete cascade,
  lesson_id   text not null,
  exercise_id text not null,
  answers     jsonb not null default '{}'::jsonb,
  results     jsonb,
  note        text not null default '',
  updated_at  timestamptz not null default now(),
  primary key (student_id, lesson_id, exercise_id)
);
alter table public.lesson_progress enable row level security;
drop policy if exists "progress select" on public.lesson_progress;
create policy "progress select" on public.lesson_progress for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "progress insert" on public.lesson_progress;
create policy "progress insert" on public.lesson_progress for insert to authenticated
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "progress update" on public.lesson_progress;
create policy "progress update" on public.lesson_progress for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "progress delete" on public.lesson_progress;
create policy "progress delete" on public.lesson_progress for delete to authenticated
  using (student_id = auth.uid() or public.is_teacher());

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at := now(); return new; end; $$;
drop trigger if exists touch_progress on public.lesson_progress;
create trigger touch_progress before insert or update on public.lesson_progress
  for each row execute function public.touch_updated_at();

-- 4. Chuẩn hóa câu trả lời: chữ thường, bỏ khoảng trắng thừa, bỏ dấu câu cuối
create or replace function public.norm_answer(t text)
returns text language sql immutable as $$
  select regexp_replace(
           regexp_replace(
             regexp_replace(lower(trim(translate(coalesce(t, ''), '’‘“”', '''''""'))), '\s+', ' ', 'g'),
           '\s+([.,!?;:])', '\1', 'g'),
         '[.!?,;:\s]+$', '')
$$;

-- 5. Kiểm tra 1 bài tập trên lớp (trả về đúng/sai + đáp án)
create or replace function public.check_exercise(p_lesson text, p_exercise text, p_answers jsonb)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare k record; res jsonb := '{}'::jsonb; given text;
begin
  if auth.uid() is null then raise exception 'Chưa đăng nhập'; end if;
  for k in select * from public.exercise_keys
           where lesson_id = p_lesson and exercise_id = p_exercise loop
    if k.kind = 'homework' and not public.is_teacher() then
      raise exception 'Bài tập về nhà được chấm khi nộp bài.';
    end if;
    given := p_answers ->> k.item_id;
    res := res || jsonb_build_object(k.item_id, jsonb_build_object(
      'ok', exists (select 1 from unnest(k.accepted) a where public.norm_answer(a) = public.norm_answer(given)),
      'answer', k.accepted[1]));
  end loop;
  return res;
end;
$$;

-- 6. Nộp homework → chấm tự động, lưu điểm
create or replace function public.submit_homework(p_homework uuid, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.homework; k record; res jsonb := '{}'::jsonb; ok boolean; n int := 0; c int := 0; given text;
begin
  select * into h from public.homework where id = p_homework;
  if not found then raise exception 'Không tìm thấy bài tập.'; end if;
  if h.student_id <> auth.uid() and not public.is_teacher() then raise exception 'Không có quyền.'; end if;
  if h.status = 'graded' then raise exception 'Bài này đã được chấm.'; end if;
  if h.lesson_id is null then raise exception 'Bài này không chấm tự động.'; end if;

  for k in select * from public.exercise_keys
           where lesson_id = h.lesson_id and kind = 'homework'
           order by exercise_id, item_id loop
    given := p_answers -> k.exercise_id ->> k.item_id;
    ok := exists (select 1 from unnest(k.accepted) a where public.norm_answer(a) = public.norm_answer(given));
    n := n + 1;
    if ok then c := c + 1; end if;
    res := jsonb_set(res, array[k.exercise_id],
             coalesce(res -> k.exercise_id, '{}'::jsonb)
             || jsonb_build_object(k.item_id, jsonb_build_object('ok', ok, 'answer', k.accepted[1])));
  end loop;
  if n = 0 then
    raise exception 'Chưa có đáp án cho bài này — giáo viên cần chạy file đáp án của bài học.';
  end if;

  perform set_config('app.grading', 'on', true);
  update public.homework
     set answers = p_answers, results = res, score = c, auto_total = n,
         status = 'graded', submitted_at = now(), graded_at = now()
   where id = p_homework;
  perform set_config('app.grading', 'off', true);
  return jsonb_build_object('score', c, 'total', n, 'results', res);
end;
$$;

grant select, insert, update, delete on public.lesson_progress, public.exercise_keys to authenticated;
grant execute on function public.check_exercise(text, text, jsonb) to authenticated;
grant execute on function public.submit_homework(uuid, jsonb) to authenticated;
grant execute on function public.norm_answer(text) to authenticated;

create index if not exists progress_student_lesson_idx on public.lesson_progress (student_id, lesson_id);

-- 7. Cập nhật trực tiếp giữa màn hình giáo viên và học sinh khi học trên lớp
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'lesson_progress') then
    alter publication supabase_realtime add table public.lesson_progress;
  end if;
end $$;

-- 8. Chỉ người đã đăng nhập mới gọi được các hàm (đã áp dụng trên project)
revoke execute on function public.check_exercise(text, text, jsonb) from public, anon;
revoke execute on function public.submit_homework(uuid, jsonb) from public, anon;
revoke execute on function public.is_teacher() from public, anon;
revoke execute on function public.acting_as_student() from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.check_exercise(text, text, jsonb) to authenticated;
grant execute on function public.submit_homework(uuid, jsonb) to authenticated;
grant execute on function public.is_teacher() to authenticated;
grant execute on function public.acting_as_student() to authenticated;
