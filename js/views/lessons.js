import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, today, SKILL, toast, formData, $, $$ } from '../lib.js';

export default async function lessons(main) {
  const id = sid();
  const rows = await q(sb.from('lessons').select('*').eq('student_id', id)
    .order('lesson_date', { ascending: false }));

  main.innerHTML = `
    <p><a href="#/lessons">← Bài học</a></p>
    <h1>🗓 Nhật ký buổi học</h1>
    ${isTeacher() ? `
      <details class="card" id="newBox">
        <summary><b>+ Thêm buổi học</b></summary>
        ${lessonForm()}
      </details>` : `<p class="muted">Sau mỗi buổi, em tự tóm tắt lại bằng lời của mình: học được gì, chỗ nào còn chưa chắc.</p>`}
    <div id="lessonList">
      ${rows.length === 0 ? '<p class="muted">Chưa có buổi học nào.</p>' : rows.map(card).join('')}
    </div>`;

  if (isTeacher()) {
    bindForm($('#newBox form'), null, main);
    $$('[data-edit]', main).forEach((b) => (b.onclick = () => {
      const row = rows.find((r) => r.id === b.dataset.edit);
      const holder = $(`#lesson-${row.id} .body`);
      holder.innerHTML = lessonForm(row);
      bindForm($('form', holder), row, main);
    }));
    $$('[data-del]', main).forEach((b) => (b.onclick = async () => {
      if (!confirm('Xóa buổi học này?')) return;
      await q(sb.from('lessons').delete().eq('id', b.dataset.del));
      toast('Đã xóa');
      lessons(main);
    }));
  } else {
    $$('form.reflect', main).forEach((f) => (f.onsubmit = async (e) => {
      e.preventDefault();
      const text = f.reflection.value.trim();
      await q(sb.from('lessons').update({ student_reflection: text }).eq('id', f.dataset.id));
      toast('Đã lưu tóm tắt 👍');
    }));
  }
}

function card(r) {
  const block = (title, text) => (text ? `<h4>${title}</h4><p>${nl2br(text)}</p>` : '');
  return `
  <article class="card" id="lesson-${r.id}">
    <div class="row between">
      <div><b>${fmtDate(r.lesson_date)}</b> · ${SKILL[r.skill]}</div>
      ${isTeacher() ? `<div><button class="ghost small" data-edit="${r.id}">Sửa</button>
        <button class="ghost small danger" data-del="${r.id}">Xóa</button></div>` : ''}
    </div>
    <div class="body">
      <h3>${esc(r.topic)}</h3>
      ${block('Nội dung', r.content)}
      ${block('Từ vựng / cấu trúc', r.vocabulary)}
      ${block('Ghi chú của giáo viên', r.teacher_notes)}
      ${isTeacher()
        ? `<h4>Học sinh tự tóm tắt</h4>${r.student_reflection ? `<p class="reflection">${nl2br(r.student_reflection)}</p>` : '<p class="muted">Chưa viết.</p>'}`
        : `<form class="reflect stack" data-id="${r.id}">
            <label>Em tự tóm tắt buổi này
              <textarea name="reflection" rows="3" placeholder="Hôm nay em học… Em còn chưa chắc về…">${esc(r.student_reflection)}</textarea>
            </label>
            <div><button type="submit" class="small">Lưu</button></div>
          </form>`}
    </div>
  </article>`;
}

function lessonForm(r = {}) {
  return `<form class="stack">
    <div class="row">
      <label>Ngày <input type="date" name="lesson_date" value="${r.lesson_date || today()}" required></label>
      <label>Kỹ năng
        <select name="skill">${Object.entries(SKILL).map(([k, v]) =>
          `<option value="${k}" ${r.skill === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      </label>
    </div>
    <label>Chủ đề <input name="topic" required value="${esc(r.topic)}" placeholder="VD: Part 2 – câu hỏi Wh-"></label>
    <label>Nội dung buổi học <textarea name="content" rows="3">${esc(r.content)}</textarea></label>
    <label>Từ vựng / cấu trúc <textarea name="vocabulary" rows="3">${esc(r.vocabulary)}</textarea></label>
    <label>Ghi chú của giáo viên (học sinh xem được) <textarea name="teacher_notes" rows="2">${esc(r.teacher_notes)}</textarea></label>
    <div><button type="submit">${r.id ? 'Lưu thay đổi' : 'Thêm buổi học'}</button></div>
  </form>`;
}

function bindForm(form, row, main) {
  form.onsubmit = async (e) => {
    e.preventDefault();
    const data = formData(form);
    if (row) await q(sb.from('lessons').update(data).eq('id', row.id));
    else await q(sb.from('lessons').insert({ ...data, student_id: sid() }));
    toast('Đã lưu buổi học');
    lessons(main);
  };
}
