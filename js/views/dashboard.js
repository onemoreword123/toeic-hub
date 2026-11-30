import { sb, q, sid, isTeacher, currentStudent, esc, fmtDate, dueLabel, SKILL,
  loadActivity, activityStrip } from '../lib.js';

export default async function dashboard(main) {
  const id = sid();
  const st = currentStudent();
  const [hw, writings, lastLesson, logs, activity] = await Promise.all([
    q(sb.from('homework').select('*').eq('student_id', id).order('due_date', { ascending: true, nullsFirst: false })),
    q(sb.from('writings').select('id,task_type,prompt,status,score,max_score,feedback,graded_at,submitted_at,updated_at')
      .eq('student_id', id).order('updated_at', { ascending: false }).limit(30)),
    q(sb.from('lessons').select('*').eq('student_id', id).order('lesson_date', { ascending: false }).limit(1)),
    q(sb.from('listening_logs').select('correct,total,log_date').eq('student_id', id)
      .order('log_date', { ascending: false }).limit(10)),
    loadActivity(id),
  ]);

  const todo = hw.filter((h) => h.status === 'assigned');
  const drafts = writings.filter((w) => w.status === 'draft');
  const toGradeHw = hw.filter((h) => h.status === 'submitted');
  const toGradeW = writings.filter((w) => w.status === 'submitted');
  const feedback = [
    ...hw.filter((h) => h.status === 'graded').map((h) => ({ kind: 'Bài tập', title: h.title, at: h.graded_at, href: '#/homework', score: h.score })),
    ...writings.filter((w) => w.status === 'graded').map((w) => ({ kind: 'Writing', title: w.prompt.slice(0, 60), at: w.graded_at, href: `#/writing/${w.id}`, score: `${w.score ?? '?'}/${w.max_score ?? '?'}` })),
  ].sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 4);

  const avg = logs.length
    ? Math.round((logs.reduce((s, l) => s + l.correct / l.total, 0) / logs.length) * 100)
    : null;

  const hello = isTeacher()
    ? `<h1>${esc(st?.full_name || st?.email)}</h1>`
    : `<h1>Chào ${esc(st?.full_name || '')} 👋</h1>`;

  main.innerHTML = `
    ${hello}
    <p class="muted">${st?.target_score ? `Mục tiêu: <b>${st.target_score}</b> điểm TOEIC` : ''}</p>

    <div class="grid">
      <section class="card">
        <h3>7–14 ngày qua</h3>
        ${activityStrip(activity)}
        <p class="muted small">Ô màu = ngày có luyện nghe, viết bài hoặc nộp bài tập.</p>
      </section>

      <section class="card">
        <h3>🎧 Listening gần đây</h3>
        ${avg === null ? '<p class="muted">Chưa có bài luyện nào.</p>'
          : `<p class="big">${avg}%</p><p class="muted">đúng trung bình ${logs.length} lần luyện gần nhất</p>`}
        <a href="#/listening">${isTeacher() ? 'Xem nhật ký nghe →' : 'Ghi kết quả luyện nghe →'}</a>
      </section>
    </div>

    ${isTeacher() ? `
    <section class="card">
      <h3>Cần chấm (${toGradeHw.length + toGradeW.length})</h3>
      ${toGradeHw.length + toGradeW.length === 0 ? '<p class="muted">Không có bài nào đang chờ.</p>' : `<ul class="list">
        ${toGradeHw.map((h) => `<li><a href="#/homework">${esc(h.title)}</a> <span class="muted small">nộp ${fmtDate(h.submitted_at)}</span></li>`).join('')}
        ${toGradeW.map((w) => `<li><a href="#/writing/${w.id}">✍️ ${esc(w.prompt.slice(0, 70) || 'Bài viết')}</a> <span class="muted small">nộp ${fmtDate(w.submitted_at)}</span></li>`).join('')}
      </ul>`}
    </section>` : ''}

    <section class="card">
      <h3>Bài tập chưa nộp (${todo.length})</h3>
      ${todo.length === 0 ? '<p class="muted">Không còn bài nào 🎉</p>' : `<ul class="list">
        ${todo.map((h) => `<li><a href="#/homework">${esc(h.title)}</a> ${SKILL[h.skill]} ${dueLabel(h.due_date)}</li>`).join('')}
      </ul>`}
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
