import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, STATUS, toast, wordCount, fmtDuration,
  onLeave, runLeave, $, $$ } from '../lib.js';
import { TASKS, randomPrompt } from '../prompts.js';
import { LESSONS } from '../lessons/index.js';

export default async function writing(main, params) {
  if (params[0]) return editor(main, params[0]);
  return list(main);
}

// ------------------------------------------------------------------ danh sách
async function list(main) {
  const rows = await q(sb.from('writings')
    .select('id,task_type,prompt,status,score,max_score,word_count,seconds_spent,assigned_by_teacher,created_at,submitted_at')
    .eq('student_id', sid()).order('created_at', { ascending: false }));

  main.innerHTML = `
    <h1>Writing</h1>
    ${LESSONS.some((l) => l.skill === 'writing') ? `<div class="card"><h3 style="margin-top:0">📘 Bài học Writing</h3>
      <div class="row">${LESSONS.filter((l) => l.skill === 'writing').map((l) =>
        `<a class="btn ghost" href="#/lessons/${l.id}"><b>${esc(l.title)}</b>&nbsp;· ${esc(l.subtitle)}</a>`).join('')}</div></div>` : ''}
    <details class="card" id="newBox" ${!isTeacher() && rows.length === 0 ? 'open' : ''}>
      <summary><b>${isTeacher() ? '+ Giao đề viết' : '+ Viết bài mới'}</b></summary>
      <form class="stack" id="newW">
        <label>Dạng bài
          <select name="task_type">${Object.entries(TASKS).map(([k, t]) =>
            `<option value="${k}">${t.label}</option>`).join('')}</select>
        </label>
        <label>Đề bài
          <textarea name="prompt" rows="5" required placeholder="Dán đề vào đây, hoặc bấm “Đề ngẫu nhiên”"></textarea>
        </label>
        <p class="muted small" id="hint"></p>
        <div><button type="button" class="ghost" id="rand">🎲 Đề ngẫu nhiên</button>
          <button type="submit">${isTeacher() ? 'Giao đề' : 'Bắt đầu viết'}</button></div>
      </form>
    </details>

    ${rows.length === 0 ? '<p class="muted">Chưa có bài viết nào.</p>' : `
    <div class="card table-wrap"><table>
      <thead><tr><th>Ngày</th><th>Dạng</th><th>Đề</th><th>Từ</th><th>Thời gian</th><th>Trạng thái</th><th>Điểm</th></tr></thead>
      <tbody>${rows.map((w) => `
        <tr class="click" data-href="#/writing/${w.id}">
          <td>${fmtDate(w.submitted_at || w.created_at)}</td>
          <td>${TASKS[w.task_type].label.split('·')[0]}</td>
          <td><a href="#/writing/${w.id}">${esc(w.prompt.split('\n')[0].slice(0, 60))}</a>${w.assigned_by_teacher ? ' <span class="tag">GV giao</span>' : ''}</td>
          <td>${w.word_count}</td>
          <td>${fmtDuration(w.seconds_spent)}</td>
          <td>${STATUS[w.status]}</td>
          <td>${w.status === 'graded' ? `<b>${esc(w.score)}</b>/${esc(w.max_score)}` : ''}</td>
        </tr>`).join('')}</tbody>
    </table></div>`}`;

  const f = $('#newW');
  const showHint = () => ($('#hint').textContent = TASKS[f.task_type.value].hint);
  f.task_type.onchange = showHint;
  showHint();
  $('#rand').onclick = () => (f.prompt.value = randomPrompt(f.task_type.value));
  f.onsubmit = async (e) => {
    e.preventDefault();
    const row = {
      student_id: sid(),
      task_type: f.task_type.value,
      prompt: f.prompt.value.trim(),
      max_score: TASKS[f.task_type.value].max,
      assigned_by_teacher: isTeacher(),
    };
    const [created] = await q(sb.from('writings').insert(row).select('id'));
    if (isTeacher()) {
      toast('Đã giao đề');
      list(main);
    } else {
      location.hash = `#/writing/${created.id}`;
    }
  };
  $$('tr.click', main).forEach((tr) => (tr.onclick = () => (location.hash = tr.dataset.href)));
}

// ------------------------------------------------------------------ 1 bài viết
async function editor(main, id) {
  const w = await q(sb.from('writings').select('*').eq('id', id).single());
  const task = TASKS[w.task_type];
  const editable = !isTeacher() && w.status === 'draft';

  const head = `
    <p><a href="#/writing">← Tất cả bài viết</a></p>
    <h1>${task.label} ${STATUS[w.status]}</h1>
    <div class="card prompt">
      <div class="muted small">Đề bài${w.assigned_by_teacher ? ' (giáo viên giao)' : ''}</div>
      <div>${nl2br(w.prompt)}</div>
      <p class="muted small">💡 ${esc(task.hint)} · Thời gian gợi ý: ${task.minutes} phút</p>
    </div>`;

  if (editable) return renderEditor(main, w, task, head);

  const stats = `<p class="muted small">${w.word_count} từ · thời gian viết ${fmtDuration(w.seconds_spent)}
    ${w.paste_attempts ? ` · <span class="warn">${w.paste_attempts} lần thử dán (paste) bị chặn</span>` : ''}
    ${w.submitted_at ? ` · nộp ${fmtDate(w.submitted_at)}` : ''}</p>`;

  const showCorrection = w.status === 'graded' && w.corrected && w.corrected.trim() !== w.content.trim();

  main.innerHTML = `${head}
    <div class="${showCorrection ? 'two-col' : ''}">
      <div class="card">
        <h3>Bài của ${isTeacher() ? 'học sinh' : 'em'}</h3>
        <div class="essay">${nl2br(w.content) || '<span class="muted">(chưa viết)</span>'}</div>
        ${stats}
      </div>
      ${showCorrection ? `<div class="card"><h3>Bản sửa của giáo viên</h3><div class="essay">${nl2br(w.corrected)}</div></div>` : ''}
    </div>
    ${w.status === 'graded' && !isTeacher() ? `
      <div class="card feedback-card">
        <h3>Điểm: ${esc(w.score)}/${esc(w.max_score ?? task.max)}</h3>
        <div>${nl2br(w.feedback) || '<span class="muted">—</span>'}</div>
        <p class="muted small">Gợi ý: đọc nhận xét, rồi tự viết lại bài này ở một bài mới (bấm “Viết bài mới”, dán lại đề).</p>
      </div>` : ''}
    ${!isTeacher() && w.status === 'submitted' ? '<p class="muted">Bài đã nộp, đang chờ giáo viên chấm.</p>' : ''}
    ${isTeacher() ? gradeForm(w, task) : ''}`;

  if (isTeacher()) bindGrade(main, w);
}

function gradeForm(w, task) {
  if (w.status === 'draft') {
    return `<div class="card"><p class="muted">Học sinh chưa nộp bài này.</p>
      <button class="ghost small danger" id="delW">Xóa bài</button></div>`;
  }
  const max = w.max_score ?? task.max;
  return `
    <form class="card stack" id="gradeW">
      <h3>Chấm bài</h3>
      <label>Điểm (thang ETS 0–${max})
        <select name="score">${Array.from({ length: max + 1 }, (_, i) =>
          `<option value="${i}" ${Number(w.score) === i ? 'selected' : ''}>${i}</option>`).join('')}</select>
      </label>
      <label>Bản sửa (sửa trực tiếp trên bài của học sinh)
        <textarea name="corrected" rows="10">${esc(w.corrected || w.content)}</textarea>
      </label>
      <label>Nhận xét
        <textarea name="feedback" rows="5" placeholder="Điểm tốt… Lỗi ngữ pháp lặp lại… Lần sau hãy…">${esc(w.feedback)}</textarea>
      </label>
      <div>
        <button type="submit" value="grade">${w.status === 'graded' ? 'Cập nhật' : 'Chấm xong'}</button>
        <button type="submit" value="return" class="ghost">Trả lại để viết lại</button>
        <button type="button" class="ghost danger" id="delW">Xóa bài</button>
      </div>
    </form>`;
}

function bindGrade(main, w) {
  const del = $('#delW');
  if (del) del.onclick = async () => {
    if (!confirm('Xóa bài viết này?')) return;
    await q(sb.from('writings').delete().eq('id', w.id));
    location.hash = '#/writing';
  };
  const f = $('#gradeW');
  if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault();
    const ret = e.submitter?.value === 'return';
    await q(sb.from('writings').update({
      score: Number(f.score.value),
      corrected: f.corrected.value,
      feedback: f.feedback.value,
      status: ret ? 'draft' : 'graded',
    }).eq('id', w.id));
    toast(ret ? 'Đã trả lại cho học sinh' : 'Đã chấm xong');
    editor(main, w.id);
  };
}

// ------------------------------------------------------------------ khung viết (học sinh)
function renderEditor(main, w, task, head) {
  main.innerHTML = `${head}
    <div class="card">
      <div class="editor-bar">
        <span>📝 <b id="wc">0</b> từ${task.minWords ? ` / ${task.minWords}` : ''}</span>
        <span>⏱ <b id="timer">0:00</b> / ${task.minutes}:00</span>
        <span class="muted small" id="saveState">Đã lưu</span>
      </div>
      <textarea id="essay" rows="16" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences"
        placeholder="Tự gõ bài của em ở đây. Không dán (paste) được — hãy tự viết nhé ✍️">${esc(w.content)}</textarea>
      <p class="muted small">Bài tự lưu mỗi 20 giây. Đồng hồ chỉ chạy khi em đang viết.</p>
      <div class="row between">
        <button class="ghost" id="saveBtn">Lưu nháp</button>
        <span>
          ${w.assigned_by_teacher ? '' : '<button class="ghost danger" id="delDraft">Xóa nháp</button>'}
          <button id="submitBtn">Nộp bài</button>
        </span>
      </div>
    </div>`;

  const ta = $('#essay');
  let seconds = w.seconds_spent || 0;
  let pastes = w.paste_attempts || 0;
  let dirty = false;
  let lastInput = 0;
  let saving = null;

  const update = () => {
    const n = wordCount(ta.value);
    const el = $('#wc');
    el.textContent = n;
    el.className = task.minWords && n < task.minWords ? '' : 'ok';
  };
  const tick = () => {
    const t = $('#timer');
    t.textContent = fmtDuration(seconds);
    t.className = seconds > task.minutes * 60 ? 'warn' : '';
  };
  update(); tick();

  ta.addEventListener('input', () => {
    dirty = true;
    lastInput = Date.now();
    $('#saveState').textContent = 'Chưa lưu…';
    update();
  });
  const block = (e) => {
    e.preventDefault();
    pastes++;
    dirty = true;
    toast('Không dán được — hãy tự gõ bài nhé ✍️', 'err');
  };
  ta.addEventListener('paste', block);
  ta.addEventListener('drop', block);

  // đồng hồ: chỉ tính khi tab đang mở và có gõ phím trong 60 giây gần nhất
  const timer = setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastInput < 60000) {
      seconds++;
      dirty = true;
      tick();
    }
  }, 1000);

  const save = async (status = 'draft') => {
    if (saving) await saving;
    const body = {
      content: ta.value,
      word_count: wordCount(ta.value),
      seconds_spent: seconds,
      paste_attempts: pastes,
      status,
    };
    saving = sb.from('writings').update(body).eq('id', w.id).then(({ error }) => {
      saving = null;
      if (error) { toast(error.message, 'err'); throw error; }
      dirty = false;
      const s = $('#saveState');
      if (s) s.textContent = 'Đã lưu ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    });
    return saving;
  };

  const auto = setInterval(() => { if (dirty) save().catch(() => {}); }, 20000);
  const onHide = () => { if (document.visibilityState === 'hidden' && dirty) save().catch(() => {}); };
  document.addEventListener('visibilitychange', onHide);
  onLeave(() => {
    clearInterval(timer);
    clearInterval(auto);
    document.removeEventListener('visibilitychange', onHide);
    if (dirty) save().catch(() => {});
  });

  $('#saveBtn').onclick = () => save().then(() => toast('Đã lưu nháp')).catch(() => {});
  $('#submitBtn').onclick = async () => {
    const n = wordCount(ta.value);
    if (n === 0) return toast('Em chưa viết gì cả', 'err');
    const short = task.minWords && n < task.minWords ? `\nBài mới có ${n}/${task.minWords} từ.` : '';
    if (!confirm(`Nộp bài cho giáo viên chấm?${short}\nSau khi nộp sẽ không sửa được nữa.`)) return;
    try {
      await save('submitted');
      dirty = false;
      runLeave(); // dừng đồng hồ + autosave
      toast('Đã nộp bài 🎉');
      editor(main, w.id);
    } catch { /* đã báo lỗi */ }
  };
  const del = $('#delDraft');
  if (del) del.onclick = async () => {
    if (!confirm('Xóa bản nháp này?')) return;
    dirty = false;
    runLeave();
    await q(sb.from('writings').delete().eq('id', w.id));
    location.hash = '#/writing';
  };
}
