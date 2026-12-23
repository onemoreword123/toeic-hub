import { sb, configured, state, isTeacher, $, esc, q, store, toast, runLeave, TREE } from './lib.js';
import { USERNAME_DOMAIN } from './config.js';
import dashboard from './views/dashboard.js';
import log from './views/lessons.js';
import classes from './views/classes.js';
import students from './views/students.js';
import homework from './views/homework.js';
import writing from './views/writing.js';
import speaking from './views/speaking.js';
import './fx.js'; // hiệu ứng giao diện

const routes = { '': dashboard, lessons: classes, log, homework, speaking, writing, students };
const NAV = [
  ['', 'Tổng quan'],
  ['lessons', 'Bài học'],
  ['homework', 'Bài tập'],
  ['speaking', 'Speaking'],
  ['writing', 'Writing'],
];

async function boot() {
  const app = $('#app');
  if (!configured) {
    app.innerHTML = `<div class="center-card card">
      <h1>🌳 TOEIC Hub</h1>
      <p>Chưa kết nối Supabase. Mở file <code>js/config.js</code> và dán <b>Project URL</b> và <b>anon key</b>
      (Supabase → Project Settings → API).</p></div>`;
    return;
  }
  const { data: { session } } = await sb.auth.getSession();
  if (session) await loadUser(session.user).catch(() => {});
  sb.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') {
      Object.assign(state, { user: null, profile: null, students: [], studentId: null });
      route();
    }
  });
  window.addEventListener('hashchange', route);
  route();
}

async function loadUser(user) {
  state.user = user;
  let { data: profile, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (!error && !profile) {
    // tài khoản tạo trước khi chạy schema → tự tạo hồ sơ học sinh
    const name = (user.email || '').split('@')[0];
    ({ data: profile, error } = await sb.from('profiles')
      .insert({ id: user.id, email: user.email, full_name: name }).select().maybeSingle());
  }
  if (error || !profile) {
    state.profile = null;
    toast(error ? `Lỗi đọc hồ sơ: ${error.message}` : 'Không tìm thấy hồ sơ. Bạn đã chạy supabase/schema.sql chưa?', 'err');
    console.error('profile load', error);
    return;
  }
  state.profile = profile;
  if (isTeacher()) {
    state.students = await q(sb.from('profiles').select('id,full_name,email,target_score,contact_email')
      .eq('role', 'student').order('full_name'));
    const saved = store.get('studentId');
    state.studentId = state.students.find((s) => s.id === saved)?.id || state.students[0]?.id || null;
  }
}

function route() {
  runLeave();
  const app = $('#app');
  if (!state.user || !state.profile) return renderLogin(app);

  const [name = '', ...params] = location.hash.replace(/^#\/?/, '').split('/');
  const view = routes[name] || dashboard;
  renderShell(app, name === 'log' ? 'lessons' : routes[name] ? name : '');
  const main = $('#main');

  if (isTeacher() && !state.studentId && name !== 'students') {
    main.innerHTML = `<div class="card"><h2>Chưa có học sinh</h2>
      <p>Vào trang <a href="#/students">👩‍🎓 Học sinh</a> để tạo tài khoản cho học sinh đầu tiên.</p></div>`;
    return;
  }
  main.innerHTML = '<p class="muted">Đang tải…</p>';
  Promise.resolve(view(main, params)).catch((e) => {
    console.error(e);
    main.innerHTML = `<div class="card"><p class="err">Có lỗi: ${esc(e.message || e)}</p></div>`;
  });
}

function renderShell(app, active) {
  const p = state.profile;
  const studentPicker = isTeacher()
    ? `<label class="picker">Học sinh:
        <select id="studentSel">${state.students.map((s) =>
          `<option value="${s.id}" ${s.id === state.studentId ? 'selected' : ''}>${esc(s.full_name || s.email)}</option>`).join('')}
        </select></label>`
    : '';
  app.innerHTML = `
    <header class="top">
      <a class="brand" href="#/">${TREE}<span>TOEIC Hub</span></a>
      <nav>${[...NAV, ...(isTeacher() ? [['students', 'Học sinh']] : [])].map(([h, label]) =>
        `<a href="#/${h}" class="${h === active ? 'active' : ''}">${label}</a>`).join('')}</nav>
      <div class="who">
        ${studentPicker}
        <span class="me">${esc(p.full_name || p.email)}${isTeacher() ? ' <span class="tag">GV</span>' : ''}</span>
        <button class="ghost small" id="logout">Đăng xuất</button>
      </div>
    </header>
    <main id="main"></main>`;
  $('#logout').onclick = () => sb.auth.signOut();
  const sel = $('#studentSel');
  if (sel) sel.onchange = () => {
    state.studentId = sel.value;
    store.set('studentId', sel.value);
    route();
  };
}

function renderLogin(app) {
  app.innerHTML = `
    <div class="center-card card">
      <div class="login-logo">${TREE}</div>
      <h1>TOEIC Hub</h1>
      <p class="muted">Speaking & Writing · lớp 1:1 · mỗi ngày lớn thêm một chút 🌱</p>
      <form id="loginForm" class="stack">
        <label>Tên đăng nhập hoặc email <input name="email" required autocomplete="username" autocapitalize="none" spellcheck="false"></label>
        <label>Mật khẩu <input name="password" type="password" required autocomplete="current-password"></label>
        <button type="submit">Đăng nhập</button>
        <p class="muted small">Chưa có tài khoản? Nhờ giáo viên tạo cho bạn.</p>
      </form>
    </div>`;
  $('#loginForm').onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    let { email, password } = Object.fromEntries(new FormData(e.target));
    email = email.trim().toLowerCase();
    if (!email.includes('@')) email = `${email}@${USERNAME_DOMAIN}`;
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      const m = error.message || '';
      toast(/invalid login/i.test(m) ? 'Sai tên đăng nhập/email hoặc mật khẩu'
        : /not confirmed/i.test(m) ? 'Tài khoản chưa được xác nhận (Auto Confirm User)'
        : m, 'err');
      btn.disabled = false;
      return;
    }
    await loadUser(data.user).catch(() => {});
    if (!state.profile) btn.disabled = false;
    route();
  };
}

boot();
