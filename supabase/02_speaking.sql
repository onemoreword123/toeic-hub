-- =====================================================================
-- TOEIC Hub — chuyển từ Listening sang SPEAKING
-- Chạy 1 lần trong Supabase → SQL Editor → New query → Run
-- (Nếu cài mới từ đầu thì chỉ cần schema.sql, file này đã nằm trong đó.)
-- =====================================================================

-- 1. Kỹ năng: listening → speaking
alter table public.lessons  drop constraint if exists lessons_skill_check;
alter table public.homework drop constraint if exists homework_skill_check;
update public.lessons  set skill = 'speaking' where skill = 'listening';
update public.homework set skill = 'speaking' where skill = 'listening';
alter table public.lessons  add constraint lessons_skill_check  check (skill in ('speaking','writing','both'));
alter table public.homework add constraint homework_skill_check check (skill in ('speaking','writing','both'));
alter table public.lessons  alter column skill set default 'speaking';
alter table public.homework alter column skill set default 'speaking';

-- 2. Bỏ bảng listening (chưa dùng)
drop table if exists public.listening_logs cascade;
drop function if exists public.guard_listening();

-- 3. SPEAKINGS — bài nói TOEIC Speaking (ghi âm)
create table if not exists public.speakings (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  task_type           text not null check (task_type in
                        ('read_aloud','describe_picture','respond_questions','respond_info','opinion')),
  prompt              text not null default '',
  image_path          text,              -- ảnh đề (Q3–4), lưu trong bucket "speaking"
  audio_path          text,              -- file ghi âm, lưu trong bucket "speaking"
  duration_sec        int  not null default 0,
  attempts            int  not null default 0,   -- số lần ghi âm lại
  self_check          jsonb not null default '[]'::jsonb,
  status              text not null default 'draft' check (status in ('draft','submitted','graded')),
  assigned_by_teacher boolean not null default false,
  score               numeric,
  max_score           numeric,
  feedback            text not null default '',
  submitted_at        timestamptz,
  graded_at           timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create or replace function public.guard_speaking()
returns trigger language plpgsql set search_path = public as $$
declare
  ap text; dur int; att int; sc jsonb; st text; pr text; tt text; img text;
begin
  if public.acting_as_student() then
    if tg_op = 'INSERT' then
      new.score := null; new.feedback := ''; new.graded_at := null; new.assigned_by_teacher := false;
      if new.status not in ('draft','submitted') then new.status := 'draft'; end if;
    else
      if old.status <> 'draft' then
        raise exception 'Bài đã nộp — chờ giáo viên chấm hoặc trả lại để làm lại.';
      end if;
      ap := new.audio_path; dur := new.duration_sec; att := new.attempts; sc := new.self_check;
      st := new.status; pr := new.prompt; tt := new.task_type; img := new.image_path;
      new := old;
      new.audio_path := ap; new.duration_sec := dur; new.self_check := sc;
      new.attempts := greatest(old.attempts, att);
      if st in ('draft','submitted') then new.status := st; end if;
      if not old.assigned_by_teacher then
        new.prompt := pr; new.task_type := tt; new.image_path := img;
      end if;
    end if;
  end if;

  if tg_op = 'INSERT' then
    if new.status = 'submitted' then new.submitted_at := now(); end if;
  else
    if new.status = 'submitted' and old.status is distinct from 'submitted' then new.submitted_at := now(); end if;
    if new.status = 'graded' and old.status is distinct from 'graded' then new.graded_at := now(); end if;
  end if;
  -- thang điểm ETS: Q1–10 = 0–3, Q11 = 0–5
  new.max_score := case new.task_type when 'opinion' then 5 else 3 end;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists guard_speaking on public.speakings;
create trigger guard_speaking before insert or update on public.speakings
  for each row execute function public.guard_speaking();

alter table public.speakings enable row level security;
drop policy if exists "speakings select" on public.speakings;
create policy "speakings select" on public.speakings for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "speakings insert" on public.speakings;
create policy "speakings insert" on public.speakings for insert to authenticated
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "speakings update" on public.speakings;
create policy "speakings update" on public.speakings for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "speakings delete" on public.speakings;
create policy "speakings delete" on public.speakings for delete to authenticated
  using (public.is_teacher() or (student_id = auth.uid() and status = 'draft' and not assigned_by_teacher));

create index if not exists speakings_student_idx on public.speakings (student_id, status);

-- quyền truy cập cho người dùng đã đăng nhập (mọi bảng của site)
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;

-- dự phòng: tài khoản tạo trước khi chạy schema tự tạo hồ sơ (luôn là học sinh)
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert to authenticated
  with check (id = auth.uid() and role = 'student');
insert into public.profiles (id, email, full_name)
select id, email, split_part(email, '@', 1) from auth.users
on conflict (id) do nothing;

-- 4. Kho file ghi âm + ảnh (riêng tư). Mỗi học sinh 1 thư mục = id của mình.
insert into storage.buckets (id, name, public)
values ('speaking', 'speaking', false)
on conflict (id) do nothing;

drop policy if exists "speaking files read" on storage.objects;
create policy "speaking files read" on storage.objects for select to authenticated
  using (bucket_id = 'speaking' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));
drop policy if exists "speaking files upload" on storage.objects;
create policy "speaking files upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'speaking' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));
drop policy if exists "speaking files update" on storage.objects;
create policy "speaking files update" on storage.objects for update to authenticated
  using (bucket_id = 'speaking' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));
drop policy if exists "speaking files delete" on storage.objects;
create policy "speaking files delete" on storage.objects for delete to authenticated
  using (bucket_id = 'speaking' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));
