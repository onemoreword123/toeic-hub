import { sb, q, sid, isTeacher, esc, fmtDate, toast, onLeave, $, STATUS, dueLabel, sendHomeworkMail, mailedLabel } from '../lib.js';
import { LESSONS, loadLesson, loadVisibility, isOpen, setVisible } from '../lessons/index.js';
import { renderBlocks, bindExercises, readAnswers, fillAnswers, applyResults, isGraded, exercisesOf } from '../exercise.js';
import { openSpeaking } from './speaking.js';
import { mountMemo, memoHtml, authorTag } from '../memo.js';

export default async function classes(main, params) {
  if (params[0] === 'notes') return notes(main);
  if (params[0]) return lesson(main, params[0], params[1]);
  return list(main);
}

// ------------------------------------------------------------------ danh sách bài học
async function list(main) {
  const [rows, hw, memos] = await Promise.all([
    q(sb.from('lesson_progress').select('lesson_id,exercise_id,results,note').eq('student_id', sid())),
    q(sb.from('homework').select('id,lesson_id,status,score,auto_total,due_date').eq('student_id', sid()).not('lesson_id', 'is', null)),
    q(sb.from('lesson_memos').select('lesson_id').eq('student_id', sid())),
  ]);
  // Bài chưa mở chỉ giáo viên thấy
  await loadVisibility(true);
  const metas = LESSONS.filter((m) => isOpen(m) || isTeacher());
  const lessons = await Promise.all(metas.map((m) => loadLesson(m.id)));

  main.innerHTML = `
    <h1>Bài học</h1>
    <p class="muted">Học trên lớp và ôn lại ở nhà. Mỗi bài có bài tập tự kiểm tra, khung 📝 ghi chú kiến thức và bài tập về nhà chấm tự động.</p>
    <div class="row" style="margin-bottom:1rem">
      <a class="btn ghost" href="#/lessons/notes">📒 Sổ tay kiến thức</a>
      <a class="btn ghost" href="#/log">🗓 Nhật ký buổi học</a>
    </div>
    ${[['speaking', '🎙 Speaking'], ['writing', '✍️ Writing']].map(([sk, label]) => {
      const group = lessons.filter((L, i) => (metas[i].skill || 'speaking') === sk);
      return group.length ? `<h2 class="skill-h" id="${sk}">${label}</h2>
    <div class="lesson-grid">
      ${group.map((L) => {
        const exs = exercisesOf(L.blocks).filter(isGraded);
        const mine = rows.filter((r) => r.lesson_id === L.id);
        const done = exs.filter((e) => mine.some((r) => r.exercise_id === e.id && r.results)).length;
        const nNotes = memos.filter((m) => m.lesson_id === L.id).length;
        const h = hw.filter((x) => x.lesson_id === L.id).sort((a, b) => (b.due_date || '').localeCompare(a.due_date || ''))[0];
        return `<a class="card lesson-card" href="#/lessons/${L.id}">
          <div class="lesson-num">🌱 ${esc(L.title)}</div>
          ${isTeacher() ? visToggle(L.id) : ''}
          <div class="lesson-sub">${esc(L.subtitle)}</div>
          <div class="progress"><span style="width:${exs.length ? Math.round((done / exs.length) * 100) : 0}%"></span></div>
          <div class="muted small">${done}/${exs.length} bài tập đã kiểm tra · ${nNotes} memo</div>
          ${h ? `<div class="small">Homework: ${h.status === 'graded'
            ? `<span class="tag green">${h.score}/${h.auto_total}</span>` : STATUS[h.status]} ${h.status === 'assigned' ? dueLabel(h.due_date) : ''}</div>` : ''}
        </a>`;
      }).join('')}
    </div>` : '';
    }).join('')}`;
  bindVis(main, () => list(main));
}

// Nút mở / ẩn bài với học sinh (chỉ giáo viên)
function visToggle(id) {
  const open = isOpen(LESSONS.find((m) => m.id === id));
  return `<div class="vis-row">${open
    ? '<span class="tag green">👁 Học sinh thấy</span><button class="small ghost" data-vis="' + id + '" data-to="0">🔒 Ẩn bài</button>'
    : '<span class="tag orange">🔒 Chưa mở cho học sinh</span><button class="small" data-vis="' + id + '" data-to="1">🔓 Mở bài</button>'}</div>`;
}
function bindVis(root, rerender) {
  root.querySelectorAll('[data-vis]').forEach((b) => (b.onclick = async (e) => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.vis; const to = b.dataset.to === '1';
    const title = LESSONS.find((m) => m.id === id)?.title || id;
    if (!confirm(to ? `Mở ${title} cho học sinh? Học sinh sẽ thấy bài này ngay.` : `Ẩn ${title} với học sinh?`)) return;
    b.disabled = true;
    try { await setVisible(id, to); toast(to ? `🔓 Đã mở ${title} cho học sinh` : `🔒 Đã ẩn ${title}`); rerender(); }
    catch (err) { b.disabled = false; toast('Không lưu được: ' + (err.message || err), 'err'); }
  }));
}

// ------------------------------------------------------------------ 1 bài học
async function lesson(main, id, focusEx) {
  const L = await loadLesson(id);
  await loadVisibility(true);
  const hidden = !isOpen(LESSONS.find((m) => m.id === id));
  if (!L || (hidden && !isTeacher())) { main.innerHTML = '<div class="card">Không tìm thấy bài học.</div>'; return; }
  const student = sid();
  const speakPrompts = exercisesOf(L.blocks).filter((e) => e.speak).map((e) => e.speak.prompt);
  const [rows, hw, speaks] = await Promise.all([
    q(sb.from('lesson_progress').select('*').eq('student_id', student).eq('lesson_id', id)),
    q(sb.from('homework').select('*').eq('student_id', student).eq('lesson_id', id).order('created_at', { ascending: false })),
    speakPrompts.length
      ? q(sb.from('speakings').select('id,prompt,status,score,max_score').eq('student_id', student).in('prompt', speakPrompts))
      : [],
  ]);

  const st = {};
  rows.forEach((r) => (st[r.exercise_id] = { answers: r.answers || {}, results: r.results, note: r.note || '' }));
  const S = (ex) => (st[ex] ||= { answers: {}, results: null, note: '' });

  main.innerHTML = `
    <p><a href="#/lessons">← Tất cả bài học</a></p>
    <div class="lesson-head">
      <div><h1>🌳 ${esc(L.title)}</h1><p class="muted">${esc(L.subtitle)}</p>${isTeacher() ? visToggle(id) : ''}</div>
      <span class="live muted small" id="live" title="Câu trả lời và ghi chú cập nhật trực tiếp giữa giáo viên và học sinh">○ Đang kết nối…</span>
    </div>
    <div class="lesson" id="lessonBody">${renderBlocks(L.blocks, { mode: 'class' })}</div>
    ${L.homework ? homeworkSection(L, hw) : ''}`;

  bindVis(main, () => lesson(main, id, focusEx));
  const body = $('#lessonBody');
  const exEl = (ex) => body.querySelector(`[data-ex="${CSS.escape(ex)}"]`);
  const paint = (ex) => {
    const el = exEl(ex), s = st[ex];
    if (!el || !s) return;
    fillAnswers(el, s.answers);
    applyResults(el, s.results);
  };
  Object.keys(st).forEach(paint);

  // trạng thái bài nói đã ghi âm
  const paintSpeak = () => exercisesOf(L.blocks).filter((e) => e.speak).forEach((e) => {
    const sp = speaks.find((x) => x.prompt === e.speak.prompt);
    const tag = exEl(e.id)?.querySelector('.speak-status');
    if (tag) tag.innerHTML = sp ? `${STATUS[sp.status]}${sp.status === 'graded' ? ` <span class="tag green">${sp.score}/${sp.max_score}</span>` : ''}` : '';
  });
  paintSpeak();

  // ---- lưu (gộp nhiều lần gõ thành 1 lần lưu)
  const timers = {};
  const pending = new Set();
  const save = async (ex) => {
    clearTimeout(timers[ex]);
    pending.delete(ex);
    const s = S(ex);
    const { error } = await sb.from('lesson_progress').upsert({
      student_id: student, lesson_id: id, exercise_id: ex,
      answers: s.answers, results: s.results, note: s.note,
    }, { onConflict: 'student_id,lesson_id,exercise_id' });
    const tag = exEl(ex)?.querySelector('.save-state');
    if (error) toast(error.message, 'err');
    else if (tag) tag.textContent = 'Đã lưu ✓';
  };
  const later = (ex, ms = 800) => {
    pending.add(ex);
    clearTimeout(timers[ex]);
    timers[ex] = setTimeout(() => save(ex), ms);
  };

  bindExercises(body, {
    onchange(ex) {
      const s = S(ex);
      s.answers = readAnswers(exEl(ex));
      if (s.results) { s.results = null; applyResults(exEl(ex), null); }
      later(ex);
    },
    async oncheck(ex, btn) {
      btn.disabled = true;
      try {
        const s = S(ex);
        s.answers = readAnswers(exEl(ex));
        const { data, error } = await sb.rpc('check_exercise', { p_lesson: id, p_exercise: ex, p_answers: s.answers });
        if (error) return toast(error.message, 'err');
        if (!data || !Object.keys(data).length) {
          return toast('Bài này chưa có đáp án — giáo viên cần chạy file đáp án của bài học.', 'err');
        }
        s.results = data;
        const r = applyResults(exEl(ex), data);
        toast(r.ok === r.total ? 'Đúng hết! 🌟' : `Đúng ${r.ok}/${r.total} — xem lại các ô đỏ nhé`);
        save(ex);
      } finally {
        btn.disabled = false;
      }
    },
    onreset(ex) {
      if (!confirm('Xóa câu trả lời của bài tập này để làm lại?')) return;
      const s = S(ex);
      s.answers = {}; s.results = null;
      paint(ex);
      save(ex);
    },
    onspeak(ex) {
      const spec = exercisesOf(L.blocks).find((e) => e.id === ex).speak;
      openSpeaking({ task_type: spec.task_type, prompt: spec.prompt, image_path: spec.image || null });
    },
  });

  // ---- đồng bộ trực tiếp giữa 2 màn hình
  const live = $('#live');
  const ch = sb.channel(`lp-${student}-${id}-${Math.random().toString(36).slice(2, 7)}`)
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'lesson_progress', filter: `student_id=eq.${student}` },
      (p) => {
        const r = p.new;
        if (!r || r.lesson_id !== id) return;
        const el = exEl(r.exercise_id);
        if (!el || pending.has(r.exercise_id) || el.contains(document.activeElement)) return;
        st[r.exercise_id] = { answers: r.answers || {}, results: r.results, note: r.note || '' };
        paint(r.exercise_id);
      })
    .subscribe((status) => {
      if (!live) return;
      live.textContent = status === 'SUBSCRIBED' ? '● Trực tiếp' : '○ Không trực tiếp (tải lại trang để cập nhật)';
      live.className = 'live small ' + (status === 'SUBSCRIBED' ? 'on' : 'muted');
    });
  const unmountMemo = mountMemo({ lessonId: id, studentId: student });
  onLeave(() => {
    [...pending].forEach((ex) => save(ex));
    sb.removeChannel(ch);
    unmountMemo();
  });

  const picker = bindHomeworkSection(main, L, id, { st, speaks, hw });
  // mở thẳng bảng sửa khi đến từ trang Bài tập (#/lessons/<bài>/edit-<homework>)
  if (picker && focusEx?.startsWith('edit-')) {
    const target = picker.find(focusEx.slice(5));
    if (target && target.status === 'assigned') picker.open(target);
    focusEx = null;
  } else if (picker && focusEx === 'assign') {
    picker.open(null);
    focusEx = null;
  }

  // bài đang là homework (chưa nộp): khóa nút Kiểm tra trên lớp, chỉ đường sang trang Bài tập
  hw.filter((h) => h.status === 'assigned' && h.exercises).forEach((h) => h.exercises.forEach((exId) => {
    const el = exEl(exId);
    if (!el || el.querySelector('.in-hw')) return;
    el.insertAdjacentHTML('afterbegin', `<a class="in-hw" href="#/homework/${h.id}">🏡 Bài này đang là bài tập về nhà — làm trong trang Bài tập →</a>`);
    if (!isTeacher()) el.querySelectorAll('[data-act=check]').forEach((b) => (b.disabled = true));
  }));
  if (focusEx) exEl(focusEx)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ------------------------------------------------------------------ bài tập về nhà: chọn bài
/** Tên dễ hiểu cho từng bài tập (bảng từ vựng lấy theo tiêu đề mục) */
function exLabels(blocks) {
  const out = {};
  let h2 = '';
  blocks.forEach((b) => {
    if (b.t === 'h2' || b.t === 'h1') h2 = b.text;
    if (b.t === 'ex') out[b.id] = b.kind === 'vocab' ? (h2 ? `${h2} — ghi nghĩa từ` : `Ghi nghĩa ${b.items.length} từ vựng`) : b.title;
  });
  return out;
}

/** Bài trên lớp đã xong chưa (để gợi ý đưa sang homework) */
function classStatus(ex, p, speaks) {
  if (ex.pairs) return { done: true, label: 'luyện nghe' };
  if (isGraded(ex)) {
    if (!p?.results) {
      const started = p && Object.keys(p.answers || {}).length;
      return { done: false, label: started ? 'đang làm dở' : 'chưa làm' };
    }
    const r = Object.values(p.results);
    const ok = r.filter((x) => x.ok).length;
    return { done: ok === r.length, label: `${ok}/${r.length} đúng` };
  }
  if (ex.speak && !ex.items) {
    const sp = speaks.find((x) => x.prompt === ex.speak.prompt);
    return { done: !!sp && sp.status !== 'draft', label: sp && sp.status !== 'draft' ? 'đã nộp bài nói' : 'chưa ghi âm' };
  }
  const has = p && Object.keys(p.answers || {}).length;
  return { done: !!has, label: has ? 'đã làm' : 'chưa làm' };
}

function homeworkSection(L, hw) {
  return `
    <section class="card hw-section">
      <h2>🏡 Bài tập về nhà</h2>
      ${hw.length ? `<ul class="list hw-list">${hw.map((h) => `<li>
        <a href="#/homework/${h.id}">${esc(h.title)}</a> ${STATUS[h.status]}
        ${h.status === 'graded' ? `<span class="tag green">${h.score}/${h.auto_total}</span>` : dueLabel(h.due_date)}
        <span class="muted small">${h.exercises ? `${h.exercises.length} bài` : 'bộ có sẵn'}</span>
        ${isTeacher() ? `${h.status === 'assigned' ? `<button class="small ghost" data-hw-edit="${h.id}">✏️ Sửa</button>` : ''}
          <button class="small ghost" data-hw-mail="${h.id}">📧 Gửi mail</button> ${mailedLabel(h)}
          <button class="small ghost danger" data-hw-del="${h.id}">🗑 Xóa</button>` : ''}
      </li>`).join('')}</ul>` : `<p class="muted">${isTeacher() ? 'Chưa giao bài tập về nhà cho bài này.' : 'Giáo viên chưa giao bài tập về nhà.'}</p>`}
      ${isTeacher() ? '<div id="hwPicker"></div><p><button class="ghost" id="newHw">+ Giao bài tập về nhà</button></p>' : ''}
    </section>`;
}

function pickerHtml(L, ctx, editing) {
  const labels = { ...exLabels(L.blocks), ...exLabels(L.homework?.blocks || []) };
  const chosen = new Set(editing?.exercises || exercisesOf(L.homework?.blocks || []).map((e) => e.id));
  const cls = exercisesOf(L.blocks);
  const row = (ex, extra = '') => `
    <label class="pick"><input type="checkbox" name="ex" value="${esc(ex.id)}" ${chosen.has(ex.id) ? 'checked' : ''}>
      <span>${esc(labels[ex.id])}</span>${extra}</label>`;
  return `
    <form class="card hw-picker" id="hwForm">
      <h3>${editing ? '✏️ Sửa bài tập về nhà' : 'Giao bài tập về nhà'}</h3>
      <div class="pick-cols">
        <div>
          <h4>Bài về nhà có sẵn</h4>
          <p class="muted small">Bỏ tick bài không phù hợp.</p>
          ${exercisesOf(L.homework?.blocks || []).map((ex) => row(ex)).join('') || '<p class="muted small">Không có.</p>'}
        </div>
        <div>
          <h4>Bài trên lớp</h4>
          <p class="muted small">Tick để đưa sang homework. Phần học sinh đã làm trên lớp được giữ lại để làm tiếp.</p>
          ${cls.map((ex) => {
            const st = classStatus(ex, ctx.st[ex.id], ctx.speaks);
            return row(ex, ` <span class="tag ${st.done ? 'green' : 'orange'}">${esc(st.label)}</span>`);
          }).join('')}
          <p><button type="button" class="small ghost" id="pickUnfinished">Chọn tất cả bài chưa xong</button>
            <button type="button" class="small ghost" id="pickNone">Bỏ chọn bài trên lớp</button></p>
        </div>
      </div>
      <div class="row">
        <label>Tên bài <input name="title" value="${esc(editing?.title || L.homework?.title || `${L.title} — Homework`)}" style="min-width:16rem"></label>
        <label>Hạn nộp <input type="date" name="due_date" value="${esc(editing?.due_date || '')}"></label>
        <button type="submit" value="save">${editing ? 'Lưu thay đổi' : 'Giao bài'}</button>
        <button type="button" class="ghost" id="pickCancel">Hủy</button>
      </div>
    </form>`;
}

function bindHomeworkSection(main, L, id, ctx) {
  const box = $('#hwPicker');
  if (!box) return;
  const cls = exercisesOf(L.blocks);

  const open = (editing) => {
    box.innerHTML = pickerHtml(L, ctx, editing);
    $('#newHw').hidden = true;
    const f = $('#hwForm');
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#pickCancel').onclick = () => { box.innerHTML = ''; $('#newHw').hidden = false; };
    $('#pickUnfinished').onclick = () => cls.forEach((ex) => {
      const cb = f.querySelector(`input[value="${CSS.escape(ex.id)}"]`);
      if (cb) cb.checked = !classStatus(ex, ctx.st[ex.id], ctx.speaks).done;
    });
    $('#pickNone').onclick = () => cls.forEach((ex) => {
      const cb = f.querySelector(`input[value="${CSS.escape(ex.id)}"]`);
      if (cb) cb.checked = false;
    });
    f.onsubmit = async (e) => {
      e.preventDefault();
      const exercises = [...f.querySelectorAll('input[name=ex]:checked')].map((c) => c.value);
      if (!exercises.length) return toast('Chọn ít nhất 1 bài', 'err');
      // giữ phần đã làm trên lớp để học sinh làm tiếp
      const answers = { ...(editing?.answers || {}) };
      exercises.forEach((exId) => {
        const p = ctx.st[exId];
        if (!answers[exId] && p && Object.keys(p.answers || {}).length) answers[exId] = p.answers;
      });
      const row = { exercises, answers, title: f.title.value.trim() || L.homework?.title || L.title, due_date: f.due_date.value || null };
      const wantMail = !editing; // giao mới → hỏi có gửi mail không
      let hwId = editing?.id;
      if (editing) {
        await q(sb.from('homework').update(row).eq('id', editing.id));
        toast('Đã lưu bài tập về nhà');
      } else {
        const [created] = await q(sb.from('homework').insert({
          ...row, student_id: sid(), lesson_id: id, skill: 'both',
          instructions: 'Làm trực tiếp trên site — phần điền / chọn được chấm tự động khi nộp.',
        }).select('id'));
        hwId = created.id;
        toast('Đã giao bài tập về nhà');
      }
      if (wantMail) await sendHomeworkMail(hwId);
      lesson(main, id);
    };
  };

  $('#newHw').onclick = () => open(null);
  main.querySelectorAll('[data-hw-edit]').forEach((b) => (b.onclick = () =>
    open(ctx.hw.find((h) => h.id === b.dataset.hwEdit))));
  main.querySelectorAll('[data-hw-mail]').forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    if (await sendHomeworkMail(b.dataset.hwMail)) lesson(main, id);
    else b.disabled = false;
  }));
  main.querySelectorAll('[data-hw-del]').forEach((b) => (b.onclick = async () => {
    const h = ctx.hw.find((x) => x.id === b.dataset.hwDel);
    const warn = h.status === 'assigned' ? '' : '\nHọc sinh đã nộp bài này — bài làm và điểm sẽ bị xóa luôn.';
    if (!confirm(`Xóa “${h.title}”?${warn}\nKhông hoàn tác được.`)) return;
    await q(sb.from('homework').delete().eq('id', h.id));
    toast('Đã xóa');
    lesson(main, id);
  }));
  return { open, find: (hwId) => ctx.hw.find((h) => h.id === hwId) };
}

// ------------------------------------------------------------------ sổ tay kiến thức
async function notes(main) {
  const memos = await q(sb.from('lesson_memos').select('*').eq('student_id', sid()).order('created_at', { ascending: true }));
  const groups = [];
  for (const meta of LESSONS) {
    const mine = memos.filter((m) => m.lesson_id === meta.id);
    if (mine.length) groups.push({ L: await loadLesson(meta.id), mine });
  }
  main.innerHTML = `
    <p><a href="#/lessons">← Bài học</a></p>
    <div class="row between"><h1>📒 Sổ tay kiến thức</h1><button class="ghost small" onclick="window.print()">🖨 In</button></div>
    <p class="muted">Tất cả memo đã lưu từ khung 📝 Ghi chú kiến thức, theo từng bài học.</p>
    ${groups.length === 0 ? '<div class="card"><p class="muted">Chưa có memo nào. Mở một bài học, viết vào khung 📝 rồi bấm Lưu memo.</p></div>'
      : groups.map(({ L, mine }) => `
        <section class="card">
          <h2>🌳 <a href="#/lessons/${L.id}">${esc(L.title)}</a> <span class="muted small">${esc(L.subtitle)}</span></h2>
          ${mine.map((m) => `<div class="note-item">
            <div class="memo-body">${memoHtml(m)}</div>
            <div class="muted small">${authorTag(m, m.student_id)} · ${fmtDate(m.created_at)}</div>
          </div>`).join('')}
        </section>`).join('')}`;
}
