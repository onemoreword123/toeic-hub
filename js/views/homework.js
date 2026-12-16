import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, dueLabel, SKILL, STATUS, toast, formData,
  wordCount, onLeave, $, $$, sendHomeworkMail, mailedLabel } from '../lib.js';
import { loadLesson, LESSONS } from '../lessons/index.js';
import { renderBlocks, bindExercises, readAnswers, fillAnswers, applyResults, setReadOnly,
  isGraded, gradedCount, exercisesOf } from '../exercise.js';
import { openSpeaking } from './speaking.js';
import { mountMemo } from '../memo.js';

export default async function homework(main, params = []) {
  if (params[0]) return run(main, params[0]);
  const rows = await q(sb.from('homework').select('*').eq('student_id', sid())
    .order('due_date', { ascending: true, nullsFirst: false }).order('created_at'));

  const groups = [
    ['assigned', isTeacher() ? 'Chưa nộp' : 'Cần làm'],
    ['submitted', isTeacher() ? 'Cần chấm' : 'Đã nộp – chờ chấm'],
    ['graded', 'Đã chấm'],
  ];

  main.innerHTML = `
    <div class="row between"><h1>Bài tập về nhà</h1>
      ${isTeacher() ? `<span class="row">${LESSONS.map((l) => `<a class="btn small" href="#/lessons/${l.id}/assign">+ Giao homework ${esc(l.title)}</a>`).join('')}</span>` : ''}</div>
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
    const [created] = await q(sb.from('homework').insert({ ...d, student_id: sid() }).select('id'));
    toast('Đã giao bài');
    await sendHomeworkMail(created.id);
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
    const patch = { feedback: d.feedback };
    if ('score' in d) patch.score = d.score === '' ? null : Number(d.score);
    if (action === 'return') patch.status = 'assigned';
    else patch.status = 'graded';
    await q(sb.from('homework').update(patch).eq('id', f.dataset.id));
    toast(action === 'return' ? 'Đã trả lại cho học sinh sửa' : 'Đã chấm');
    homework(main);
  }));
  $$('[data-mail]', main).forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    if (await sendHomeworkMail(b.dataset.mail)) homework(main);
    else b.disabled = false;
  }));
  $$('[data-del]', main).forEach((b) => (b.onclick = async () => {
    if (!confirm('Xóa bài tập này? Bài làm và điểm (nếu có) cũng bị xóa, không hoàn tác được.')) return;
    await q(sb.from('homework').delete().eq('id', b.dataset.del));
    homework(main);
  }));
}

function item(h) {
  const open = (!isTeacher() && h.status === 'assigned') || (isTeacher() && (h.status === 'submitted' || h.lesson_id));
  return `
  <details class="card hw" ${open ? 'open' : ''}>
    <summary>
      <b>${esc(h.title)}</b> ${SKILL[h.skill]} ${STATUS[h.status]}
      ${h.status === 'assigned' ? dueLabel(h.due_date) : ''}
      ${h.status === 'graded' && h.score !== null ? `<span class="tag green">Điểm: ${esc(h.score)}${h.auto_total ? `/${h.auto_total}` : ''}</span>` : ''}
      ${h.lesson_id ? '<span class="tag">tự chấm</span>' : ''}
      ${isTeacher() ? mailedLabel(h) : ''}
    </summary>
    ${h.instructions ? `<div class="instructions">${nl2br(h.instructions)}</div>` : ''}
    <p class="muted small">Giao ngày ${fmtDate(h.created_at)}${h.due_date ? ` · hạn ${fmtDate(h.due_date)}` : ''}
      ${h.submitted_at ? ` · nộp ${fmtDate(h.submitted_at)}` : ''}</p>
    ${body(h)}
    ${isTeacher() && !h.lesson_id ? `<p><button class="ghost small" data-mail="${h.id}">📧 Gửi mail cho học sinh</button>
      <button class="ghost small danger" data-del="${h.id}">Xóa bài tập</button></p>` : ''}
  </details>`;
}

function body(h) {
  if (h.lesson_id) return lessonBody(h);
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

// ------------------------------------------------------------------ homework gắn bài học (chấm tự động)
/** Các bài trong homework: bộ có sẵn, hoặc đúng các bài giáo viên đã chọn (cả bài trên lớp) */
function hwBlocks(L, h) {
  // khối "Câu trả lời mẫu" (afterSubmit) chỉ hiện cho học sinh sau khi nộp bài
  const visible = (b) => !(b.afterSubmit && h.status === 'assigned' && !isTeacher());
  const all = (L.homework?.blocks || []).filter(visible);
  if (!h.exercises) return all;
  const pick = new Set(h.exercises);
  const cls = L.blocks.filter((b) => b.t === 'ex' && pick.has(b.id));
  // bài về nhà: giữ bài được chọn + tiêu đề / ảnh / ghi chú đi kèm (b.for = các bài mà khối đó thuộc về)
  const hwx = all.filter((b) => (b.t === 'ex' ? pick.has(b.id)
    : b.for ? b.for.some((id) => pick.has(id)) : b.afterSubmit));
  const out = [];
  if (cls.length) {
    out.push({ t: 'h2', text: '📚 Làm tiếp bài trên lớp' });
    const photos = L.blocks.find((b) => b.t === 'photos');
    if (photos && cls.some((e) => e.usesLessonPhotos)) out.push(photos);
    out.push(...cls);
  }
  if (hwx.length) {
    if (cls.length) out.push({ t: 'h2', text: '🏡 Bài tập về nhà' });
    out.push(...hwx);
  }
  return out;
}

function lessonBody(h) {
  const open = `<p><a class="btn${h.status === 'assigned' && !isTeacher() ? '' : ' ghost'}" href="#/homework/${h.id}">${
    h.status === 'graded' ? 'Xem bài làm & đáp án' : isTeacher() ? 'Xem bài học sinh đang làm' : 'Làm bài →'}</a></p>`;
  const score = h.status === 'graded' && h.auto_total
    ? `<p class="big-score">${h.score}/${h.auto_total} <span class="muted small">câu đúng (chấm tự động)</span></p>` : '';
  if (isTeacher()) {
    const manage = `<p class="row">
      ${h.status === 'assigned' ? `<a class="btn ghost small" href="#/lessons/${h.lesson_id}/edit-${h.id}">✏️ Sửa bài (chọn lại bài tập)</a>` : ''}
      <button class="small ghost" data-mail="${h.id}">📧 Gửi mail cho học sinh</button>
      <button class="small ghost danger" data-del="${h.id}">🗑 Xóa homework này</button></p>`;
    return `${open}${score}${manage}
      <form class="grade-hw stack" data-id="${h.id}">
        <label>Nhận xét <textarea name="feedback" rows="3">${esc(h.feedback)}</textarea></label>
        <div><button type="submit" value="grade" ${h.status !== 'assigned' ? '' : 'disabled title="Chờ học sinh nộp bài"'}>${h.status === 'submitted' ? 'Chấm xong' : 'Lưu nhận xét'}</button>
          ${h.status !== 'assigned' ? '<button type="submit" value="return" class="ghost">Cho làm lại</button>' : ''}</div>
      </form>`;
  }
  return `${open}${score}${h.status === 'graded' && h.feedback
    ? `<h4>Nhận xét của giáo viên</h4><div class="feedback">${nl2br(h.feedback)}</div>` : ''}`;
}

async function run(main, id) {
  const h = await q(sb.from('homework').select('*').eq('id', id).single());
  if (!h.lesson_id) { location.hash = '#/homework'; return; }
  const L = await loadLesson(h.lesson_id);
  if (!L) { main.innerHTML = '<div class="card">Không tìm thấy nội dung bài tập.</div>'; return; }
  const blocks = hwBlocks(L, h);
  if (!blocks.length) { main.innerHTML = '<div class="card">Bài tập này chưa có bài nào.</div>'; return; }
  const exs = exercisesOf(blocks);
  const graded = h.status === 'graded';
  const canEdit = h.status === 'assigned' && !isTeacher();
  const prompts = exs.filter((e) => e.speak).map((e) => e.speak.prompt);
  const speaks = prompts.length
    ? await q(sb.from('speakings').select('id,prompt,status,score,max_score').eq('student_id', h.student_id).in('prompt', prompts))
    : [];
  const answers = h.answers || {};
  const total = exs.filter(isGraded).reduce((n, e) => n + gradedCount(e), 0);

  main.innerHTML = `
    <p><a href="#/homework">← Bài tập về nhà</a> · <a href="#/lessons/${L.id}">Xem lại ${esc(L.title)}</a></p>
    <h1>🏡 ${esc(h.title)} ${STATUS[h.status]}</h1>
    ${graded && h.auto_total ? `<div class="card result-banner">
        <div class="big-score">${h.score}/${h.auto_total}</div>
        <div>câu đúng · chấm tự động lúc ${fmtDate(h.graded_at)}. Ô đỏ có đáp án đúng ở bên cạnh.</div>
        ${h.feedback ? `<div class="feedback" style="margin-top:.6rem"><b>Nhận xét:</b><br>${nl2br(h.feedback)}</div>` : ''}
      </div>` : graded && h.feedback ? `<div class="card feedback-card"><b>Nhận xét của giáo viên:</b><br>${nl2br(h.feedback)}</div>`
      : h.status === 'submitted' ? '<p class="muted">Đã nộp — giáo viên sẽ nghe và chấm.</p>' : `<p class="muted">${h.due_date ? `Hạn nộp: ${dueLabel(h.due_date)} · ` : ''}${total} câu chấm tự động. Bài làm tự lưu.</p>`}
    <div class="lesson" id="hwBody">${renderBlocks(blocks, { mode: 'hw' })}</div>
    ${canEdit ? `<div class="card submit-bar">
        <span id="progress" class="muted"></span>
        <span class="muted small" id="saveState"></span>
        <button id="submitHw">Nộp bài</button>
      </div>` : ''}`;

  const body = $('#hwBody');
  const exEl = (ex) => body.querySelector(`[data-ex="${CSS.escape(ex)}"]`);
  exs.forEach((e) => {
    const el = exEl(e.id);
    fillAnswers(el, answers[e.id] || {});
    if (graded) applyResults(el, h.results?.[e.id]);
  });
  if (!canEdit) setReadOnly(body, true);

  exs.filter((e) => e.speak).forEach((e) => {
    const sp = speaks.find((x) => x.prompt === e.speak.prompt);
    const tag = exEl(e.id).querySelector('.speak-status');
    if (tag) tag.innerHTML = sp ? `${STATUS[sp.status]}${sp.status === 'graded' ? ` <span class="tag green">${sp.score}/${sp.max_score}</span>` : ''}`
      : '<span class="tag orange">Chưa ghi âm</span>';
  });

  const collect = () => {
    const all = {};
    exs.forEach((e) => {
      const a = readAnswers(exEl(e.id));
      if (Object.keys(a).length) all[e.id] = a;
    });
    return all;
  };
  const answered = () => exs.filter(isGraded).reduce((n, e) => {
    const a = readAnswers(exEl(e.id));
    return n + Object.keys(a).length;
  }, 0);
  const showProgress = () => { const p = $('#progress'); if (p) p.textContent = `Đã làm ${answered()}/${total} câu`; };
  showProgress();

  let timer = null, dirty = false;
  const save = async () => {
    clearTimeout(timer);
    if (!dirty) return;
    dirty = false;
    const { error } = await sb.from('homework').update({ answers: collect() }).eq('id', h.id);
    const s = $('#saveState');
    if (error) toast(error.message, 'err');
    else if (s) s.textContent = 'Đã lưu ✓';
  };

  bindExercises(body, {
    onchange() {
      if (!canEdit) return;
      dirty = true;
      const s = $('#saveState');
      if (s) s.textContent = 'Đang lưu…';
      showProgress();
      clearTimeout(timer);
      timer = setTimeout(save, 1000);
    },
    // ✓ Kiểm tra nghĩa từ vựng (chỉ tự kiểm tra, không tính vào điểm nộp bài)
    async oncheck(ex, btn) {
      btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('check_exercise', { p_lesson: h.lesson_id, p_exercise: ex, p_answers: readAnswers(exEl(ex)) });
        if (error) return toast(error.message, 'err');
        if (!data || !Object.keys(data).length) return toast('Bài này chưa có đáp án.', 'err');
        const r = applyResults(exEl(ex), data);
        toast(r.ok === r.total ? 'Đúng hết! 🌟' : `Đúng ${r.ok}/${r.total} — ô đỏ có gợi ý nghĩa bên cạnh`);
      } finally {
        btn.disabled = false;
      }
    },
    onspeak(ex) {
      const spec = exs.find((e) => e.id === ex).speak;
      save();
      openSpeaking({ task_type: spec.task_type, prompt: spec.prompt, image_path: spec.image || null });
    },
  });
  const unmountMemo = mountMemo({ lessonId: h.lesson_id, studentId: h.student_id });
  onLeave(() => { save(); unmountMemo(); });

  const btn = $('#submitHw');
  if (btn) btn.onclick = async () => {
    const left = total - answered();
    const notRecorded = exs.filter((e) => e.speak && !speaks.some((x) => x.prompt === e.speak.prompt)).length;
    const warn = [left > 0 ? `Còn ${left} câu chưa làm.` : '', notRecorded ? `Còn ${notRecorded} bài nói chưa ghi âm.` : '']
      .filter(Boolean).join('\n');
    if (!confirm(`${warn ? warn + '\n\n' : ''}Nộp bài? Hệ thống sẽ chấm ngay và em không sửa được nữa.`)) return;
    btn.disabled = true;
    clearTimeout(timer);
    dirty = false;
    const { data, error } = await sb.rpc('submit_homework', { p_homework: h.id, p_answers: collect() });
    if (error) { btn.disabled = false; return toast(error.message, 'err'); }
    toast(data.total ? `Đã nộp! Đúng ${data.score}/${data.total} câu 🌟` : 'Đã nộp! Giáo viên sẽ nghe và chấm 🌟');
    unmountMemo();
    run(main, id);
  };
}
