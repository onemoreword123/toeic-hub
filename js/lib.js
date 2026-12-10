import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export const configured = /^https:\/\//.test(SUPABASE_URL) && !SUPABASE_ANON_KEY.includes('PASTE');
export const sb = configured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// ---- app state ----
export const state = { user: null, profile: null, students: [], studentId: null };
export const isTeacher = () => state.profile?.role === 'teacher';
/** id của học sinh đang xem (giáo viên chọn ở thanh trên; học sinh = chính mình) */
export const sid = () => (isTeacher() ? state.studentId : state.user?.id);
export const currentStudent = () =>
  isTeacher() ? state.students.find((s) => s.id === state.studentId) : state.profile;

// ---- cleanup khi chuyển trang (timer, autosave…) ----
const leaveFns = [];
export const onLeave = (fn) => leaveFns.push(fn);
export function runLeave() {
  while (leaveFns.length) {
    try { leaveFns.pop()(); } catch (e) { console.error(e); }
  }
}

// ---- helpers ----
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export const nl2br = (s) => esc(s).replace(/\n/g, '<br>');

export function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
export function fmtDate(d) {
  if (!d) return '';
  const x = new Date(d.length === 10 ? d + 'T00:00:00' : d);
  return x.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
export function daysUntil(dateStr) {
  if (!dateStr) return null;
  const a = new Date(today() + 'T00:00:00'), b = new Date(dateStr + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}
export function dueLabel(dateStr) {
  const n = daysUntil(dateStr);
  if (n === null) return '<span class="muted">Không hạn</span>';
  if (n < 0) return `<span class="tag red">Quá hạn ${-n} ngày</span>`;
  if (n === 0) return '<span class="tag orange">Hạn hôm nay</span>';
  if (n === 1) return '<span class="tag orange">Hạn ngày mai</span>';
  return `<span class="tag">Còn ${n} ngày · ${fmtDate(dateStr)}</span>`;
}
export const wordCount = (t) => (String(t).trim().match(/\S+/g) || []).length;
export function fmtDuration(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Logo cây (SVG tự vẽ) */
export const TREE = `<svg class="tree" viewBox="0 0 64 64" aria-hidden="true">
  <path d="M29 40h6v17a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" fill="#8b5a2b"/>
  <path d="M32 47l-7-6M32 50l8-7" stroke="#8b5a2b" stroke-width="3" stroke-linecap="round"/>
  <circle cx="32" cy="24" r="17" fill="#15803d"/>
  <circle cx="19" cy="31" r="11" fill="#166534"/>
  <circle cx="45" cy="31" r="11" fill="#166534"/>
  <circle cx="26" cy="15" r="9" fill="#22c55e"/>
  <circle cx="39" cy="17" r="8" fill="#4ade80"/>
  <circle cx="24" cy="26" r="2.2" fill="#bbf7d0"/><circle cx="40" cy="28" r="1.8" fill="#bbf7d0"/>
</svg>`;

export const SKILL = { speaking: '🎤 Speaking', writing: '✍️ Writing', both: '🎤 + ✍️' };
export const STATUS = {
  assigned: '<span class="tag">Chưa nộp</span>',
  draft: '<span class="tag">Nháp</span>',
  submitted: '<span class="tag blue">Đã nộp · chờ chấm</span>',
  graded: '<span class="tag green">Đã chấm</span>',
};

export const store = {
  get(k) { try { return localStorage.getItem('toeichub:' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('toeichub:' + k, v); } catch { /* ignore */ } },
};

let toastTimer;
export function toast(msg, type = 'ok') {
  const el = $('#toast');
  el.textContent = msg;
  el.className = 'show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ''), 3200);
}

/** chạy query supabase; lỗi thì báo và ném ra */
export async function q(promise) {
  const { data, error } = await promise;
  if (error) {
    toast(error.message, 'err');
    throw error;
  }
  return data;
}

/** đọc form thành object */
export function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

/** Hoạt động trong N ngày gần nhất (để hiển thị chuỗi ngày học) */
export async function loadActivity(studentId, days = 14) {
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const [speaks, writings, hw, prog] = await Promise.all([
    q(sb.from('speakings').select('submitted_at,updated_at,attempts').eq('student_id', studentId).gte('updated_at', since)),
    q(sb.from('writings').select('submitted_at,updated_at,seconds_spent').eq('student_id', studentId).gte('updated_at', since)),
    q(sb.from('homework').select('submitted_at').eq('student_id', studentId).gte('submitted_at', since)),
    q(sb.from('lesson_progress').select('updated_at').eq('student_id', studentId).gte('updated_at', since)),
  ]);
  const set = new Set();
  const local = (iso) => {
    const d = new Date(iso);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  };
  speaks.forEach((s) => { if (s.attempts > 0) set.add(local(s.submitted_at || s.updated_at)); });
  writings.forEach((w) => { if (w.seconds_spent > 0) set.add(local(w.submitted_at || w.updated_at)); });
  hw.forEach((h) => h.submitted_at && set.add(local(h.submitted_at)));
  prog.forEach((p) => set.add(local(p.updated_at)));
  return set;
}

export function activityStrip(set, days = 14) {
  const cells = [];
  let streak = 0, counting = true;
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - i * 86400000);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    const key = d.toISOString().slice(0, 10);
    const on = set.has(key);
    if (counting) {
      if (on) streak++;
      else if (i > 0) counting = false; // hôm nay chưa học vẫn giữ chuỗi
    }
    cells.unshift(`<span class="day ${on ? 'on' : ''}" title="${fmtDate(key)}">${new Date(key + 'T00:00:00').getDate()}</span>`);
  }
  return `<div class="strip">${cells.join('')}</div>
    <p class="streak">${streak > 0 ? `🌱 Chuỗi <b>${streak}</b> ngày học liên tiếp` : 'Hôm nay bắt đầu một chuỗi mới nhé!'}</p>`;
}

// ---------------------------------------------------------------- 📧 gửi mail báo homework (giáo viên bấm duyệt)
export const mailedLabel = (h) => (h.emailed_at
  ? `<span class="tag green" title="Đã gửi mail">📧 đã gửi ${new Date(h.emailed_at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}</span>` : '');
export async function sendHomeworkMail(hwId, { ask = true } = {}) {
  const st = state.students.find((s) => s.id === state.studentId);
  const to = st?.contact_email;
  if (!to) { toast('Học sinh chưa có email nhận thư — thêm ở trang Học sinh.', 'err'); return false; }
  if (ask && !confirm(`📧 Gửi mail báo bài tập cho học sinh?\n\nTới: ${to}\nNội dung: Have fun practicing! + link bài`)) return false;
  const { data, error } = await sb.functions.invoke('send-homework-mail', { body: { homework_id: hwId } });
  if (error) {
    let msg = error.message;
    try { msg = (await error.context.json()).error || msg; } catch { /* giữ thông báo gốc */ }
    toast(msg, 'err');
    return false;
  }
  toast(`📧 Đã gửi mail tới ${data.to}`);
  return true;
}
