// Edge Function: giáo viên bấm "📧 Gửi mail" → gửi thư báo homework (kèm link) cho học sinh qua Gmail của giáo viên.
// Cần 2 secret trong Supabase (Edge Functions → Secrets): GMAIL_USER, GMAIL_APP_PASSWORD (mật khẩu ứng dụng 16 ký tự).
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6';

const SITE = 'https://onemoreword123.github.io/toeic-hub/';
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const vnDate = (d: string) => { const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}`; };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      { auth: { persistSession: false, autoRefreshToken: false } });

    // 1. Chỉ giáo viên
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: { user } } = await admin.auth.getUser(token);
    if (!user) return json({ error: 'Bạn cần đăng nhập lại.' }, 401);
    const { data: me } = await admin.from('profiles').select('role,full_name').eq('id', user.id).single();
    if (me?.role !== 'teacher') return json({ error: 'Chỉ giáo viên mới gửi được mail.' }, 403);

    const gUser = Deno.env.get('GMAIL_USER');
    const gPass = Deno.env.get('GMAIL_APP_PASSWORD');
    if (!gUser || !gPass) return json({ error: 'Chưa cài Gmail: thêm secret GMAIL_USER và GMAIL_APP_PASSWORD trong Supabase.' }, 500);

    // 2. Homework + học sinh
    const { homework_id } = await req.json().catch(() => ({}));
    const { data: h, error: hErr } = await admin.from('homework')
      .select('id,title,due_date,status,student_id').eq('id', homework_id).single();
    if (hErr || !h) return json({ error: 'Không tìm thấy homework.' }, 404);
    const { data: st } = await admin.from('profiles').select('full_name,contact_email').eq('id', h.student_id).single();
    const to = st?.contact_email?.trim();
    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      return json({ error: 'Học sinh chưa có email nhận thư — thêm ở trang Học sinh.' }, 400);
    }

    // 3. Soạn và gửi
    const link = `${SITE}#/homework/${h.id}`;
    const due = h.due_date ? `Hạn nộp: <b>${vnDate(h.due_date)}</b>` : 'Không có hạn nộp cố định.';
    const html = `
      <div style="font-family:Arial,sans-serif;font-size:15px;color:#1b2b20;max-width:520px">
        <p>Chào ${esc(st?.full_name || 'em')},</p>
        <p>Cô vừa giao bài tập về nhà mới: <b>${esc(h.title)}</b>.<br>${due}</p>
        <p style="margin:22px 0"><a href="${link}" style="background:#14532d;color:#fff;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Mở bài tập →</a></p>
        <p style="color:#5b6b60;font-size:13px">Nếu nút không bấm được, mở link này: <br><a href="${link}">${link}</a></p>
        <p>Chúc em học tốt!<br>${esc(me.full_name || '')}</p>
      </div>`;
    const text = `Chào ${st?.full_name || 'em'},\n\nCô vừa giao bài tập về nhà mới: ${h.title}.\n${
      h.due_date ? `Hạn nộp: ${vnDate(h.due_date)}` : 'Không có hạn nộp cố định.'}\n\nMở bài tập: ${link}\n\nChúc em học tốt!\n${me.full_name || ''}`;

    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: gUser, pass: gPass.replace(/\s+/g, '') },
    });
    try {
      await transport.sendMail({
        from: `"${(me.full_name || 'TOEIC Hub').replace(/"/g, '')} · TOEIC Hub" <${gUser}>`,
        to, subject: `📚 Bài tập mới: ${h.title}`, text, html,
      });
    } catch (e) {
      const msg = String((e as Error).message || e);
      return json({ error: /535|Invalid login|BadCredentials/i.test(msg)
        ? 'Gmail từ chối đăng nhập — kiểm tra lại GMAIL_USER và mật khẩu ứng dụng.' : 'Gửi mail lỗi: ' + msg }, 502);
    }

    const emailed_at = new Date().toISOString();
    await admin.from('homework').update({ emailed_at }).eq('id', h.id);
    return json({ ok: true, to, emailed_at });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
