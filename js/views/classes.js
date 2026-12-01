import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, toast, onLeave, $, STATUS, dueLabel } from '../lib.js';
import { LESSONS, loadLesson } from '../lessons/index.js';
import { renderBlocks, bindExercises, readAnswers, fillAnswers, applyResults, isGraded, exercisesOf } from '../exercise.js';
import { openSpeaking } from './speaking.js';

export default async function classes(main, params) {
  if (params[0] === 'notes') return notes(main);
  if (params[0]) return lesson(main, params[0], params[1]);
  return list(main);
}

// ------------------------------------------------------------------ danh sách bài học
async function list(main) {
  const [rows, hw] = await Promise.all([
    q(sb.from('lesson_progress').select('lesson_id,exercise_id,results,note').eq('student_id', sid())),
    q(sb.from('homework').select('id,lesson_id,status,score,auto_total,due_date').eq('student_id', sid()).not('lesson_id', 'is', null)),
  ]);
  const lessons = await Promise.all(LESSONS.map((m) => loadLesson(m.id)));

  main.innerHTML = `
    <h1>Bài học</h1>
    <p class="muted">Học trên lớp và ôn lại ở nhà. Mỗi bài có bài tập tự kiểm tra, ô ghi chú kiến thức và bài tập về nhà chấm tự động.</p>
    <div class="row" style="margin-bottom:1rem">
      <a class="btn ghost" href="#/lessons/notes">📒 Sổ tay kiến thức</a>
      <a class="btn ghost" href="#/log">🗓 Nhật ký buổi học</a>
    </div>
    <div class="lesson-grid">
      ${lessons.map((L) => {
        const exs = exercisesOf(L.blocks).filter(isGraded);
        const mine = rows.filter((r) => r.lesson_id === L.id);
        const done = exs.filter((e) => mine.some((r) => r.exercise_id === e.id && r.results)).length;
        const nNotes = mine.filter((r) => r.note.trim()).length;
        const h = hw.filter((x) => x.lesson_id === L.id).sort((a, b) => (b.due_date || '').localeCompare(a.due_date || ''))[0];
        return `<a class="card lesson-card" href="#/lessons/${L.id}">
          <div class="lesson-num">🌱 ${esc(L.title)}</div>
          <div class="lesson-sub">${esc(L.subtitle)}</div>
          <div class="progress"><span style="width:${exs.length ? Math.round((done / exs.length) * 100) : 0}%"></span></div>
          <div class="muted small">${done}/${exs.length} bài tập đã kiểm tra · ${nNotes} ghi chú</div>
          ${h ? `<div class="small">Homework: ${h.status === 'graded'
            ? `<span class="tag green">${h.score}/${h.auto_total}</span>` : STATUS[h.status]} ${h.status === 'assigned' ? dueLabel(h.due_date) : ''}</div>` : ''}
        </a>`;
      }).join('')}
    </div>`;
}

// ------------------------------------------------------------------ 1 bài học
async function lesson(main, id, focusEx) {
  const L = await loadLesson(id);
  if (!L) { main.innerHTML = '<div class="card">Không tìm thấy bài học.</div>'; return; }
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
      <div><h1>🌳 ${esc(L.title)}</h1><p class="muted">${esc(L.subtitle)}</p></div>
      <span class="live muted small" id="live" title="Câu trả lời và ghi chú cập nhật trực tiếp giữa giáo viên và học sinh">○ Đang kết nối…</span>
    </div>
    <div class="lesson" id="lessonBody">${renderBlocks(L.blocks, { mode: 'class' })}</div>
    ${L.homework ? homeworkSection(L, hw) : ''}`;

  const body = $('#lessonBody');
  const exEl = (ex) => body.querySelector(`[data-ex="${CSS.escape(ex)}"]`);
  const paint = (ex) => {
    const el = exEl(ex), s = st[ex];
    if (!el || !s) return;
    fillAnswers(el, s.answers);
    applyResults(el, s.results);
    const ta = el.querySelector('[data-note]');
    if (ta) {
      ta.value = s.note;
      if (s.note.trim()) ta.closest('details').open = true;
    }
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
    onnote(ex, text) {
      S(ex).note = text;
      const tag = exEl(ex).querySelector('.save-state');
      if (tag) tag.textContent = 'Đang lưu…';
      later(ex, 1000);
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
  onLeave(() => {
    [...pending].forEach((ex) => save(ex));
    sb.removeChannel(ch);
  });

  bindHomeworkSection(main, L, id);
  if (focusEx) exEl(focusEx)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function homeworkSection(L, hw) {
  return `
    <section class="card hw-section">
      <h2>🏡 Bài tập về nhà — ${esc(L.homework.title)}</h2>
      ${hw.length ? `<ul class="list">${hw.map((h) => `<li>
        <a href="#/homework/${h.id}">${esc(h.title)}</a> ${STATUS[h.status]}
        ${h.status === 'graded' ? `<span class="tag green">${h.score}/${h.auto_total}</span>` : dueLabel(h.due_date)}
      </li>`).join('')}</ul>` : `<p class="muted">${isTeacher() ? 'Chưa giao bài tập về nhà cho bài này.' : 'Giáo viên chưa giao bài tập về nhà.'}</p>`}
      ${isTeacher() ? `<form class="row" id="assignHw">
        <label>Hạn nộp <input type="date" name="due_date"></label>
        <button type="submit">Giao bài tập về nhà</button>
      </form>` : ''}
    </section>`;
}

function bindHomeworkSection(main, L, id) {
  const f = $('#assignHw');
  if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault();
    await q(sb.from('homework').insert({
      student_id: sid(), lesson_id: id, title: L.homework.title, skill: 'both',
      due_date: f.due_date.value || null,
      instructions: 'Làm trực tiếp trên site — phần trắc nghiệm và điền từ được chấm tự động khi nộp.',
    }));
    toast('Đã giao bài tập về nhà');
    lesson(main, id);
  };
}

// ------------------------------------------------------------------ sổ tay kiến thức
async function notes(main) {
  const rows = await q(sb.from('lesson_progress').select('lesson_id,exercise_id,note,updated_at')
    .eq('student_id', sid()).neq('note', '').order('updated_at', { ascending: false }));
  const groups = [];
  for (const meta of LESSONS) {
    const mine = rows.filter((r) => r.lesson_id === meta.id && r.note.trim());
    if (!mine.length) continue;
    const L = await loadLesson(meta.id);
    const order = exercisesOf(L.blocks).map((e) => e.id);
    mine.sort((a, b) => order.indexOf(a.exercise_id) - order.indexOf(b.exercise_id));
    groups.push({ L, mine });
  }
  main.innerHTML = `
    <p><a href="#/lessons">← Bài học</a></p>
    <h1>📒 Sổ tay kiến thức</h1>
    <p class="muted">Tất cả ghi chú dưới các bài tập, gom lại để ôn tập.</p>
    ${groups.length === 0 ? '<div class="card"><p class="muted">Chưa có ghi chú nào. Mở một bài học và ghi vào ô “📝 Ghi chú kiến thức” dưới bài tập.</p></div>'
      : groups.map(({ L, mine }) => `
        <section class="card">
          <h2>🌳 ${esc(L.title)} <span class="muted small">${esc(L.subtitle)}</span></h2>
          ${mine.map((r) => {
            const ex = exercisesOf(L.blocks).find((e) => e.id === r.exercise_id);
            return `<div class="note-item">
              <a href="#/lessons/${L.id}/${r.exercise_id}" class="small">${esc(ex?.title || r.exercise_id)}</a>
              <div class="note-text">${nl2br(r.note)}</div>
              <div class="muted small">${fmtDate(r.updated_at)}</div>
            </div>`;
          }).join('')}
        </section>`).join('')}`;
}
