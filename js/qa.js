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
    speak(q, 0.9, start);
    // một số máy (iPhone) không báo đọc xong → tự bắt đầu sau thời gian ước tính
    setTimeout(start, 1500 + q.split(/\s+/).length * 420);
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
