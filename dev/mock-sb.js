// Supabase giả để xem thử giao diện (chỉ dùng khi phát triển)
const T = 'teacher-1', S = 'student-1';
const db = {
  profiles: [{ id: T, email: 't@x', full_name: 'Jane', role: 'teacher' }, { id: S, email: 'trang@example.com', full_name: 'Vu Trang', role: 'student', target_score: 750 }],
  homework: [
    { id: 'hw-a', student_id: S, lesson_id: 'lesson-01', title: 'Lesson 1 — Homework', exercises: null, status: 'assigned', answers: {}, due_date: null, created_at: '2026-12-02T04:22:13Z', skill: 'both', instructions: '', submission: '', feedback: '' },
    { id: 'hw-c', student_id: S, lesson_id: 'lesson-02', title: 'Lesson 2 — Homework', exercises: ['hv1','hv1b','hw2','hw3','hw4','hw5','hw6','hv7','hw7','hw8'], status: 'assigned', answers: {}, due_date: '2026-12-11', created_at: '2026-12-08T07:00:00Z', skill: 'both', instructions: '', submission: '', feedback: '' },
    { id: 'hw-b', student_id: S, lesson_id: 'lesson-01', title: 'Lesson 1 — Homework (chọn bài)', exercises: ['ex1', 'ex3', 'hw1'], status: 'assigned', answers: { ex3: { 1: '/t/' } }, due_date: '2026-12-10', created_at: '2026-12-07T09:33:49Z', skill: 'both', instructions: '', submission: '', feedback: '' },
  ],
  lesson_progress: [{ student_id: S, lesson_id: 'lesson-01', exercise_id: 'ex1', answers: { 1: 'G' }, results: { 1: { ok: true }, 2: { ok: false } }, note: '' },
    { student_id: S, lesson_id: 'lesson-01', exercise_id: 'ex2', answers: { 1: 'attention' }, results: null, note: '' }],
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
  rpc: async () => ({ data: {}, error: null }),
  channel: () => ({ on() { return this; }, subscribe(cb) { cb && cb('SUBSCRIBED'); return this; } }),
  removeChannel() {},
  auth: { getSession: async () => ({ data: { session: { user: { id: T } } } }), onAuthStateChange() {}, signOut() {} },
  functions: { invoke: async () => ({ data: {}, error: null }) },
  storage: { from: () => ({ createSignedUrl: async () => ({ data: null }) }) },
};
