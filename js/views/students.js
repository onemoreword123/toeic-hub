// Trang Học sinh (chỉ giáo viên): thêm tài khoản, đổi mật khẩu, sửa tên / điểm mục tiêu.
import { sb, q, state, isTeacher, esc, fmtDate, toast, store, $, $$ } from '../lib.js';
import { USERNAME_DOMAIN } from '../config.js';

const userOf = (email = '') => (email.endsWith('@' + USERNAME_DOMAIN) ? email.split('@')[0] : email);
const SITE = location.origin + location.pathname;

function randomPassword() {
  const words = ['tree', 'leaf', 'sun', 'rain', 'sky', 'star', 'moon', 'river', 'green', 'happy'];
  const pick = () => words[crypto.getRandomValues(new Uint32Array(1))[0] % words.length];
  return pick() + pick() + (100 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900));
}

async function callFn(body) {
  const { data, error } = await sb.functions.invoke('manage-students', { body });
  if (error) {
    let msg = error.message;
    try { msg = (await error.context.json()).error || msg; } catch { /* giữ thông báo gốc */ }
    throw new Error(msg);
  }
  return data;
}

/** Cập nhật ô chọn học sinh trên thanh trên mà không vẽ lại trang */
function refreshPicker() {
  const sel = document.getElementById('studentSel');
  if (!sel) return;
  sel.innerHTML = state.students.map((s) =>
    `<option value="${s.id}" ${s.id === state.studentId ? 'selected' : ''}>${esc(s.full_name || s.email)}</option>`).join('');
}

async function refreshStudents() {
  state.students = await q(sb.from('profiles').select('id,full_name,email,target_score,created_at,contact_email')
    .eq('role', 'student').order('full_name'));
  if (!state.students.some((s) => s.id === state.studentId)) state.studentId = state.students[0]?.id || null;
}

export default async function students(main) {
  if (!isTeacher()) { location.hash = '#/'; return; }
  await refreshStudents();

  main.innerHTML = `
    <h1>👩‍🎓 Học sinh</h1>
    <section class="card">
      <h3>+ Thêm học sinh</h3>
      <form class="stack" id="addForm" autocomplete="off">
        <div class="row">
          <label style="flex:2">Họ tên <input name="full_name" required placeholder="VD: Nguyễn Minh Anh"></label>
          <label style="flex:1">Điểm mục tiêu <input name="target_score" type="number" min="10" max="990" step="5" placeholder="750"></label>
        </div>
        <div class="row">
          <label style="flex:1">Tên đăng nhập <input name="username" required pattern="[a-zA-Z0-9._-]{3,30}"
            placeholder="VD: minhanh" autocapitalize="none" spellcheck="false"></label>
          <label style="flex:1">Mật khẩu <input name="password" required minlength="6" autocomplete="new-password"></label>
          <button type="button" class="ghost" id="genPw">🎲 Tạo mật khẩu</button>
        </div>
        <p class="muted small">Tên đăng nhập: chữ không dấu, số, dấu . _ - (3–30 ký tự). Mật khẩu ít nhất 6 ký tự.</p>
        <div><button type="submit">Tạo tài khoản</button></div>
      </form>
      <div id="created"></div>
    </section>

    <section class="card table-wrap">
      <h3>Danh sách (${state.students.length})</h3>
      ${state.students.length === 0 ? '<p class="muted">Chưa có học sinh.</p>' : `<table class="students">
        <thead><tr><th>Họ tên</th><th>Tên đăng nhập</th><th>Email nhận thư</th><th>Mục tiêu</th><th>Ngày tạo</th><th></th></tr></thead>
        <tbody>${state.students.map((s) => `
          <tr data-id="${s.id}">
            <td><input class="inline" name="full_name" value="${esc(s.full_name)}"></td>
            <td><code>${esc(userOf(s.email))}</code></td>
            <td><input class="inline" name="contact_email" type="email" placeholder="email để nhận mail bài tập" value="${esc(s.contact_email)}"></td>
            <td><input class="inline num" name="target_score" type="number" min="10" max="990" step="5" value="${s.target_score ?? ''}"></td>
            <td class="muted small">${fmtDate(s.created_at)}</td>
            <td class="actions">
              <button class="small ghost" data-act="save">Lưu</button>
              <button class="small ghost" data-act="pw">🔑 Đổi mật khẩu</button>
              <button class="small ghost" data-act="view">Xem bài →</button>
            </td>
          </tr>`).join('')}</tbody></table>`}
    </section>`;

  const f = $('#addForm');
  $('#genPw').onclick = () => { f.password.value = randomPassword(); };
  f.onsubmit = async (e) => {
    e.preventDefault();
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    const body = {
      action: 'create',
      full_name: f.full_name.value.trim(),
      username: f.username.value.trim().toLowerCase(),
      password: f.password.value,
      target_score: f.target_score.value || null,
    };
    try {
      await callFn(body);
      toast('Đã tạo tài khoản 🎉');
      await students(main);
      // hiện thông tin để gửi cho học sinh (chỉ hiện 1 lần, mật khẩu không được lưu ở site)
      $('#created').innerHTML = `
        <div class="created-card">
          <b>Gửi cho ${esc(body.full_name)}:</b>
          <pre id="credText">Trang học: ${esc(SITE)}
Tên đăng nhập: ${esc(body.username)}
Mật khẩu: ${esc(body.password)}</pre>
          <button class="small" id="copyCred">📋 Sao chép</button>
          <span class="muted small">Mật khẩu chỉ hiện lần này. Quên thì bấm 🔑 Đổi mật khẩu.</span>
        </div>`;
      $('#copyCred').onclick = () => navigator.clipboard?.writeText($('#credText').textContent)
        .then(() => toast('Đã sao chép'), () => toast('Hãy bôi đen và sao chép thủ công', 'err'));
      refreshPicker();
    } catch (err) {
      toast(err.message, 'err');
    } finally {
      btn.disabled = false;
    }
  };

  $$('table.students [data-act]', main).forEach((b) => (b.onclick = async () => {
    const tr = b.closest('tr');
    const id = tr.dataset.id;
    const s = state.students.find((x) => x.id === id);
    if (b.dataset.act === 'save') {
      const full_name = tr.querySelector('[name=full_name]').value.trim();
      const t = tr.querySelector('[name=target_score]').value;
      const contact_email = tr.querySelector('[name=contact_email]').value.trim() || null;
      if (!full_name) return toast('Tên không được để trống', 'err');
      if (contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact_email)) return toast('Email chưa đúng', 'err');
      await q(sb.from('profiles').update({ full_name, target_score: t ? Number(t) : null, contact_email }).eq('id', id));
      toast('Đã lưu');
      await refreshStudents();
      refreshPicker();
    } else if (b.dataset.act === 'pw') {
      const pw = prompt(`Mật khẩu mới cho ${s.full_name} (ít nhất 6 ký tự):`, randomPassword());
      if (pw == null) return;
      try {
        await callFn({ action: 'reset_password', id, password: pw });
        toast('Đã đổi mật khẩu');
        alert(`Gửi cho ${s.full_name}:\nTên đăng nhập: ${userOf(s.email)}\nMật khẩu mới: ${pw}`);
      } catch (err) {
        toast(err.message, 'err');
      }
    } else if (b.dataset.act === 'view') {
      state.studentId = id;
      store.set('studentId', id);
      location.hash = '#/';
    }
  }));
}
