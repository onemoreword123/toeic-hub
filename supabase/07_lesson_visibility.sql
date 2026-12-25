-- Giáo viên mở / ẩn bài học với học sinh ngay trên site
create table if not exists public.lesson_visibility (
  lesson_id text primary key,
  visible boolean not null,
  updated_at timestamptz not null default now()
);
alter table public.lesson_visibility enable row level security;
create policy "lesson_visibility read" on public.lesson_visibility for select to authenticated using (true);
create policy "lesson_visibility teacher insert" on public.lesson_visibility for insert to authenticated with check (public.is_teacher());
create policy "lesson_visibility teacher update" on public.lesson_visibility for update to authenticated using (public.is_teacher()) with check (public.is_teacher());
