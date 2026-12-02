// Khung ghi chú kiến thức nổi (kéo thả được) trên trang bài học.
// Mỗi lần bấm Lưu → thành 1 memo riêng. Memo hiện trong khung và trong Sổ tay.
import { sb, q, esc, toast, store, fmtDate } from './lib.js';

export const COLORS = [
  ['#17231b', 'Đen'], ['#dc2626', 'Đỏ'], ['#2563eb', 'Xanh dương'], ['#15803d', 'Xanh lá'],
];
const OK_COLORS = new Set(COLORS.map(([c]) => c));
const TAGS = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', S: 's', STRIKE: 's', DEL: 's', U: 'u',
  UL: 'ul', OL: 'ol', LI: 'li', BR: 'br', DIV: 'div', P: 'div', SPAN: 'span', FONT: 'span' };

function toHex(c) {
  if (!c) return null;
  c = c.trim().toLowerCase();
  const m = c.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (m) return '#' + m.slice(1).map((n) => (+n).toString(16).padStart(2, '0')).join('');
  return c;
}

/** Chỉ giữ định dạng cho phép (đậm, nghiêng, gạch, màu, danh sách) — chống chèn mã độc */
export function cleanHtml(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const walk = (node) => {
    let out = '';
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) { out += esc(n.textContent); return; }
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT)$/.test(n.tagName)) return;
      const tag = TAGS[n.tagName];
      const inner = walk(n);
      if (!tag) { out += inner; return; }
      if (tag === 'br') { out += '<br>'; return; }
      // màu chữ (span style hoặc font color)
      const color = toHex(n.style?.color || n.getAttribute('color'));
      let open = `<${tag}>`, close = `</${tag}>`;
      if (tag === 'span') {
        if (color && OK_COLORS.has(color)) { open = `<span style="color:${color}">`; close = '</span>'; }
        else { open = ''; close = ''; }
      }
      // định dạng bằng style (một số trình duyệt dùng style thay vì thẻ)
      const st = n.style || {};
      if (st.fontWeight === 'bold' || +st.fontWeight >= 600) { open += '<b>'; close = '</b>' + close; }
      if (st.fontStyle === 'italic') { open += '<i>'; close = '</i>' + close; }
      if ((st.textDecoration || st.textDecorationLine || '').includes('line-through')) { open += '<s>'; close = '</s>' + close; }
      out += open + inner + close;
    });
    return out;
  };
  return walk(tpl.content).trim();
}

const isEmpty = (html) => !html.replace(/<br>|<\/?div>|<\/?[a-z]+[^>]*>|&nbsp;|\s/g, '');

/**
 * Gắn khung memo vào trang. Trả về hàm dọn dẹp khi rời trang.
 */
export function mountMemo({ lessonId, studentId }) {
  const posKey = 'memoPos', sizeKey = 'memoSize', minKey = 'memoMin', draftKey = `memoDraft:${studentId}:${lessonId}`;
  const readJSON = (k, d) => { try { return JSON.parse(store.get(k) || 'null') || d; } catch { return d; } };
  let pos = readJSON(posKey, { x: null, y: null });
  let size = readJSON(sizeKey, { w: null, h: null });

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="memo-panel" role="dialog" aria-label="Ghi chú kiến thức">
      <div class="memo-head" title="Kéo để di chuyển · nhấp đúp để về kích thước mặc định">
        <span class="grip">⠿</span><b>📝 Ghi chú kiến thức</b>
        <button type="button" class="memo-min" title="Thu nhỏ">–</button>
      </div>
      <div class="memo-tools">
        <button type="button" data-cmd="bold" title="In đậm"><b>B</b></button>
        <button type="button" data-cmd="italic" title="In nghiêng"><i>I</i></button>
        <button type="button" data-cmd="strikeThrough" title="Gạch ngang"><s>S</s></button>
        <span class="sep"></span>
        ${COLORS.map(([c, n]) => `<button type="button" class="dot" data-color="${c}" title="${n}" style="background:${c}"></button>`).join('')}
        <span class="sep"></span>
        <button type="button" data-cmd="insertUnorderedList" title="Gạch đầu dòng">•≡</button>
        <button type="button" data-cmd="insertOrderedList" title="Đánh số">1.≡</button>
        <button type="button" data-cmd="removeFormat" title="Xóa định dạng">⌫</button>
      </div>
      <div class="memo-editor" contenteditable="true" spellcheck="false" data-ph="Ghi kiến thức, lỗi hay sai, mẹo…"></div>
      <div class="memo-actions">
        <span class="muted small memo-state"></span>
        <button type="button" class="small memo-save">💾 Lưu memo</button>
      </div>
      <details class="memo-list" open><summary>Memo đã lưu (<span class="memo-count">0</span>)</summary>
        <div class="memo-items"></div>
        <a class="small" href="#/lessons/notes">📒 Xem tất cả trong Sổ tay</a>
      </details>
      <span class="memo-rz e" data-dir="e" title="Kéo để đổi độ rộng"></span>
      <span class="memo-rz s" data-dir="s" title="Kéo để đổi chiều cao"></span>
      <span class="memo-rz se" data-dir="se" title="Kéo để đổi kích thước"></span>
      <span class="memo-rz w" data-dir="w" title="Kéo để đổi độ rộng"></span>
      <span class="memo-rz sw" data-dir="sw" title="Kéo để đổi kích thước"></span>
    </div>
    <button type="button" class="memo-fab" title="Mở ghi chú">📝</button>`;
  document.body.appendChild(wrap);

  const panel = wrap.querySelector('.memo-panel');
  const fab = wrap.querySelector('.memo-fab');
  const ed = wrap.querySelector('.memo-editor');
  const items = wrap.querySelector('.memo-items');
  const state = wrap.querySelector('.memo-state');
  try { document.execCommand('styleWithCSS', false, true); } catch { /* bỏ qua */ }

  // ---- kích thước + vị trí + thu nhỏ
  const MIN_W = 260, MIN_H = 200;
  const applySize = () => {
    const maxW = window.innerWidth - 16, maxH = window.innerHeight - 16;
    if (size.w) panel.style.width = Math.min(Math.max(MIN_W, size.w), maxW) + 'px';
    if (size.h) { panel.style.height = Math.min(Math.max(MIN_H, size.h), maxH) + 'px'; panel.classList.add('sized'); }
  };
  applySize();
  const place = () => {
    const w = panel.offsetWidth, h = panel.offsetHeight;
    const maxX = window.innerWidth - w - 8, maxY = window.innerHeight - Math.min(h, 120) - 8;
    const x = pos.x == null ? window.innerWidth - w - 16 : Math.min(Math.max(8, pos.x), Math.max(8, maxX));
    const y = pos.y == null ? Math.max(70, window.innerHeight - h - 16) : Math.min(Math.max(8, pos.y), Math.max(8, maxY));
    panel.style.left = x + 'px';
    panel.style.top = y + 'px';
  };
  const setMin = (m) => {
    panel.hidden = m;
    fab.hidden = !m;
    store.set(minKey, m ? '1' : '');
    if (!m) requestAnimationFrame(place);
  };
  setMin(store.get(minKey) === '1');
  wrap.querySelector('.memo-min').onclick = () => setMin(true);
  fab.onclick = () => { setMin(false); ed.focus(); };

  // ---- kéo thả + đổi kích thước (chuột và cảm ứng; cập nhật tối đa 1 lần mỗi khung hình)
  const track = (el, e, onMove, onEnd) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    panel.classList.add('dragging');
    let frame = 0, last = e;
    const move = (ev) => {
      last = ev;
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; onMove(last); });
    };
    const up = () => {
      cancelAnimationFrame(frame);
      onMove(last);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      panel.classList.remove('dragging');
      onEnd();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  };
  const head = wrap.querySelector('.memo-head');
  head.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    const r = panel.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;
    track(head, e, (ev) => { pos = { x: ev.clientX - dx, y: ev.clientY - dy }; place(); },
      () => store.set(posKey, JSON.stringify(pos)));
  });
  wrap.querySelectorAll('.memo-rz').forEach((h) => h.addEventListener('pointerdown', (e) => {
    const r = panel.getBoundingClientRect();
    const dir = h.dataset.dir;
    track(h, e, (ev) => {
      if (dir.includes('e')) size.w = Math.round(ev.clientX - r.left);
      if (dir.includes('w')) {
        size.w = Math.max(MIN_W, Math.round(r.right - ev.clientX));
        pos = { x: r.right - size.w, y: r.top };
        panel.style.left = pos.x + 'px';
      }
      if (dir.includes('s')) size.h = Math.round(ev.clientY - r.top);
      if (!size.w) size.w = Math.round(r.width);
      applySize();
    }, () => {
      store.set(posKey, JSON.stringify(pos));
      size = { w: panel.offsetWidth, h: panel.classList.contains('sized') ? panel.offsetHeight : null };
      store.set(sizeKey, JSON.stringify(size));
      place();
    });
  }));
  // nhấp đúp vào thanh tiêu đề = về kích thước mặc định
  head.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    size = { w: null, h: null };
    store.set(sizeKey, '');
    panel.style.width = panel.style.height = '';
    panel.classList.remove('sized');
    place();
  });
  let rzTimer = 0;
  const onResize = () => {
    clearTimeout(rzTimer);
    rzTimer = setTimeout(() => { if (!panel.hidden) { applySize(); place(); } }, 150);
  };
  window.addEventListener('resize', onResize);

  // ---- thanh định dạng
  wrap.querySelector('.memo-tools').addEventListener('mousedown', (e) => e.preventDefault()); // giữ vùng chọn
  wrap.querySelector('.memo-tools').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    ed.focus();
    if (b.dataset.color) document.execCommand('foreColor', false, b.dataset.color);
    else document.execCommand(b.dataset.cmd, false, null);
    saveDraft();
  });

  // ---- bản nháp (không mất chữ khi chuyển trang)
  ed.innerHTML = cleanHtml(store.get(draftKey) || '');
  const saveDraft = () => store.set(draftKey, ed.innerHTML);
  ed.addEventListener('input', () => { saveDraft(); state.textContent = ''; });
  ed.addEventListener('paste', (e) => { // dán chữ thuần, bỏ định dạng lạ
    e.preventDefault();
    document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain'));
  });

  // ---- danh sách memo
  let memos = [];
  const render = () => {
    wrap.querySelector('.memo-count').textContent = memos.length;
    items.innerHTML = memos.length ? memos.map((m) => `
      <div class="memo-item" data-id="${m.id}">
        <div class="memo-meta"><span>${authorTag(m, studentId)} · ${fmtDate(m.created_at)} ${new Date(m.created_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
          <button type="button" class="memo-del" title="Xóa memo">🗑</button></div>
        <div class="memo-body">${cleanHtml(m.html)}</div>
      </div>`).join('') : '<p class="muted small">Chưa có memo nào.</p>';
  };
  const load = async () => {
    memos = await q(sb.from('lesson_memos').select('*').eq('student_id', studentId).eq('lesson_id', lessonId)
      .order('created_at', { ascending: false }));
    render();
  };
  load().catch(() => {});

  items.addEventListener('click', async (e) => {
    const del = e.target.closest('.memo-del');
    if (!del) return;
    const id = del.closest('.memo-item').dataset.id;
    if (!confirm('Xóa memo này?')) return;
    await q(sb.from('lesson_memos').delete().eq('id', id));
    memos = memos.filter((m) => m.id !== id);
    render();
  });

  wrap.querySelector('.memo-save').onclick = async (e) => {
    const html = cleanHtml(ed.innerHTML);
    if (isEmpty(html)) return toast('Ô ghi chú đang trống', 'err');
    e.target.disabled = true;
    try {
      const [row] = await q(sb.from('lesson_memos').insert({ student_id: studentId, lesson_id: lessonId, html }).select());
      if (!memos.some((m) => m.id === row.id)) memos.unshift(row);
      render();
      ed.innerHTML = '';
      saveDraft();
      state.textContent = 'Đã lưu ✓ — viết tiếp memo mới';
    } finally {
      e.target.disabled = false;
    }
  };

  // ---- đồng bộ trực tiếp (giáo viên và học sinh thấy memo của nhau)
  const ch = sb.channel(`memo-${studentId}-${lessonId}-${Math.random().toString(36).slice(2, 7)}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'lesson_memos', filter: `student_id=eq.${studentId}` },
      (p) => {
        if (p.eventType === 'INSERT' && p.new.lesson_id === lessonId && !memos.some((m) => m.id === p.new.id)) {
          memos.unshift(p.new); render();
        } else if (p.eventType === 'DELETE') {
          memos = memos.filter((m) => m.id !== p.old.id); render();
        }
      })
    .subscribe();

  requestAnimationFrame(place);
  return () => {
    clearTimeout(rzTimer);
    window.removeEventListener('resize', onResize);
    sb.removeChannel(ch);
    wrap.remove();
  };
}

/** Ai viết memo: học sinh hay giáo viên */
export const authorTag = (m, studentId) =>
  (!m.created_by || m.created_by === studentId ? '<span class="who-tag st">🧑‍🎓 Học sinh</span>' : '<span class="who-tag gv">👩‍🏫 Giáo viên</span>');

/** Hiển thị 1 memo (cho Sổ tay) */
export const memoHtml = (m) => cleanHtml(m.html);
