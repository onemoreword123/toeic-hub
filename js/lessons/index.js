// Danh sách bài học. Thêm bài mới: tạo file lesson-XX.js rồi thêm 1 dòng ở đây.
export const LESSONS = [
  { id: 'lesson-01', title: 'Lesson 1', skill: 'speaking', subtitle: 'Read aloud (Q1–2) · Âm cuối -s / -ed · Trọng âm', load: () => import('./lesson-01.js') },
  { id: 'lesson-02', title: 'Lesson 2', skill: 'writing', subtitle: 'Write a sentence based on a picture (Q1–5) · S + is/are + V-ing + O', load: () => import('./lesson-02.js') },
  { id: 'lesson-03', title: 'Lesson 3', skill: 'speaking', subtitle: 'Read a text aloud (Q1–2) · Đọc tự nhiên: ngắt theo cụm, xuống giọng, đọc đúng số', load: () => import('./lesson-03.js') },
  { id: 'lesson-04', title: 'Lesson 4', skill: 'writing', subtitle: 'Write a sentence based on a picture (Q1–5) · Giới từ chỉ vị trí · Danh từ số nhiều · There is / There are', load: () => import('./lesson-04.js') },
  { id: 'lesson-05', title: 'Lesson 5', skill: 'speaking', subtitle: 'Describe a picture (Q3–4) · Công thức 4 bước có vị trí · Học từ mới trên tranh', load: () => import('./lesson-05.js') },
  { id: 'lesson-06', title: 'Lesson 6', skill: 'writing', hidden: true, subtitle: 'Write a sentence based on a picture (Q1–5) · Từ nối, is/are + V3, has/looks/sells/says · Tự kiểm lỗi', load: () => import('./lesson-06.js') },
  { id: 'lesson-07', title: 'Lesson 7', skill: 'speaking', hidden: true, subtitle: 'Respond to questions (Q5–7) · Câu hỏi Wh-, Yes / No và kỹ thuật lặp lại câu hỏi', load: () => import('./lesson-07.js') },
  { id: 'lesson-09', title: 'Lesson 9', skill: 'speaking', hidden: true, subtitle: 'Respond to questions (Q7 · 30 giây) · Ý + Lý do + Ví dụ', load: () => import('./lesson-09.js') },
  // hidden: true → mặc định ẩn với học sinh; giáo viên bấm 🔓 Mở bài trên site để mở
];

// ---- Mở / ẩn bài với học sinh (giáo viên bấm trên site, lưu ở bảng lesson_visibility)
let vis = null;
export async function loadVisibility(force = false) {
  if (!vis || force) {
    const { sb } = await import('../lib.js');
    const { data } = await sb.from('lesson_visibility').select('lesson_id,visible');
    vis = Object.fromEntries((data || []).map((r) => [r.lesson_id, r.visible]));
  }
  return vis;
}
// Bài mở cho học sinh? Chưa bấm gì thì theo mặc định trong danh sách (hidden: true = ẩn)
export const isOpen = (meta) => (vis && meta && meta.id in vis ? vis[meta.id] : !meta?.hidden);
export async function setVisible(id, visible) {
  const { sb } = await import('../lib.js');
  const { error } = await sb.from('lesson_visibility').upsert({ lesson_id: id, visible, updated_at: new Date().toISOString() });
  if (error) throw error;
  (vis ||= {})[id] = visible;
}

const cache = {};
export async function loadLesson(id) {
  const meta = LESSONS.find((l) => l.id === id);
  if (!meta) return null;
  if (!cache[id]) cache[id] = (await meta.load()).default;
  return cache[id];
}
