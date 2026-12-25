// 🔊 Câu hỏi nghe (TOEIC Speaking Q5–7): học sinh bấm nghe câu hỏi, không thấy chữ.
// Không nghe được thì bấm "Hiện câu hỏi". Sau khi đọc xong: 3 giây chuẩn bị → đồng hồ nói.
import { esc, toast } from './lib.js';
import { speak } from './exercise.js';

/** Dòng câu hỏi ẩn trong đề ghi âm: "[Q5 · 15s] How often…?" */
export const QA_LINE = /^\[(Q\d+)\s*·\s*(\d+)s\]\s*(.+)$/;

export const qaHtml = (label, sec, question, { prep = 3, hint = '' } = {}) => `
  <div class="qa" data-q="${esc(question)}" data-prep="${prep}" data-sec="${sec}">
    <div class="qa-bar">
      <b class="qa-label">${esc(label)}</b><span class="muted small">${prep} giây chuẩn bị · nói ${sec} giây</span>
      <button type="button" class="qa-play">🔊 Nghe câu hỏi</button>
      <span class="qa-clock"></span>
    </div>
    <details class="qa-show"><summary>👀 Không nghe được? Bấm để hiện câu hỏi</summary><p class="qa-text">${esc(question)}</p></details>
    ${hint ? `<details class="qa-show qa-hint"><summary>💡 Gợi ý câu mở đầu</summary><p>${hint}</p></details>` : ''}
  </div>`;

/** Đề ghi âm: dòng [Qn · Ns] thành ô nghe ẩn chữ, dòng khác giữ nguyên */
export function renderPromptQA(prompt) {
  return String(prompt || '').split('\n').map((l) => {
    const m = l.match(QA_LINE);
    return m ? qaHtml(m[1], +m[2], m[3]) : esc(l);
  }).join('<br>');
}

// ---------------------------------------------------------------- beep + đếm giờ
let actx = null;
function beep() {
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = 880; g.gain.value = 0.15;
    o.connect(g); g.connect(actx.destination);
    o.start(); o.stop(actx.currentTime + 0.25);
  } catch { /* không có âm thanh cũng không sao */ }
}

function stopQA(box) {
  clearInterval(box._iv); box._iv = null; box._run = (box._run || 0) + 1;
  const d = box._done; box._done = null; d?.();
  box.classList.remove('prep', 'talk', 'over');
}

/** Đọc câu hỏi rồi đếm giờ. Trả về Promise xong khi hết giờ nói (dùng cho "thi liền 3 câu"). */
export function playQA(box, { onPrepEnd } = {}) {
  stopQA(box);
  const run = box._run, clock = box.querySelector('.qa-clock');
  const q = box.dataset.q, prep = +box.dataset.prep || 3, sec = +box.dataset.sec || 15;
  if (!('speechSynthesis' in window)) {
    box.querySelector('.qa-show').open = true;
    toast('Trình duyệt này không đọc được câu hỏi. Câu hỏi đã hiện ra bên dưới.', 'err');
  }
  clock.textContent = '🔊 Đang đọc câu hỏi…';
  return new Promise((resolve) => {
    const done = () => { if (box._done === resolve) box._done = null; resolve(); };
    box._done = resolve;
    let started = false;
    const count = (n, cls, label, next) => {
      box.classList.remove('prep', 'talk'); box.classList.add(cls);
      const end = Date.now() + n * 1000;
      const tick = () => {
        if (box._run !== run || !box.isConnected) { clearInterval(box._iv); done(); return; }
        const left = Math.ceil((end - Date.now()) / 1000);
        if (left <= 0) { clearInterval(box._iv); next(); return; }
        clock.textContent = `${label} ${left}s`;
      };
      clearInterval(box._iv); tick(); box._iv = setInterval(tick, 250);
    };
    const start = () => {
      if (started || box._run !== run) return;
      started = true;
      count(prep, 'prep', '⏳ Chuẩn bị', () => {
        beep(); onPrepEnd?.();
        count(sec, 'talk', '🎙 Nói đi!', () => {
          box.classList.remove('talk'); box.classList.add('over');
          clock.textContent = '⏰ Hết giờ!'; beep(); done();
        });
      });
    };
    speak(`${q} Begin preparing now.`, 0.9, start);
    // một số máy (iPhone) không báo đọc xong → tự bắt đầu sau thời gian ước tính
    setTimeout(start, 2500 + q.split(/\s+/).length * 420);
  });
}

// ---------------------------------------------------------------- bấm nút (gắn 1 lần cho cả trang)
if (typeof document !== 'undefined' && !window.__qaBound) {
  window.__qaBound = true;
  document.addEventListener('click', async (e) => {
    const play = e.target.closest('.qa-play');
    if (play) { playQA(play.closest('.qa')); return; }
    const all = e.target.closest('.qa-run');
    if (all) {
      const set = all.closest('.qa-set') || all.closest('[data-ex]')?.parentElement;
      const boxes = [...(set?.querySelectorAll('.qa') || [])];
      if (all._busy) { all._busy = false; boxes.forEach(stopQA); window.speechSynthesis?.cancel(); all.textContent = all.dataset.label; return; }
      all._busy = true; all.dataset.label ||= all.textContent; all.textContent = '⏹ Dừng thi thử';
      for (const b of boxes) {
        if (!all._busy) break;
        b.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await playQA(b);
        await new Promise((r) => setTimeout(r, 1200));
      }
      all._busy = false; all.textContent = all.dataset.label;
    }
  });
}

// ---------------------------------------------------------------- 🎧 Phòng thi thử Q5–7 (như thi thật)
// Máy đọc tình huống → mỗi câu: đọc câu hỏi + "Begin preparing now" → 3 giây chuẩn bị → bíp → đếm giờ nói → tự sang câu sau.
const sayP = (text, rate = 0.9) => new Promise((res) => {
  let ok = false; const fin = () => { if (!ok) { ok = true; res(); } };
  if ('speechSynthesis' in window) speak(text, rate, fin);
  setTimeout(fin, 1500 + String(text).split(/\s+/).length * 430);
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const examHtml = (exam) => `
  <div class="exam-room" data-exam="${esc(exam.id)}">
    <div class="exam-head"><b>🎧 Phòng thi thử Q5–7 · ${esc(exam.title)}</b></div>
    <div class="exam-screen">
      <p class="situation"><i>${esc(exam.situation)}</i></p>
      ${exam.qs.map((q, i) => `
        <div class="exam-q" data-q="${esc(q)}" data-sec="${i === 2 ? 30 : 15}">
          <div class="qa-bar"><b class="qa-label">Question ${i + 5}</b><span class="muted small">3 giây chuẩn bị · nói ${i === 2 ? 30 : 15} giây</span><span class="qa-clock"></span></div>
          <details class="qa-show"><summary>👀 Không nghe được? Bấm để hiện câu hỏi</summary><p class="qa-text">${esc(q)}</p></details>
        </div>`).join('')}
    </div>
    <div class="exam-ctl">
      <button type="button" class="exam-start">▶ Bắt đầu thi</button>
      <label class="small"><input type="checkbox" class="exam-rec" checked> 🎙 Ghi âm cả bài để nghe lại</label>
    </div>
    <div class="exam-play"></div>
  </div>`;

async function runExam(room, btn) {
  if (room._busy) { room._stop = true; window.speechSynthesis?.cancel(); return; }
  room._busy = true; room._stop = false; btn.textContent = '⏹ Dừng thi';
  const qs = [...room.querySelectorAll('.exam-q')];
  qs.forEach((q) => { q.classList.remove('prep', 'talk', 'over', 'now'); q.querySelector('.qa-clock').textContent = ''; });
  // ghi âm (chỉ lưu trên máy để nghe lại, không gửi đi)
  let rec = null, stream = null; const chunks = [];
  if (room.querySelector('.exam-rec').checked && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream); rec.ondataavailable = (e) => e.data.size && chunks.push(e.data); rec.start();
    } catch { toast('Không mở được micro — vẫn thi được nhưng không ghi âm.', 'err'); }
  }
  const tick = async (q, sec, cls, label) => {
    q.classList.remove('prep', 'talk'); q.classList.add(cls);
    const clock = q.querySelector('.qa-clock'), end = Date.now() + sec * 1000;
    while (!room._stop) {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) break;
      clock.textContent = `${label} 00:${String(left).padStart(2, '0')}`;
      await wait(200);
    }
  };
  if (!room._stop) await sayP(room.querySelector('.situation').textContent);
  for (const [i, q] of qs.entries()) {
    if (room._stop) break;
    q.classList.add('now'); q.scrollIntoView({ behavior: 'smooth', block: 'center' });
    q.querySelector('.qa-clock').textContent = '🔊 Đang đọc câu hỏi…';
    await sayP(`Question ${i + 5}. ${q.dataset.q}`);
    if (room._stop) break;
    await sayP('Begin preparing now.', 1);
    await tick(q, 3, 'prep', '⏳ PREPARATION TIME');
    if (room._stop) break;
    beep();
    await tick(q, +q.dataset.sec, 'talk', '🎙 RESPONSE TIME');
    q.classList.remove('talk', 'now'); q.classList.add('over');
    q.querySelector('.qa-clock').textContent = room._stop ? '' : '✓ Hết giờ';
    beep(); await wait(1200);
  }
  if (rec) {
    await new Promise((r) => { rec.onstop = r; rec.stop(); });
    stream.getTracks().forEach((t) => t.stop());
    if (chunks.length) {
      const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
      room.querySelector('.exam-play').innerHTML = `<p class="small"><b>Bản ghi bài thi</b> (chỉ lưu trên máy này, nghe lại rồi tự kiểm tra):</p>
        <audio controls src="${url}"></audio> <a class="small" href="${url}" download="thi-thu-q5-7.webm">⬇ Tải về</a>`;
    }
  }
  room._busy = false; btn.textContent = '▶ Thi lại';
  if (!room._stop) toast('Xong bài thi! Nghe lại bản ghi và viết lại câu trả lời bên dưới.');
}

if (typeof document !== 'undefined' && !window.__examBound) {
  window.__examBound = true;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.exam-start');
    if (b) runExam(b.closest('.exam-room'), b);
  });
}
