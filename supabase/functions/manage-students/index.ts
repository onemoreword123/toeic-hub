// Edge Function: giáo viên tạo tài khoản học sinh, đổi mật khẩu.
// Chạy trên máy chủ Supabase (có quyền quản trị) — trang web không bao giờ thấy khóa quản trị.
import { createClient } from 'npm:@supabase/supabase-js@2';

const DOMAIN = 'example.com'; // tên đăng nhập "minh" = email "minh@example.com" (khớp js/config.js)
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  try {
    const url = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

    // 1. Người gọi phải là giáo viên
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: { user }, error: userErr } = await admin.auth.getUser(token);
    if (userErr || !user) return json({ error: 'Bạn cần đăng nhập lại.' }, 401);
    const { data: me, error: meErr } = await admin.from('profiles').select('role').eq('id', user.id).single();
    if (meErr) return json({ error: 'Lỗi đọc hồ sơ: ' + meErr.message }, 500);
    if (me?.role !== 'teacher') return json({ error: 'Chỉ giáo viên mới làm được việc này.' }, 403);

    const body = await req.json().catch(() => ({}));
    const password = String(body.password ?? '');
    const checkPassword = () => (password.length < 6 ? 'Mật khẩu cần ít nhất 6 ký tự.' : null);

    // 2. Tạo học sinh
    if (body.action === 'create') {
      const username = String(body.username ?? '').trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
        return json({ error: 'Tên đăng nhập 3–30 ký tự, chỉ gồm chữ không dấu, số và . _ -' }, 400);
      }
      const bad = checkPassword();
      if (bad) return json({ error: bad }, 400);
      const fullName = String(body.full_name ?? '').trim().slice(0, 80) || username;
      const target = Number(body.target_score) || null;
      const email = `${username}@${DOMAIN}`;

      const { data, error } = await admin.auth.admin.createUser({
        email, password, email_confirm: true, user_metadata: { full_name: fullName },
      });
      if (error) {
        const taken = /already|registered|exists/i.test(error.message);
        return json({ error: taken ? 'Tên đăng nhập này đã có người dùng.' : error.message }, 400);
      }
      const { error: pErr } = await admin.from('profiles').upsert({
        id: data.user.id, email, full_name: fullName, role: 'student', target_score: target,
      });
      if (pErr) return json({ error: pErr.message }, 500);
      return json({ ok: true, id: data.user.id, username });
    }

    // 3. Đổi mật khẩu cho học sinh
    if (body.action === 'reset_password') {
      const bad = checkPassword();
      if (bad) return json({ error: bad }, 400);
      const { data: target } = await admin.from('profiles').select('role').eq('id', body.id).single();
      if (target?.role !== 'student') return json({ error: 'Chỉ đổi được mật khẩu của học sinh.' }, 400);
      const { error } = await admin.auth.admin.updateUserById(String(body.id), { password });
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    return json({ error: 'Yêu cầu không hợp lệ.' }, 400);
  } catch (e) {
    return json({ error: String((e as Error)?.message || e) }, 500);
  }
});
