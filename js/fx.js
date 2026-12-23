// Hiệu ứng nhỏ cho giao diện "dễ thương" (không đụng tới dữ liệu)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#5ccf86', '#8fd3f4', '#ff9eb5', '#ffd166', '#c9b6f2'];

// ---- chiều cao thanh trên (để ảnh dính không bị che) ----
function trackHeader() {
  const set = () => {
    const top = document.querySelector('.top');
    const stuck = top && getComputedStyle(top).position === 'sticky';
    document.documentElement.style.setProperty('--top-h', `${stuck ? top.offsetHeight : 0}px`);
  };
  set();
  new ResizeObserver(set).observe(document.body);
}

// ---- thanh tiến độ cuộn + nút lên đầu trang ----
function scrollBits() {
  const bar = Object.assign(document.createElement('div'), { id: 'fx-progress' });
  const up = Object.assign(document.createElement('button'), { id: 'fx-top', type: 'button', title: 'Lên đầu trang', textContent: '⬆' });
  up.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  document.body.append(bar, up);
  let raf = 0;
  addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = h > 0 ? `${(scrollY / h) * 100}%` : '0';
      up.classList.toggle('show', scrollY > 600);
    });
  }, { passive: true });
}

// ---- bấm từ trong khung → điền vào ô đang chọn ----
let lastBlank = null;
function wordBox() {
  document.addEventListener('focusin', (e) => {
    if (e.target.matches?.('[data-ex] input.blank')) lastBlank = e.target;
  });
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.wordbox span');
    if (!chip) return;
    const ex = chip.closest('[data-ex]');
    const blanks = [...ex.querySelectorAll('input.blank')].filter((i) => !i.disabled);
    const target = lastBlank && ex.contains(lastBlank) && !lastBlank.disabled ? lastBlank : blanks.find((i) => !i.value);
    if (!target) return;
    fly(chip, target);
    target.value = chip.textContent;
    target.dispatchEvent(new Event('input', { bubbles: true }));
    const next = blanks.slice(blanks.indexOf(target) + 1).concat(blanks).find((i) => !i.value);
    lastBlank = next || target;
    lastBlank.focus({ preventScroll: true });
  });
  // làm mờ những từ đã dùng
  document.addEventListener('input', (e) => {
    const ex = e.target.closest?.('[data-ex]');
    if (ex) markUsed(ex);
  });
}
function markUsed(ex) {
  const box = ex.querySelector('.wordbox');
  if (!box) return;
  const used = [...ex.querySelectorAll('input.blank')].map((i) => i.value.trim().toLowerCase()).filter(Boolean);
  box.querySelectorAll('span').forEach((s) => {
    const k = s.textContent.trim().toLowerCase();
    const i = used.indexOf(k);
    s.classList.toggle('used', i >= 0);
    if (i >= 0) used.splice(i, 1);
  });
}
function fly(from, to) {
  if (reduce) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const f = Object.assign(document.createElement('span'), { className: 'fx-fly', textContent: from.textContent });
  f.style.left = `${a.left}px`; f.style.top = `${a.top}px`;
  document.body.append(f);
  requestAnimationFrame(() => {
    f.style.transform = `translate(${b.left - a.left + 6}px, ${b.top - a.top}px) scale(.9)`;
    f.style.opacity = '.2';
  });
  setTimeout(() => f.remove(), 400);
}

// ---- pháo giấy khi đúng hết ----
export function confetti(el, n = 28) {
  if (reduce) return;
  const r = el.getBoundingClientRect();
  const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.className = 'fx-conf';
    const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 140;
    c.style.cssText = `left:${x0}px;top:${y0}px;background:${COLORS[i % COLORS.length]};`
      + `--x:${Math.cos(ang) * dist}px;--y:${Math.sin(ang) * dist - 40}px;--r:${Math.random() * 720 - 360}deg;`
      + `animation-delay:${Math.random() * 80}ms`;
    document.body.append(c);
    setTimeout(() => c.remove(), 1300);
  }
}

// ---- khi có kết quả chấm: ô đúng/sai hiện lần lượt, đúng hết thì bắn pháo giấy ----
function watchResults() {
  new MutationObserver((list) => {
    const seen = new Set();
    for (const m of list) {
      const sc = m.target.closest?.('.score');
      if (!sc || seen.has(sc)) continue;
      seen.add(sc);
      const ex = sc.closest('[data-ex]');
      if (!ex || !sc.textContent) continue;
      [...ex.querySelectorAll('.ok, .bad')].forEach((el, i) => {
        el.style.setProperty('--d', `${Math.min(i, 20) * 45}ms`);
        el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
      });
      if (sc.querySelector('b.ok')) setTimeout(() => confetti(sc), 250);
    }
  }).observe(document.body, { childList: true, subtree: true });
}

// ---- thẻ hiện dần khi cuộn tới ----
function reveal() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  const scan = (root) => root.querySelectorAll?.('.card:not(.fx-rv), .ex:not(.fx-rv)').forEach((el) => {
    if (el.closest('.memo-panel')) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight) return; // đang thấy rồi thì thôi
    el.classList.add('fx-rv');
    io.observe(el);
  });
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n))))
    .observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // sau khi hiện xong thì bỏ class để không ảnh hưởng ảnh phóng to (position: fixed)
  document.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'transform' && e.target.classList?.contains('fx-in')) e.target.classList.remove('fx-rv', 'fx-in');
  });
}

trackHeader();
scrollBits();
wordBox();
watchResults();
reveal();
