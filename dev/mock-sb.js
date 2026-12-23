// Supabase giả để xem thử giao diện (chỉ dùng khi phát triển)
const T = 'teacher-1', S = 'student-1';
const db = {
  profiles: [{ id: T, email: 't@x', full_name: 'Jane', role: 'teacher' }, { id: S, email: 'trang@example.com', full_name: 'Vũ Trang', role: 'student', target_score: 750 }],
  homework: [
    { id: 'hw-4', student_id: S, lesson_id: 'lesson-04', title: 'Lesson 4 — Homework', exercises: null, status: 'assigned', answers: {}, due_date: '2026-12-26', created_at: '2026-12-22T07:00:00Z', skill: 'both', instructions: '', submission: '', feedback: '' },
    { id: 'hw-3', student_id: S, lesson_id: 'lesson-03', title: 'Lesson 3 — Homework', exercises: null, status: 'graded', score: 32, max_score: 34, answers: {}, due_date: '2026-12-20', created_at: '2026-12-16T07:00:00Z', graded_at: '2026-12-20T07:00:00Z', skill: 'both', instructions: '', submission: '', feedback: 'Giỏi lắm!' },
  ],
  lesson_progress: [{ student_id: S, lesson_id: 'lesson-04', exercise_id: 'vp', answers: {}, results: null, note: '', updated_at: '2026-12-22T08:00:00Z' }, { student_id: S, lesson_id: 'lesson-01', exercise_id: 'ex1', updated_at: '2026-12-21T08:00:00Z', answers: { 1: 'G' }, results: { 1: { ok: true }, 2: { ok: false } }, note: '' },
    { student_id: S, lesson_id: 'lesson-01', exercise_id: 'ex2', updated_at: '2026-12-19T08:00:00Z', answers: { 1: 'attention' }, results: null, note: '' }],
  speakings: [], writings: [], lessons: [], lesson_memos: [],
};
window.__db = db;
function builder(table) {
  let rows = () => db[table] || [];
  const filters = [];
  let op = 'select', payload = null, single = false, maybe = false, ord = null, lim = null;
  const api = {
    select() { return api; }, order(c, o = {}) { ord = [c, o.ascending !== false]; return api; }, limit(n) { lim = n; return api; },
    eq(c, v) { filters.push((r) => r[c] === v); return api; }, neq(c, v) { filters.push((r) => r[c] !== v); return api; },
    in(c, v) { filters.push((r) => v.includes(r[c])); return api; }, gte() { return api; },
    not(c, o, v) { filters.push((r) => r[c] != null); return api; },
    single() { single = true; return api; }, maybeSingle() { maybe = true; return api; },
    insert(p) { op = 'insert'; payload = p; return api; }, update(p) { op = 'update'; payload = p; return api; },
    upsert(p) { op = 'upsert'; payload = p; return api; }, delete() { op = 'delete'; return api; },
    then(res, rej) {
      let data;
      const match = () => rows().filter((r) => filters.every((f) => f(r)));
      if (op === 'insert') { const arr = [].concat(payload).map((r) => ({ id: 'new-' + Math.random().toString(36).slice(2, 6), created_at: new Date().toISOString(), status: 'assigned', answers: {}, ...r })); db[table].push(...arr); data = arr; }
      else if (op === 'update') { match().forEach((r) => Object.assign(r, payload)); data = match(); }
      else if (op === 'delete') { const m = match(); db[table] = rows().filter((r) => !m.includes(r)); data = m; }
      else if (op === 'upsert') { data = [payload]; }
      else { data = match(); if (ord) data = [...data].sort((a, b) => ((a[ord[0]] || '') > (b[ord[0]] || '') ? 1 : -1) * (ord[1] ? 1 : -1)); if (lim) data = data.slice(0, lim); }
      if (single || maybe) data = data[0] || null;
      return Promise.resolve({ data, error: null, count: Array.isArray(data) ? data.length : 0 }).then(res, rej);
    },
  };
  return api;
}
export const sb = {
  from: builder,
  // Bản demo: ô có chữ = đúng, ô để trống = sai (không có đáp án thật ở đây)
  rpc: async (fn, a) => {
    if (fn !== 'check_exercise') return { data: {}, error: null };
    const data = {};
    document.querySelectorAll(`[data-ex="${a.p_exercise}"] [data-item]`).forEach((el) => {
      const v = a.p_answers[el.dataset.item];
      data[el.dataset.item] = v ? { ok: true } : { ok: false, answer: '(đáp án)' };
    });
    return { data, error: null };
  },
  channel: () => ({ on() { return this; }, subscribe(cb) { cb && cb('SUBSCRIBED'); return this; } }),
  removeChannel() {},
  auth: { getSession: async () => ({ data: { session: { user: { id: T } } } }), onAuthStateChange() {}, signOut() {} },
  functions: { invoke: async () => ({ data: {}, error: null }) },
  storage: { from: () => ({ createSignedUrl: async () => ({ data: null }) }) },
};
