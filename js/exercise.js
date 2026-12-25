// Hiển thị bài học / bài tập tương tác (dùng chung cho Bài học trên lớp và Homework)
import { esc, toast } from './lib.js';

const GRADED = new Set(['blank', 'select', 'sentence', 'sort', 'syll']);

// ---------------------------------------------------------------- 🔊 phát âm (giọng đọc có sẵn của trình duyệt, miễn phí)
let voices = [];
const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
if (hasTTS) {
  const load = () => (voices = speechSynthesis.getVoices());
  load();
  speechSynthesis.onvoiceschanged = load;
}
function pickVoice() {
  const us = voices.filter((v) => /^en[-_]US/i.test(v.lang));
  return us.find((v) => /natural|google|samantha|aria|jenny|ava/i.test(v.name)) || us[0]
    || voices.find((v) => /^en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
}
export function speak(text, rate = 0.85, onend) {
  if (!hasTTS) { toast('Trình duyệt này không hỗ trợ đọc to. Hãy dùng Chrome, Edge hoặc Safari.', 'err'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/-/g, '').replace(/\*/g, ''));
  u.lang = 'en-US';
  u.rate = rate;
  const v = pickVoice();
  if (v) u.voice = v;
  if (onend) u.onend = onend;
  speechSynthesis.speak(u);
}
const sayBtn = (text, label = '🔊') =>
  `<button type="button" class="say-btn" data-say="${esc(text)}" title="Nghe phát âm" aria-label="Nghe phát âm">${label}</button>`;

export const isGraded = (ex) => !ex.ungraded && (ex.cloze ? GRADED.has(ex.clozeKind || 'blank') : (ex.items || []).some((i) => GRADED.has(i.kind)));
export const exercisesOf = (blocks) => blocks.filter((b) => b.t === 'ex');
/** Bài ghi nghĩa từ vựng: có nút Kiểm tra (tự kiểm tra, không tính điểm homework) */
export const isSelfCheck = (ex) => ex.kind === 'vocab';

/** Tổng số ô được chấm của một bài tập */
export function gradedCount(ex) {
  if (ex.ungraded) return 0;
  if (ex.cloze) return GRADED.has(ex.clozeKind || 'blank') ? (ex.cloze.match(/\[\[\w+(\|\w+)?\]\]/g) || []).length : 0;
  return (ex.items || []).filter((i) => GRADED.has(i.kind)).length;
}

export function renderBlocks(blocks, opts) {
  return blocks.map((b) => block(b, opts)).join('');
}

function block(b, o) {
  switch (b.t) {
    case 'h1': return `<h2 class="lh1">${esc(b.text)}</h2>`;
    case 'h2': return `<h3 class="lh2">${esc(b.text)}</h3>`;
    case 'html': return `<div class="lhtml">${b.html}</div>`; // nội dung soạn sẵn, tin cậy
    case 'photos': return photos(b.items);
    case 'ex': return exercise(b, o);
    default: return '';
  }
}

function photos(items, small = false) {
  return `<div class="photos ${small ? 'small' : ''}">${items.map(([l, src]) =>
    `<figure><img src="${esc(src)}" alt="Photo ${esc(l)}" loading="lazy"><figcaption>PHOTO ${esc(l)}</figcaption></figure>`).join('')}</div>`;
}

function control(ex, id, kind, options) {
  const opts = options || ex.options || [];
  switch (kind) {
    case 'select':
      return `<select data-item="${esc(id)}" data-k="select"><option value=""></option>${opts.map((v) =>
        `<option>${esc(v)}</option>`).join('')}</select>`;
    case 'sentence':
      return `<input class="sentence" data-item="${esc(id)}" data-k="sentence" autocomplete="off" spellcheck="false" placeholder="Viết lại câu đúng…">`;
    case 'note':
      return `<input class="note-in" data-item="${esc(id)}" data-k="note" autocomplete="off">`;
    case 'free':
      return `<textarea data-item="${esc(id)}" data-k="free" rows="3"></textarea>`;
    default:
      return `<input class="blank" data-item="${esc(id)}" data-k="blank" autocomplete="off" spellcheck="false">`;
  }
}

function markText(it) {
  const words = it.q.split(/\s+/);
  const pause = it.mode === 'pause' || it.mode === 'both';
  const stress = it.mode !== 'pause';
  const word = (w) => (/^\*.*\*[.,:;!?]*$/.test(w) ? `<b>${esc(w.replace(/\*/g, ''))}</b>` : esc(w));
  return `<p class="mk" data-item="${esc(it.id)}" data-k="mark" data-mode="${it.mode}">${words.map((w, i) =>
    `<span class="w${stress ? ' click' : ''}" data-i="${i}">${word(w)}</span>${
      i < words.length - 1 ? (pause ? `<span class="gap click" data-i="${i}" title="Ngắt ở đây"></span>` : ' ') : ''}`).join('')}</p>`;
}

function syllables(it) {
  const parts = (it.word || it.q).split('-');
  return `<span class="syl" data-item="${esc(it.id)}" data-k="syll">${parts.map((p, i) =>
    `<button type="button" class="sy" data-i="${i + 1}">${esc(p)}</button>`).join('<span class="dash">-</span>')}</span>`;
}

function item(ex, it) {
  const sb = ex.say ? sayBtn(it.word || it.q) : '';
  if (it.kind === 'mark') return `<div class="it mark-it">${markText(it)}</div>`;
  if (it.kind === 'note' || it.kind === 'free') {
    return `<label class="it vocab"><span>${esc(it.q)} ${sb}</span>${control(ex, it.id, it.kind)}</label>`;
  }
  if (it.kind === 'sort') {
    return `<div class="it sortit"><span class="word">${esc(it.q)}</span>${sb}${control(ex, it.id, 'select', it.options)}</div>`;
  }
  if (it.kind === 'syll') {
    const label = it.q.replace(/^\d+\.\s*/, '');
    return `<div class="it syllit">${/^\d+\./.test(it.q) ? `<span class="num">${esc(it.q.match(/^\d+\./)[0])}</span>` : ''}${syllables(it)}${sb || sayBtn(it.word || label)}</div>`;
  }
  if (it.kind === 'line') return `<div class="it line">${esc(it.q)} ${sayBtn(it.q)}</div>`;
  if (it.words) {
    return `<div class="it">${esc(it.q)} ${it.words.map((w) => `<span class="say chip">${esc(w)}</span>`).join(' ')}
      → ${control(ex, it.id, 'select', it.options)}</div>`;
  }
  if (it.kind === 'sentence') {
    return `<div class="it sent"><div class="q">${esc(it.q)}</div>${control(ex, it.id, 'sentence')}</div>`;
  }
  const q = esc(it.q);
  const ctl = control(ex, it.id, it.kind, it.options);
  return `<div class="it">${q.includes('___') ? q.replace('___', ctl) : `${q} ${ctl}`}</div>`;
}

function listenGame(ex) {
  return `<div class="lp-list">${ex.pairs.map(([a, b], i) => `
    <div class="lp" data-pair="${esc(a)}|${esc(b)}">
      <span class="num">${i + 1}.</span>
      <button type="button" class="small lp-play">🔊 Nghe</button>
      <button type="button" class="ghost small lp-opt">${esc(a)}</button>
      <button type="button" class="ghost small lp-opt">${esc(b)}</button>
      <span class="lp-res"></span>
    </div>`).join('')}</div>`;
}

function exercise(ex, o) {
  const vocab = ex.kind === 'vocab';
  if (ex.pairs) {
    return `<section class="ex" data-ex="${esc(ex.id)}" id="ex-${esc(ex.id)}">
      <h4 class="ex-title">${esc(ex.title)}</h4>${ex.intro ? `<p class="muted small">${esc(ex.intro)}</p>` : ''}${listenGame(ex)}</section>`;
  }
  const body = !ex.items && !ex.cloze ? '' : ex.cloze
    ? `<div class="cloze-wrap">${ex.cloze.replace(/\[\[(\w+)(?:\|(\w+))?\]\]/g, (_, id, k) => control(ex, id, k || ex.clozeKind || 'blank'))}</div>`
    : `<div class="items${ex.cols ? ` cols cols-${ex.cols}` : ''}">${ex.items.map((it) => item(ex, it)).join('')}</div>`;
  const box = ex.box ? `<div class="wordbox">${ex.box.map((w) => `<span>${esc(w)}</span>`).join('')}</div>` : '';
  const acts = [];
  if (o.mode === 'class' && (isGraded(ex) || isSelfCheck(ex))) {
    acts.push('<button type="button" class="small" data-act="check">✓ Kiểm tra</button>',
      '<button type="button" class="small ghost" data-act="reset">↺ Làm lại</button>',
      '<span class="score"></span>');
  }
  if (o.mode === 'hw' && isSelfCheck(ex)) acts.push('<button type="button" class="small" data-act="check">✓ Kiểm tra nghĩa</button>');
  if (o.mode === 'hw' && (isGraded(ex) || isSelfCheck(ex))) acts.push('<span class="score"></span>');
  if (ex.timer) acts.push(`<button type="button" class="small ghost timer" data-sec="${ex.timer}">⏱ Bấm giờ ${fmtSec(ex.timer)}</button>`);
  if (ex.model) acts.push(sayBtn(ex.model, '🔊 Nghe mẫu').replace('say-btn', 'say-btn small ghost model'));
  if (ex.speak) {
    acts.push(`<button type="button" class="small speak" data-act="speak">${esc(ex.speak.label)}</button>`,
      '<span class="speak-status"></span>');
  }
  return `<section class="ex${vocab ? ' vocab-ex' : ''}" data-ex="${esc(ex.id)}" id="ex-${esc(ex.id)}">
    ${vocab ? `<div class="muted small">${esc(ex.title)}</div>` : `<h4 class="ex-title">${esc(ex.title)}</h4>`}
    ${ex.intro ? `<p class="ex-intro">${esc(ex.intro)}</p>` : ''}
    ${ex.photos ? photos(ex.photos, true) : ''}${ex.side ? `<div class="ex-split"><aside class="ex-side">${ex.side}</aside><div class="ex-main">${box}${body}</div></div>` : box + body}
    ${ex.reveal ? `<details class="reveal"><summary>${esc(ex.revealLabel || '👀 Xem đáp án phần khoanh')}</summary><div>${ex.reveal}</div></details>` : ''}
    ${acts.length ? `<div class="ex-actions">${acts.join('')}</div>` : ''}
  </section>`;
}

// ---------------------------------------------------------------- ⏱ bấm giờ làm bài
const fmtSec = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
function runTimer(btn) {
  if (btn._iv) { // đang chạy → dừng
    clearInterval(btn._iv); btn._iv = null;
    btn.textContent = `⏱ Bấm giờ ${fmtSec(+btn.dataset.sec)}`; btn.classList.remove('on', 'over');
    return;
  }
  const end = Date.now() + btn.dataset.sec * 1000;
  btn.classList.add('on');
  const tick = () => {
    if (!btn.isConnected) { clearInterval(btn._iv); return; }
    const left = Math.round((end - Date.now()) / 1000);
    if (left <= 0) {
      clearInterval(btn._iv); btn._iv = null;
      btn.textContent = '⏰ Hết giờ!'; btn.classList.replace('on', 'over');
      toast('⏰ Hết giờ!');
      return;
    }
    btn.textContent = `⏱ ${fmtSec(left)} · bấm để dừng`;
  };
  tick();
  btn._iv = setInterval(tick, 1000);
}

// ---------------------------------------------------------------- đọc / ghi câu trả lời
export function readAnswers(exEl) {
  const out = {};
  exEl.querySelectorAll('[data-item]').forEach((el) => {
    const id = el.dataset.item;
    if (el.dataset.k === 'syll') {
      const on = el.querySelector('.sy.on');
      if (on) out[id] = on.dataset.i;
    } else if (el.dataset.k === 'mark') {
      const s = [...el.querySelectorAll('.w.on')].map((x) => +x.dataset.i);
      const p = [...el.querySelectorAll('.gap.on')].map((x) => +x.dataset.i);
      if (s.length || p.length) out[id] = JSON.stringify({ s, p });
    } else if (el.value.trim() !== '') {
      out[id] = el.value;
    }
  });
  return out;
}

export function fillAnswers(exEl, answers = {}) {
  exEl.querySelectorAll('[data-item]').forEach((el) => {
    const v = answers?.[el.dataset.item];
    if (el.dataset.k === 'syll') {
      el.querySelectorAll('.sy').forEach((b) => b.classList.toggle('on', String(v) === b.dataset.i));
    } else if (el.dataset.k === 'mark') {
      let m = { s: [], p: [] };
      try { if (v) m = JSON.parse(v); } catch { /* bỏ qua */ }
      el.querySelectorAll('.w').forEach((w) => w.classList.toggle('on', (m.s || []).includes(+w.dataset.i)));
      el.querySelectorAll('.gap').forEach((g) => g.classList.toggle('on', (m.p || []).includes(+g.dataset.i)));
    } else {
      el.value = v ?? '';
    }
  });
}

/** Tô xanh/đỏ từng ô và hiện đáp án đúng ở ô sai */
export function applyResults(exEl, results) {
  exEl.querySelectorAll('.ans').forEach((a) => a.remove());
  exEl.querySelectorAll('[data-item]').forEach((el) => el.classList.remove('ok', 'bad'));
  const sc = exEl.querySelector('.score');
  if (!results || !Object.keys(results).length) {
    if (sc) sc.textContent = '';
    return { ok: 0, total: 0 };
  }
  let ok = 0, total = 0;
  for (const [id, r] of Object.entries(results)) {
    total++;
    if (r.ok) ok++;
    const el = exEl.querySelector(`[data-item="${CSS.escape(id)}"]`);
    if (!el) continue;
    el.classList.add(r.ok ? 'ok' : 'bad');
    let shown = r.answer;
    if (el.dataset.k === 'syll') {
      shown = [...el.querySelectorAll('.sy')].map((b) => (b.dataset.i === String(r.answer) ? b.textContent.toUpperCase() : b.textContent)).join('-');
    }
    const ans = `<span class="ans">→ ${esc(shown)}</span>`;
    if (!r.ok) {
      if (el.dataset.k === 'syll') el.parentElement.insertAdjacentHTML('beforeend', ans);
      else el.insertAdjacentHTML('afterend', ans);
    }
  }
  if (sc) sc.innerHTML = `<b class="${ok === total ? 'ok' : ''}">${ok}/${total}</b> đúng`;
  return { ok, total };
}

export function setReadOnly(root, ro) {
  root.querySelectorAll('[data-item]').forEach((el) => {
    if (el.dataset.k === 'mark' || el.dataset.k === 'syll') el.classList.toggle('ro', ro);
    else if (el.dataset.k !== 'note' && el.dataset.k !== 'free') el.disabled = ro;
  });
}

/**
 * Gắn sự kiện. handlers: onchange(exId), oncheck(exId), onreset(exId), onspeak(exId)
 */
export function bindExercises(root, h) {
  root.addEventListener('click', (e) => {
    const t = e.target;
    if (t.matches('.photos img, .wpic img, .place-grid img')) { t.classList.toggle('zoom'); return; } // bấm ảnh để phóng to
    const sayEl = t.closest('[data-say], .say');
    if (sayEl && root.contains(sayEl)) {
      const txt = sayEl.dataset.say || sayEl.textContent.toLowerCase(); // chữ IN HOA (trọng âm) đọc như chữ thường
      speak(txt, sayEl.classList.contains('model') ? 0.9 : 0.8);
      return;
    }
    const sy = t.closest('.sy');
    if (sy) {
      const box = sy.closest('.syl');
      if (box.classList.contains('ro')) return;
      const was = sy.classList.contains('on');
      box.querySelectorAll('.sy').forEach((b) => b.classList.remove('on'));
      if (!was) sy.classList.add('on');
      box.classList.remove('ok', 'bad');
      box.parentElement.querySelector('.ans')?.remove();
      h.onchange?.(sy.closest('[data-ex]').dataset.ex);
      return;
    }
    const lp = t.closest('.lp');
    if (lp && (t.closest('.lp-play') || t.closest('.lp-opt'))) {
      const res = lp.querySelector('.lp-res');
      if (t.closest('.lp-play')) {
        const pair = lp.dataset.pair.split('|');
        lp.dataset.target = pair[Math.floor(Math.random() * 2)];
        res.textContent = '';
        lp.querySelectorAll('.lp-opt').forEach((b) => b.classList.remove('ok', 'bad'));
        speak(lp.dataset.target, 0.8);
      } else {
        if (!lp.dataset.target) { toast('Bấm 🔊 Nghe trước nhé'); return; }
        const right = t.textContent === lp.dataset.target;
        t.classList.add(right ? 'ok' : 'bad');
        res.innerHTML = right ? '<span class="ok">✓ Đúng</span>' : `<span class="err">✗ Từ đọc là “${esc(lp.dataset.target)}”</span>`;
        delete lp.dataset.target;
      }
      return;
    }
    const mk = t.closest('.mk');
    if (mk && t.classList.contains('click')) {
      if (mk.classList.contains('ro')) return;
      t.classList.toggle('on');
      h.onchange?.(t.closest('[data-ex]').dataset.ex);
      return;
    }
    const tm = t.closest('.timer');
    if (tm) { runTimer(tm); return; }
    const btn = t.closest('[data-act]');
    if (btn && root.contains(btn)) {
      h['on' + btn.dataset.act]?.(btn.closest('[data-ex]').dataset.ex, btn);
    }
  });
  root.addEventListener('input', (e) => {
    const exEl = e.target.closest('[data-ex]');
    if (!exEl) return;
    if (e.target.matches('[data-item]')) h.onchange?.(exEl.dataset.ex);
  });
}
