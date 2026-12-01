// Hiển thị bài học / bài tập tương tác (dùng chung cho Bài học trên lớp và Homework)
import { esc } from './lib.js';

const GRADED = new Set(['blank', 'select', 'sentence']);

export const isGraded = (ex) => !!ex.cloze || (ex.items || []).some((i) => GRADED.has(i.kind));
export const exercisesOf = (blocks) => blocks.filter((b) => b.t === 'ex');

/** Tổng số ô được chấm của một bài tập */
export function gradedCount(ex) {
  if (ex.cloze) return (ex.cloze.match(/\[\[\w+\]\]/g) || []).length;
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
      return `<textarea data-item="${esc(id)}" data-k="free" rows="2"></textarea>`;
    default:
      return `<input class="blank" data-item="${esc(id)}" data-k="blank" autocomplete="off" spellcheck="false">`;
  }
}

function markText(it) {
  const words = it.q.split(/\s+/);
  const pause = it.mode !== 'stress';
  const stress = it.mode !== 'pause';
  return `<p class="mk" data-item="${esc(it.id)}" data-k="mark" data-mode="${it.mode}">${words.map((w, i) =>
    `<span class="w${stress ? ' click' : ''}" data-i="${i}">${esc(w)}</span>${
      i < words.length - 1 ? (pause ? `<span class="gap click" data-i="${i}" title="Ngắt ở đây"></span>` : ' ') : ''}`).join('')}</p>`;
}

function item(ex, it) {
  if (it.kind === 'mark') return `<div class="it mark-it">${markText(it)}</div>`;
  if (it.kind === 'note' || it.kind === 'free') {
    return `<label class="it vocab"><span>${esc(it.q)}</span>${control(ex, it.id, it.kind)}</label>`;
  }
  if (it.kind === 'sentence') {
    return `<div class="it sent"><div class="q">${esc(it.q)}</div>${control(ex, it.id, 'sentence')}</div>`;
  }
  const q = esc(it.q);
  const ctl = control(ex, it.id, it.kind, it.options);
  return `<div class="it">${q.includes('___') ? q.replace('___', ctl) : `${q} ${ctl}`}</div>`;
}

function exercise(ex, o) {
  const vocab = ex.kind === 'vocab';
  const body = ex.cloze
    ? `<div class="cloze-wrap">${ex.cloze.replace(/\[\[(\w+)\]\]/g, (_, id) => control(ex, id, ex.clozeKind || 'blank'))}</div>`
    : `<div class="items${ex.cols ? ` cols cols-${ex.cols}` : ''}">${ex.items.map((it) => item(ex, it)).join('')}</div>`;
  const box = ex.box ? `<div class="wordbox">${ex.box.map((w) => `<span>${esc(w)}</span>`).join('')}</div>` : '';
  const acts = [];
  if (o.mode === 'class' && isGraded(ex)) {
    acts.push('<button type="button" class="small" data-act="check">✓ Kiểm tra</button>',
      '<button type="button" class="small ghost" data-act="reset">↺ Làm lại</button>',
      '<span class="score"></span>');
  }
  if (o.mode === 'hw' && isGraded(ex)) acts.push('<span class="score"></span>');
  if (ex.speak) {
    acts.push(`<button type="button" class="small speak" data-act="speak">${esc(ex.speak.label)}</button>`,
      '<span class="speak-status"></span>');
  }
  const note = o.mode === 'class' && !vocab
    ? `<details class="knote"><summary>📝 Ghi chú kiến thức</summary>
        <textarea data-note rows="3" placeholder="Kiến thức, lỗi hay sai, mẹo… (lưu vào Sổ tay để ôn lại)"></textarea>
        <span class="muted small save-state"></span></details>`
    : '';
  return `<section class="ex${vocab ? ' vocab-ex' : ''}" data-ex="${esc(ex.id)}" id="ex-${esc(ex.id)}">
    ${vocab ? `<div class="muted small">${esc(ex.title)}</div>` : `<h4 class="ex-title">${esc(ex.title)}</h4>`}
    ${ex.photos ? photos(ex.photos, true) : ''}${box}${body}
    ${acts.length ? `<div class="ex-actions">${acts.join('')}</div>` : ''}
    ${note}
  </section>`;
}

// ---------------------------------------------------------------- đọc / ghi câu trả lời
export function readAnswers(exEl) {
  const out = {};
  exEl.querySelectorAll('[data-item]').forEach((el) => {
    const id = el.dataset.item;
    if (el.dataset.k === 'mark') {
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
    if (el.dataset.k === 'mark') {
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
    if (!r.ok) el.insertAdjacentHTML('afterend', `<span class="ans">→ ${esc(r.answer)}</span>`);
  }
  if (sc) sc.innerHTML = `<b class="${ok === total ? 'ok' : ''}">${ok}/${total}</b> đúng`;
  return { ok, total };
}

export function setReadOnly(root, ro) {
  root.querySelectorAll('[data-item]').forEach((el) => {
    if (el.dataset.k === 'mark') el.classList.toggle('ro', ro);
    else if (el.dataset.k !== 'note' && el.dataset.k !== 'free') el.disabled = ro;
  });
}

/**
 * Gắn sự kiện. handlers: onchange(exId), oncheck(exId), onreset(exId), onspeak(exId), onnote(exId, text)
 */
export function bindExercises(root, h) {
  root.addEventListener('click', (e) => {
    const t = e.target;
    if (t.matches('.photos img')) { t.classList.toggle('zoom'); return; } // bấm ảnh để phóng to
    const mk = t.closest('.mk');
    if (mk && t.classList.contains('click')) {
      if (mk.classList.contains('ro')) return;
      t.classList.toggle('on');
      h.onchange?.(t.closest('[data-ex]').dataset.ex);
      return;
    }
    const btn = t.closest('[data-act]');
    if (btn && root.contains(btn)) {
      h['on' + btn.dataset.act]?.(btn.closest('[data-ex]').dataset.ex, btn);
    }
  });
  root.addEventListener('input', (e) => {
    const exEl = e.target.closest('[data-ex]');
    if (!exEl) return;
    if (e.target.matches('[data-note]')) h.onnote?.(exEl.dataset.ex, e.target.value);
    else if (e.target.matches('[data-item]')) h.onchange?.(exEl.dataset.ex);
  });
}
