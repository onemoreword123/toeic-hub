import { sb, q, sid, isTeacher, currentStudent, esc, fmtDate, dueLabel, SKILL,
  loadActivity, activityStrip } from '../lib.js';
import { LESSONS, loadVisibility, isOpen } from '../lessons/index.js';

export default async function dashboard(main) {
  const id = sid();
  const st = currentStudent();
  const [hw, writings, lastLesson, speaks, activity, lastProg, memoCount] = await Promise.all([
    q(sb.from('homework').select('*').eq('student_id', id).order('due_date', { ascending: true, nullsFirst: false })),
    q(sb.from('writings').select('id,task_type,prompt,status,score,max_score,feedback,graded_at,submitted_at,updated_at')
      .eq('student_id', id).order('updated_at', { ascending: false }).limit(30)),
    q(sb.from('lessons').select('*').eq('student_id', id).order('lesson_date', { ascending: false }).limit(1)),
    q(sb.from('speakings').select('id,task_type,prompt,status,score,max_score,graded_at,submitted_at,updated_at')
      .eq('student_id', id).order('updated_at', { ascending: false }).limit(30)),
    loadActivity(id),
    q(sb.from('lesson_progress').select('lesson_id,updated_at').eq('student_id', id)
      .order('updated_at', { ascending: false }).limit(1)),
    sb.from('lesson_memos').select('id', { count: 'exact', head: true }).eq('student_id', id).then((r) => r.count || 0),
  ]);
  await loadVisibility();
  const shown = LESSONS.filter((l) => isOpen(l) || isTeacher());
  const cur = shown.find((l) => l.id === lastProg[0]?.lesson_id) || shown[shown.length - 1];

  const todo = hw.filter((h) => h.status === 'assigned');
  const drafts = writings.filter((w) => w.status === 'draft');
  const toGradeHw = hw.filter((h) => h.status === 'submitted');
  const toGradeW = writings.filter((w) => w.status === 'submitted');
  const toGradeS = speaks.filter((s) => s.status === 'submitted');
  const toGrade = toGradeHw.length + toGradeW.length + toGradeS.length;
  const speakTodo = speaks.filter((s) => s.status === 'draft');
  const feedback = [
    ...hw.filter((h) => h.status === 'graded').map((h) => ({ kind: 'Bài tập', title: h.title, at: h.graded_at, href: '#/homework', score: h.score })),
    ...writings.filter((w) => w.status === 'graded').map((w) => ({ kind: 'Writing', title: w.prompt.slice(0, 60), at: w.graded_at, href: `#/writing/${w.id}`, score: `${w.score ?? '?'}/${w.max_score ?? '?'}` })),
    ...speaks.filter((s) => s.status === 'graded').map((s) => ({ kind: 'Speaking', title: s.prompt.split('\n')[0].slice(0, 60), at: s.graded_at, href: `#/speaking/${s.id}`, score: `${s.score ?? '?'}/${s.max_score ?? '?'}` })),
  ].sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 4);

  const graded = speaks.filter((s) => s.status === 'graded').slice(0, 5);
  const speakAvg = graded.length
    ? (graded.reduce((a, s) => a + Number(s.score) / Number(s.max_score), 0) / graded.length * 100).toFixed(0)
    : null;
  const recent = speaks.filter((s) => s.submitted_at && Date.now() - new Date(s.submitted_at) < 7 * 86400000).length;

  const hello = isTeacher()
    ? `<h1>${esc(st?.full_name || st?.email)}</h1>`
    : `<h1>Chào ${esc(st?.full_name || '')} 👋</h1>`;

  main.innerHTML = `
    ${hello}
    <p class="muted">${st?.target_score ? `Mục tiêu: <b>${st.target_score}</b> điểm TOEIC` : ''}</p>

    ${cur ? `<a class="card lesson-cta" href="#/lessons/${cur.id}">
      <span class="cta-icon">🌳</span>
      <span><b>${lastProg[0] ? 'Tiếp tục' : 'Bắt đầu'}: ${esc(cur.title)}</b><br><span class="muted small">${esc(cur.subtitle)}</span></span>
      <span class="cta-go">→</span></a>` : ''}
    <a class="card lesson-cta memo-cta" href="#/lessons/notes">
      <span class="cta-icon">📒</span>
      <span><b>Sổ tay kiến thức</b><br><span class="muted small">${memoCount} memo đã lưu · ôn lại kiến thức đã ghi</span></span>
      <span class="cta-go">→</span></a>

    <div class="grid">
      <section class="card">
        <h3>7–14 ngày qua</h3>
        ${activityStrip(activity)}
        <p class="muted small">Ô xanh = ngày có học bài, ghi âm, viết bài hoặc nộp bài tập.</p>
      </section>

      <section class="card">
        <h3>🎤 Speaking</h3>
        <p class="big">${recent}</p><p class="muted">bài nói đã nộp trong 7 ngày qua
          ${speakAvg !== null ? ` · ${graded.length} bài chấm gần nhất đạt TB <b>${speakAvg}%</b>` : ''}</p>
        <a href="#/speaking">${isTeacher() ? 'Xem bài nói →' : 'Luyện nói ngay →'}</a>
      </section>
    </div>

    ${isTeacher() ? `
    <section class="card">
      <h3>Cần chấm (${toGrade})</h3>
      ${toGrade === 0 ? '<p class="muted">Không có bài nào đang chờ.</p>' : `<ul class="list">
        ${toGradeHw.map((h) => `<li><a href="#/homework">${esc(h.title)}</a> <span class="muted small">nộp ${fmtDate(h.submitted_at)}</span></li>`).join('')}
        ${toGradeS.map((s) => `<li><a href="#/speaking/${s.id}">🎤 ${esc(s.prompt.split('\n')[0].slice(0, 70) || 'Bài nói')}</a> <span class="muted small">nộp ${fmtDate(s.submitted_at)}</span></li>`).join('')}
        ${toGradeW.map((w) => `<li><a href="#/writing/${w.id}">✍️ ${esc(w.prompt.slice(0, 70) || 'Bài viết')}</a> <span class="muted small">nộp ${fmtDate(w.submitted_at)}</span></li>`).join('')}
      </ul>`}
    </section>` : ''}

    <section class="card">
      <h3>Bài tập chưa nộp (${todo.length})</h3>
      ${todo.length === 0 ? '<p class="muted">Không còn bài nào 🎉</p>' : `<ul class="list">
        ${todo.map((h) => `<li><a href="${h.lesson_id ? `#/homework/${h.id}` : '#/homework'}">${esc(h.title)}</a> ${SKILL[h.skill]} ${dueLabel(h.due_date)}</li>`).join('')}
      </ul>`}
      ${speakTodo.length ? `<p>🎤 ${speakTodo.length} bài nói chưa nộp: ${speakTodo.slice(0, 3).map((s) =>
        `<a href="#/speaking/${s.id}">${esc(s.prompt.split('\n')[0].slice(0, 40) || 'bài nói')}</a>`).join(', ')}</p>` : ''}
      ${drafts.length ? `<p>✍️ ${drafts.length} bài viết đang nháp: ${drafts.slice(0, 3).map((w) =>
        `<a href="#/writing/${w.id}">${esc(w.prompt.slice(0, 40) || 'bài viết')}</a>`).join(', ')}</p>` : ''}
    </section>

    <div class="grid">
      <section class="card">
        <h3>Nhận xét mới</h3>
        ${feedback.length === 0 ? '<p class="muted">Chưa có.</p>' : `<ul class="list">
          ${feedback.map((f) => `<li><a href="${f.href}">${f.kind}: ${esc(f.title)}</a>
            <span class="tag green">${esc(f.score ?? '')}</span> <span class="muted small">${fmtDate(f.at)}</span></li>`).join('')}
        </ul>`}
      </section>
      <section class="card">
        <h3>Buổi học gần nhất</h3>
        ${lastLesson[0] ? `<p><b>${fmtDate(lastLesson[0].lesson_date)}</b> · ${SKILL[lastLesson[0].skill]}</p>
          <p>${esc(lastLesson[0].topic)}</p>
          ${!isTeacher() && !lastLesson[0].student_reflection
            ? '<p class="warn small">Em chưa viết tóm tắt cho buổi này.</p>' : ''}
          <a href="#/lessons">Xem nhật ký →</a>` : '<p class="muted">Chưa có buổi học nào.</p>'}
      </section>
    </div>`;
}
