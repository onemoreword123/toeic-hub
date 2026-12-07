-- =====================================================================
-- TOEIC Hub — Homework chọn bài (đã áp dụng trên project qua Claude)
--  * homework.exercises: danh sách bài giáo viên chọn (cả bài trên lớp lẫn bài về nhà)
--  * check_exercise: học sinh không bấm Kiểm tra được với bài đang là homework chưa nộp
--  * submit_homework: chấm đúng các bài đã chọn; homework chỉ có bài nói → chờ giáo viên chấm
--  * Quyền bảng cho service_role (Edge Function manage-students) + quyền mặc định cho bảng mới
-- =====================================================================
alter table public.homework add column if not exists exercises text[];

grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
grant execute on all functions in schema public to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;

-- (Nội dung đầy đủ của check_exercise và submit_homework: xem migration
--  "homework_selected_exercises" trong Supabase → Database → Migrations.)
