import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, today, toast, formData, $, $$ } from '../lib.js';

const PARTS = {
  '': { label: 'Full test (100 câu)', total: 100 },
  1: { label: 'Part 1 · Tranh', total: 6 },
  2: { label: 'Part 2 · Hỏi–đáp', total: 25 },
  3: { label: 'Part 3 · Hội thoại', total: 39 },
  4: { label: 'Part 4 · Bài nói', total: 30 },
};
const COLORS = { '': '#2a5bd7', 1: '#0f9d77', 2: '#d9822b', 3: '#8e44ad', 4: '#c0392b' };
const key = (p) => (p === null || p === undefined ? '' : String(p));

export default async function listening(main) {
  const rows = await q(sb.from('listening_logs').select('*').eq('student_id', sid())
    .order('log_date', { ascending: true }).order('created_at', { ascending: true }));

  const pct = (r) => Math.round((r.correct / r.total) * 100);

  // trung bình 5 lần gần nhất theo từng phần
  const stats = Object.keys(PARTS).map((p) => {
    const list = rows.filter((r) => key(r.part) === p).slice(-5);
    const avg = list.length ? Math.round(list.reduce((s, r) => s + r.correct / r.total, 0) / list.length * 100) : null;
    return { p, avg, n: list.length };
  });

  main.innerHTML = `
    <h1>Listening</h1>
    <details class="card" id="newBox" ${!isTeacher() ? 'open' : ''}>
      <summary><b>+ Ghi kết quả luyện nghe</b></summary>
      <form class="stack" id="newLog">
        <div class="row">
          <label>Ngày <input type="date" name="log_date" value="${today()}" required></label>
          <label>Phần <select name="part">${Object.entries(PARTS).map(([k, v]) =>
            `<option value="${k}">${v.label}</option>`).join('')}</select></label>
        </div>
        <label>Nguồn đề <input name="source" placeholder="VD: ETS 2024 – Test 3" required></label>
        <div class="row">
          <label>Số câu đúng <input type="number" name="correct" min="0" required style="width:7rem"></label>
          <label>Tổng số câu <input type="number" name="total" min="1" value="100" required style="width:7rem"></label>
          <label>Thời gian (phút) <input type="number" name="minutes" min="0" style="width:7rem"></label>
        </div>
        <label>Câu sai & lý do / từ mới nghe được
          <textarea name="mistakes" rows="4" placeholder="Câu 15: nghe nhầm 'contract' thành 'contact'…&#10;Từ mới: invoice, reimburse…"></textarea>
        </label>
        <div><button type="submit">Lưu</button></div>
      </form>
    </details>

    <div class="stat-row">
      ${stats.map((s) => `<div class="stat card" style="border-top:4px solid ${COLORS[s.p]}">
        <div class="muted small">${PARTS[s.p].label}</div>
        <div class="big">${s.avg === null ? '–' : s.avg + '%'}</div>
        <div class="muted small">${s.n ? `TB ${s.n} lần gần nhất` : 'chưa có'}</div>
      </div>`).join('')}
    </div>

    <section class="card">
      <h3>Tiến bộ (% câu đúng)</h3>
      ${rows.length < 2 ? '<p class="muted">Cần ít nhất 2 lần luyện để vẽ biểu đồ.</p>' : chart(rows)}
    </section>

    <section class="card table-wrap">
      <h3>Nhật ký</h3>
      ${rows.length === 0 ? '<p class="muted">Chưa có.</p>' : `<table>
        <thead><tr><th>Ngày</th><th>Nguồn</th><th>Phần</th><th>Kết quả</th><th>Câu sai / ghi chú</th><th>Nhận xét GV</th><th></th></tr></thead>
        <tbody>${[...rows].reverse().map((r) => `
          <tr>
            <td>${fmtDate(r.log_date)}</td>
            <td>${esc(r.source)}</td>
            <td>${r.part ? 'P' + r.part : 'Full'}</td>
            <td><b>${r.correct}/${r.total}</b> <span class="muted">(${pct(r)}%)</span>${r.minutes ? `<br><span class="muted small">${r.minutes} phút</span>` : ''}</td>
            <td class="notes">${nl2br(r.mistakes)}</td>
            <td class="notes">${isTeacher()
              ? `<form class="comment" data-id="${r.id}"><textarea name="c" rows="2">${esc(r.teacher_comment)}</textarea><button class="small ghost">Lưu</button></form>`
              : nl2br(r.teacher_comment)}</td>
            <td><button class="ghost small danger" data-del="${r.id}" title="Xóa">✕</button></td>
          </tr>`).join('')}</tbody>
      </table>`}
    </section>`;

  const f = $('#newLog');
  f.part.onchange = () => (f.total.value = PARTS[f.part.value].total);
  f.onsubmit = async (e) => {
    e.preventDefault();
    const d = formData(f);
    const row = {
      student_id: sid(),
      log_date: d.log_date,
      source: d.source.trim(),
      part: d.part === '' ? null : Number(d.part),
      correct: Number(d.correct),
      total: Number(d.total),
      minutes: d.minutes === '' ? null : Number(d.minutes),
      mistakes: d.mistakes,
    };
    if (row.correct > row.total) return toast('Số câu đúng lớn hơn tổng số câu', 'err');
    await q(sb.from('listening_logs').insert(row));
    toast('Đã lưu 👍');
    listening(main);
  };

  $$('form.comment', main).forEach((cf) => (cf.onsubmit = async (e) => {
    e.preventDefault();
    await q(sb.from('listening_logs').update({ teacher_comment: cf.c.value }).eq('id', cf.dataset.id));
    toast('Đã lưu nhận xét');
  }));
  $$('[data-del]', main).forEach((b) => (b.onclick = async () => {
    if (!confirm('Xóa dòng này?')) return;
    await q(sb.from('listening_logs').delete().eq('id', b.dataset.del));
    listening(main);
  }));
}

// Biểu đồ SVG nhẹ: mỗi phần 1 đường
function chart(rows) {
  const W = 720, H = 240, L = 36, R = 12, T = 12, B = 28;
  const n = rows.length;
  const x = (i) => L + (n === 1 ? 0 : (i / (n - 1)) * (W - L - R));
  const y = (v) => T + (1 - v / 100) * (H - T - B);
  const grid = [0, 25, 50, 75, 100].map((v) =>
    `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="axis">${v}</text>`).join('');
  const series = Object.keys(PARTS).map((p) => {
    const pts = rows.map((r, i) => ({ r, i })).filter(({ r }) => key(r.part) === p);
    if (!pts.length) return '';
    const d = pts.map(({ r, i }, j) => `${j ? 'L' : 'M'}${x(i).toFixed(1)},${y(r.correct / r.total * 100).toFixed(1)}`).join(' ');
    return `<path d="${d}" fill="none" stroke="${COLORS[p]}" stroke-width="2"/>` +
      pts.map(({ r, i }) => `<circle cx="${x(i).toFixed(1)}" cy="${y(r.correct / r.total * 100).toFixed(1)}" r="4" fill="${COLORS[p]}">
        <title>${fmtDate(r.log_date)} · ${PARTS[key(r.part)].label} · ${r.correct}/${r.total}</title></circle>`).join('');
  }).join('');
  const first = fmtDate(rows[0].log_date), last = fmtDate(rows[n - 1].log_date);
  const used = Object.keys(PARTS).filter((p) => rows.some((r) => key(r.part) === p));
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Biểu đồ % câu đúng theo thời gian">
      ${grid}${series}
      <text x="${L}" y="${H - 6}" class="axis">${first}</text>
      <text x="${W - R}" y="${H - 6}" text-anchor="end" class="axis">${last}</text>
    </svg>
    <div class="legend">${used.map((p) => `<span><i style="background:${COLORS[p]}"></i>${PARTS[p].label}</span>`).join('')}</div>`;
}
