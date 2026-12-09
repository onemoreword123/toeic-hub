-- Gửi mail báo homework (đã chạy qua Supabase): email nhận thư của học sinh + thời điểm đã gửi
alter table public.profiles add column if not exists contact_email text;
alter table public.homework add column if not exists emailed_at timestamptz;
