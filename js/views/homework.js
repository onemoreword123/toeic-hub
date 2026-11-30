import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, dueLabel, SKILL, STATUS, toast, formData,
  wordCount, $, $$ } from '../lib.js';

export default async function homework(main) {
  const rows = await q(sb.from('homework').select('*').eq('student_id', sid())
    .order('due_date', { ascending: true, nullsFirst: false }).order('created_at'));

  const groups = [
    ['assigned', isTeacher() ? 'Chưa nộp' : 'Cần làm'],
    ['submitted', isTeacher() ? 'Cần chấm' : 'Đã nộp – chờ chấm'],
    ['graded', 'Đã chấm'],
  ];

  main.innerHTML = `
    <h1>Bài tập về nhà</h1>
    ${isTeacher() ? `
      <details class="card" id="newBox">
        <summary><b>+ Giao bài mới</b></summary>
        <form class="stack" id="newHw">
          <label>Tiêu đề <input name="title" required placeholder="VD: Class 1 – Exercise 12 + 14 (đọc to, tả tranh)"></label>
          <div class="row">
            <label>Kỹ năng <select name="skill">${Object.entries(SKILL).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
            <label>Hạn nộp <input type="date" name="due_date"></label>
          </div>
          <label>Hướng dẫn <textarea name="instructions" rows="4" placeholder="Yêu cầu cụ thể, bài số mấy, link tài liệu…"></textarea></label>
          <div><button type="submit">Giao bài</button></div>
        </form>
      </details>` : ''}
    ${groups.map(([st, label]) => {
      const list = rows.filter((r) => r.status === st);
      return `<h2>${label} <span class="muted">(${list.length})</span></h2>
        ${list.length ? list.map(item).join('') : '<p class="muted">Không có.</p>'}`;
    }).join('')}`;

  // ---- teacher: giao bài
  const newForm = $('#newHw');
  if (newForm) newForm.onsubmit = async (e) => {
    e.preventDefault();
    const d = formData(newForm);
    if (!d.due_date) d.due_date = null;
    await q(sb.from('homework').insert({ ...d, student_id: sid() }));
    toast('Đã giao bài');
    homework(main);
  };

  // ---- student: lưu nháp / nộp
  $$('form.submit-hw', main).forEach((f) => {
    const ta = f.submission;
    const counter = $('.wc', f);
    ta.oninput = () => (counter.textContent = wordCount(ta.value) + ' từ');
    f.onsubmit = async (e) => {
      e.preventDefault();
      const submit = e.submitter?.value === 'submit';
      if (submit && !ta.value.trim()) return toast('Em chưa viết gì cả', 'err');
      if (submit && !confirm('Nộp bài? Sau khi nộp sẽ không sửa được nữa (trừ khi giáo viên trả lại).')) return;
      await q(sb.from('homework').update({
        submission: ta.value,
        status: submit ? 'submitted' : 'assigned',
      }).eq('id', f.dataset.id));
      toast(submit ? 'Đã nộp bài 🎉' : 'Đã lưu nháp');
      if (submit) homework(main);
    };
  });

  // ---- teacher: chấm / trả lại / xóa
  $$('form.grade-hw', main).forEach((f) => (f.onsubmit = async (e) => {
    e.preventDefault();
    const action = e.submitter?.value;
    const d = formData(f);
    const patch = { feedback: d.feedback, score: d.score === '' ? null : Number(d.score) };
    if (action === 'return') patch.status = 'assigned';
    else patch.status = 'graded';
    await q(sb.from('homework').update(patch).eq('id', f.dataset.id));
    toast(action === 'return' ? 'Đã trả lại cho học sinh sửa' : 'Đã chấm');
    homework(main);
  }));
  $$('[data-del]', main).forEach((b) => (b.onclick = async () => {
    if (!confirm('Xóa bài tập này?')) return;
    await q(sb.from('homework').delete().eq('id', b.dataset.del));
    homework(main);
  }));
}

function item(h) {
  const open = (!isTeacher() && h.status === 'assigned') || (isTeacher() && h.status === 'submitted');
  return `
  <details class="card hw" ${open ? 'open' : ''}>
    <summary>
      <b>${esc(h.title)}</b> ${SKILL[h.skill]} ${STATUS[h.status]}
      ${h.status === 'assigned' ? dueLabel(h.due_date) : ''}
      ${h.status === 'graded' && h.score !== null ? `<span class="tag green">Điểm: ${esc(h.score)}</span>` : ''}
    </summary>
    ${h.instructions ? `<div class="instructions">${nl2br(h.instructions)}</div>` : ''}
    <p class="muted small">Giao ngày ${fmtDate(h.created_at)}${h.due_date ? ` · hạn ${fmtDate(h.due_date)}` : ''}
      ${h.submitted_at ? ` · nộp ${fmtDate(h.submitted_at)}` : ''}</p>
    ${body(h)}
    ${isTeacher() ? `<p><button class="ghost small danger" data-del="${h.id}">Xóa bài tập</button></p>` : ''}
  </details>`;
}

function body(h) {
  // học sinh đang làm
  if (!isTeacher() && h.status === 'assigned') {
    return `<form class="submit-hw stack" data-id="${h.id}">
      <label>Bài làm của em
        <textarea name="submission" rows="6" placeholder="Đáp án, câu sai và lý do, hoặc bài viết…">${esc(h.submission)}</textarea>
      </label>
      <div class="row between"><span class="wc muted small">${wordCount(h.submission)} từ</span>
        <span><button type="submit" value="draft" class="ghost">Lưu nháp</button>
        <button type="submit" value="submit">Nộp bài</button></span></div>
    </form>`;
  }
  const sub = `<h4>Bài làm</h4>${h.submission ? `<div class="submission">${nl2br(h.submission)}</div>` : '<p class="muted">(trống)</p>'}`;
  if (isTeacher() && h.status !== 'assigned') {
    return `${sub}
      <form class="grade-hw stack" data-id="${h.id}">
        <div class="row"><label>Điểm <input name="score" type="number" step="0.5" value="${h.score ?? ''}" style="width:7rem"></label></div>
        <label>Nhận xét <textarea name="feedback" rows="4">${esc(h.feedback)}</textarea></label>
        <div><button type="submit" value="grade">${h.status === 'graded' ? 'Cập nhật' : 'Chấm xong'}</button>
          <button type="submit" value="return" class="ghost">Trả lại để sửa</button></div>
      </form>`;
  }
  if (isTeacher()) return h.submission ? `${sub}<p class="muted small">(bản nháp học sinh đang làm)</p>` : '';
  return `${sub}${h.status === 'graded'
    ? `<h4>Nhận xét của giáo viên</h4><div class="feedback">${nl2br(h.feedback) || '<span class="muted">—</span>'}</div>` : ''}`;
}
