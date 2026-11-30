# 📘 TOEIC Hub

Site nhẹ cho lớp TOEIC 1:1 (Speaking + Writing): nhật ký buổi học, bài tập về nhà, viết bài + chấm điểm, ghi âm bài nói + chấm điểm.
HTML/JS thuần (không cần build) + Supabase, host miễn phí trên GitHub Pages.

## Tính năng
- **Buổi học**: giáo viên ghi nội dung, từ vựng, ghi chú; học sinh tự viết tóm tắt sau mỗi buổi.
- **Bài tập**: giao bài có hạn nộp (báo quá hạn), học sinh lưu nháp/nộp, giáo viên chấm điểm + nhận xét hoặc trả lại để sửa.
- **Writing**: 3 dạng bài TOEIC (Q1–5, Q6–7, Q8), ngân hàng đề, khung viết **chặn dán (paste)**, tắt kiểm tra chính tả, đồng hồ chỉ chạy khi đang gõ, tự lưu. Giáo viên chấm theo thang ETS, sửa trực tiếp trên bài, nhận xét.
- **Speaking**: 5 dạng bài TOEIC Speaking (Q1–2 đọc to, Q3–4 tả tranh, Q5–7, Q8–10, Q11). Ghi âm ngay trên trình duyệt với đồng hồ chuẩn bị + đồng hồ nói như thi thật (tự dừng khi hết giờ), ảnh đề cho Q3–4, bảng tự kiểm tra (ngắt nghỉ, ➚➘, trọng âm…), giáo viên nghe lại, chấm theo thang ETS và nhận xét.
- **Tổng quan**: chuỗi ngày học liên tiếp 🔥, bài cần làm, bài cần chấm, nhận xét mới.

## Cài đặt

### 1. Supabase
1. Tạo project tại https://supabase.com
2. **SQL Editor → New query** → dán toàn bộ `supabase/schema.sql` → **Run**
3. **Authentication → Sign In / Providers → Email**: tắt **Allow new users to sign up** (chỉ giáo viên tạo tài khoản).
4. **Authentication → Users → Add user → Create new user**: tạo tài khoản cho bạn và cho học sinh (tick **Auto Confirm User**).
5. Trong SQL Editor, biến tài khoản của bạn thành giáo viên:
   ```sql
   update public.profiles set role = 'teacher', full_name = 'Tên bạn' where email = 'email-cua-ban@gmail.com';
   update public.profiles set full_name = 'Tên học sinh', target_score = 750 where email = 'email-hoc-sinh@gmail.com';
   ```
6. **Project Settings → API**: copy **Project URL** và **anon public key** → dán vào `js/config.js`.

### 2. GitHub Pages
**Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)` → Save.
Site sẽ có tại `https://onemoreword123.github.io/toeic-hub/`.

Sau đó, trong Supabase **Authentication → URL Configuration**, đặt **Site URL** = địa chỉ trên.

## Thêm đề
Writing: sửa `js/prompts.js`. Speaking: sửa `js/speaking-prompts.js`.
