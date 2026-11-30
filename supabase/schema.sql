-- =====================================================================
-- TOEIC Hub — Supabase schema
-- Chạy toàn bộ file này 1 lần trong Supabase → SQL Editor → New query → Run
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. PROFILES (mỗi tài khoản = 1 profile; role = teacher | student)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text,
  full_name    text not null default '',
  role         text not null default 'student' check (role in ('teacher','student')),
  target_score int,
  created_at   timestamptz not null default now()
);

-- Hàm kiểm tra người đang đăng nhập có phải giáo viên không
create or replace function public.is_teacher()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;

-- "Người dùng là học sinh" = đang đăng nhập (auth.uid() có giá trị) và không phải giáo viên.
-- Khi chạy trong SQL Editor, auth.uid() = null → được sửa mọi thứ.
create or replace function public.acting_as_student()
returns boolean
language sql stable security definer set search_path = public
as $$
  select auth.uid() is not null and not public.is_teacher();
$$;

-- Tự tạo profile khi có user mới
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email,
          coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Học sinh không tự đổi role của mình
create or replace function public.guard_profile()
returns trigger language plpgsql set search_path = public as $$
begin
  if public.acting_as_student() then
    new.role := old.role;
    new.id   := old.id;
  end if;
  return new;
end;
$$;
drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles
  for each row execute function public.guard_profile();

-- ---------------------------------------------------------------------
-- 2. LESSONS — nhật ký buổi học 1:1
-- ---------------------------------------------------------------------
create table if not exists public.lessons (
  id                 uuid primary key default gen_random_uuid(),
  student_id         uuid not null references public.profiles(id) on delete cascade,
  lesson_date        date not null default current_date,
  skill              text not null default 'listening' check (skill in ('listening','writing','both')),
  topic              text not null,
  content            text not null default '',
  vocabulary         text not null default '',
  teacher_notes      text not null default '',
  student_reflection text not null default '',
  created_at         timestamptz not null default now()
);

-- Học sinh chỉ được sửa phần "tự tóm tắt" của mình
create or replace function public.guard_lesson()
returns trigger language plpgsql set search_path = public as $$
declare r text;
begin
  if public.acting_as_student() then
    r := new.student_reflection;
    new := old;
    new.student_reflection := r;
  end if;
  return new;
end;
$$;
drop trigger if exists guard_lesson on public.lessons;
create trigger guard_lesson before update on public.lessons
  for each row execute function public.guard_lesson();

-- ---------------------------------------------------------------------
-- 3. HOMEWORK — bài tập về nhà
-- ---------------------------------------------------------------------
create table if not exists public.homework (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles(id) on delete cascade,
  skill        text not null default 'listening' check (skill in ('listening','writing','both')),
  title        text not null,
  instructions text not null default '',
  due_date     date,
  status       text not null default 'assigned' check (status in ('assigned','submitted','graded')),
  submission   text not null default '',
  submitted_at timestamptz,
  score        numeric,
  feedback     text not null default '',
  graded_at    timestamptz,
  created_at   timestamptz not null default now()
);

-- Học sinh: chỉ sửa bài làm + nộp; không sửa điểm/nhận xét; bài đã chấm thì khóa
create or replace function public.guard_homework()
returns trigger language plpgsql set search_path = public as $$
declare sub text; st text;
begin
  if public.acting_as_student() then
    if old.status = 'graded' then
      raise exception 'Bài này đã được chấm, không sửa được nữa.';
    end if;
    sub := new.submission;
    st  := new.status;
    new := old;
    new.submission := sub;
    if st in ('assigned','submitted') then new.status := st; end if;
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
drop trigger if exists guard_homework on public.homework;
create trigger guard_homework before update on public.homework
  for each row execute function public.guard_homework();

-- ---------------------------------------------------------------------
-- 4. WRITINGS — bài viết TOEIC Writing (Q1–5 sentence, Q6–7 email, Q8 essay)
-- ---------------------------------------------------------------------
create table if not exists public.writings (
  id             uuid primary key default gen_random_uuid(),
  student_id     uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  task_type      text not null check (task_type in ('sentence','email','essay')),
  prompt         text not null default '',
  content        text not null default '',
  word_count     int  not null default 0,
  seconds_spent  int  not null default 0,
  paste_attempts int  not null default 0,
  status         text not null default 'draft' check (status in ('draft','submitted','graded')),
  assigned_by_teacher boolean not null default false,
  score          numeric,
  max_score      numeric,
  corrected      text not null default '',
  feedback       text not null default '',
  submitted_at   timestamptz,
  graded_at      timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create or replace function public.guard_writing()
returns trigger language plpgsql set search_path = public as $$
declare
  c text; wc int; secs int; pastes int; st text; pr text; tt text;
begin
  if public.acting_as_student() then
    if tg_op = 'INSERT' then
      new.score := null; new.corrected := ''; new.feedback := '';
      new.graded_at := null; new.assigned_by_teacher := false;
      if new.status not in ('draft','submitted') then new.status := 'draft'; end if;
    else
      if old.status <> 'draft' then
        raise exception 'Bài đã nộp — chờ giáo viên chấm hoặc trả lại để sửa.';
      end if;
      c := new.content; wc := new.word_count; secs := new.seconds_spent;
      pastes := new.paste_attempts; st := new.status; pr := new.prompt; tt := new.task_type;
      new := old;
      new.content := c; new.word_count := wc;
      new.seconds_spent := greatest(old.seconds_spent, secs);
      new.paste_attempts := greatest(old.paste_attempts, pastes);
      if st in ('draft','submitted') then new.status := st; end if;
      -- đề do giáo viên giao thì học sinh không đổi đề
      if not old.assigned_by_teacher then new.prompt := pr; new.task_type := tt; end if;
    end if;
  end if;

  if tg_op = 'INSERT' then
    if new.status = 'submitted' then new.submitted_at := now(); end if;
  else
    if new.status = 'submitted' and old.status is distinct from 'submitted' then
      new.submitted_at := now();
    end if;
    if new.status = 'graded' and old.status is distinct from 'graded' then
      new.graded_at := now();
    end if;
  end if;
  -- thang điểm ETS: Q1–5 = 0–3, Q6–7 = 0–4, Q8 = 0–5
  new.max_score := case new.task_type when 'sentence' then 3 when 'email' then 4 else 5 end;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists guard_writing on public.writings;
create trigger guard_writing before insert or update on public.writings
  for each row execute function public.guard_writing();

-- ---------------------------------------------------------------------
-- 5. LISTENING_LOGS — nhật ký luyện nghe
-- ---------------------------------------------------------------------
create table if not exists public.listening_logs (
  id              uuid primary key default gen_random_uuid(),
  student_id      uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  log_date        date not null default current_date,
  source          text not null default '',
  part            int check (part between 1 and 4),      -- null = full test
  correct         int not null check (correct >= 0),
  total           int not null check (total > 0),
  minutes         int,
  mistakes        text not null default '',
  teacher_comment text not null default '',
  created_at      timestamptz not null default now(),
  check (correct <= total)
);

create or replace function public.guard_listening()
returns trigger language plpgsql set search_path = public as $$
begin
  if public.acting_as_student() then
    if tg_op = 'INSERT' then
      new.teacher_comment := '';
    else
      new.teacher_comment := old.teacher_comment;
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists guard_listening on public.listening_logs;
create trigger guard_listening before insert or update on public.listening_logs
  for each row execute function public.guard_listening();

-- ---------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY
--    Giáo viên: thấy và sửa tất cả. Học sinh: chỉ dữ liệu của mình.
-- ---------------------------------------------------------------------
alter table public.profiles       enable row level security;
alter table public.lessons        enable row level security;
alter table public.homework       enable row level security;
alter table public.writings       enable row level security;
alter table public.listening_logs enable row level security;

-- profiles
drop policy if exists "profiles select" on public.profiles;
create policy "profiles select" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_teacher());
-- dự phòng: tài khoản tạo trước khi chạy schema tự tạo hồ sơ (luôn là học sinh)
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert to authenticated
  with check (id = auth.uid() and role = 'student');
drop policy if exists "profiles update" on public.profiles;
create policy "profiles update" on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_teacher())
  with check (id = auth.uid() or public.is_teacher());

-- lessons: giáo viên tạo/xóa; học sinh xem + viết tóm tắt
drop policy if exists "lessons select" on public.lessons;
create policy "lessons select" on public.lessons for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "lessons insert" on public.lessons;
create policy "lessons insert" on public.lessons for insert to authenticated
  with check (public.is_teacher());
drop policy if exists "lessons update" on public.lessons;
create policy "lessons update" on public.lessons for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "lessons delete" on public.lessons;
create policy "lessons delete" on public.lessons for delete to authenticated
  using (public.is_teacher());

-- homework: giáo viên giao/xóa; học sinh làm + nộp
drop policy if exists "homework select" on public.homework;
create policy "homework select" on public.homework for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "homework insert" on public.homework;
create policy "homework insert" on public.homework for insert to authenticated
  with check (public.is_teacher());
drop policy if exists "homework update" on public.homework;
create policy "homework update" on public.homework for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "homework delete" on public.homework;
create policy "homework delete" on public.homework for delete to authenticated
  using (public.is_teacher());

-- writings: học sinh tự viết bài; giáo viên giao đề + chấm
drop policy if exists "writings select" on public.writings;
create policy "writings select" on public.writings for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "writings insert" on public.writings;
create policy "writings insert" on public.writings for insert to authenticated
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "writings update" on public.writings;
create policy "writings update" on public.writings for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "writings delete" on public.writings;
create policy "writings delete" on public.writings for delete to authenticated
  using (public.is_teacher() or (student_id = auth.uid() and status = 'draft' and not assigned_by_teacher));

-- listening_logs: học sinh tự ghi; giáo viên nhận xét
drop policy if exists "listening select" on public.listening_logs;
create policy "listening select" on public.listening_logs for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "listening insert" on public.listening_logs;
create policy "listening insert" on public.listening_logs for insert to authenticated
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "listening update" on public.listening_logs;
create policy "listening update" on public.listening_logs for update to authenticated
  using (student_id = auth.uid() or public.is_teacher())
  with check (student_id = auth.uid() or public.is_teacher());
drop policy if exists "listening delete" on public.listening_logs;
create policy "listening delete" on public.listening_logs for delete to authenticated
  using (student_id = auth.uid() or public.is_teacher());

-- Quyền truy cập cho người dùng đã đăng nhập (project Supabase mới không tự cấp)
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;

-- Indexes
create index if not exists lessons_student_idx   on public.lessons (student_id, lesson_date desc);
create index if not exists homework_student_idx  on public.homework (student_id, status);
create index if not exists writings_student_idx  on public.writings (student_id, status);
create index if not exists listening_student_idx on public.listening_logs (student_id, log_date);

-- =====================================================================
-- SAU KHI TẠO TÀI KHOẢN CỦA BẠN (Authentication → Users → Add user),
-- chạy dòng dưới (đổi email) để biến tài khoản đó thành GIÁO VIÊN:
--
--   update public.profiles set role = 'teacher', full_name = 'Tên của bạn'
--   where email = 'email-cua-ban@gmail.com';
--
-- Đặt tên + điểm mục tiêu cho học sinh:
--
--   update public.profiles set full_name = 'Nguyễn Văn A', target_score = 750
--   where email = 'email-hoc-sinh@gmail.com';
-- =====================================================================
