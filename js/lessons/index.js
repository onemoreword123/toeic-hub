// Danh sách bài học. Thêm bài mới: tạo file lesson-XX.js rồi thêm 1 dòng ở đây.
export const LESSONS = [
  { id: 'lesson-01', title: 'Lesson 1', skill: 'speaking', subtitle: 'Read aloud (Q1–2) · Âm cuối -s / -ed · Trọng âm', load: () => import('./lesson-01.js') },
  { id: 'lesson-02', title: 'Lesson 2', skill: 'writing', subtitle: 'Write a sentence based on a picture (Q1–5) · S + is/are + V-ing + O', load: () => import('./lesson-02.js') },
  { id: 'lesson-03', title: 'Lesson 3', skill: 'speaking', subtitle: 'Read a text aloud (Q1–2) · Đọc tự nhiên: ngắt theo cụm, xuống giọng, đọc đúng số', load: () => import('./lesson-03.js') },
  { id: 'lesson-04', title: 'Lesson 4', skill: 'writing', subtitle: 'Write a sentence based on a picture (Q1–5) · Giới từ chỉ vị trí · Danh từ số nhiều · There is / There are', load: () => import('./lesson-04.js') },
  { id: 'lesson-05', title: 'Lesson 5', skill: 'speaking', subtitle: 'Describe a picture (Q3–4) · Công thức 4 bước · Luyện 8 tranh, học từ mới trên tranh', load: () => import('./lesson-05.js') },
  // hidden: true → chỉ giáo viên thấy; xoá dòng hidden khi muốn mở cho học sinh
  { id: 'lesson-06', title: 'Lesson 6', skill: 'writing', hidden: true, subtitle: 'Write a sentence based on a picture (Q1–5) · Nối 2 ý: and, but, so, because', load: () => import('./lesson-06.js') },
];

const cache = {};
export async function loadLesson(id) {
  const meta = LESSONS.find((l) => l.id === id);
  if (!meta) return null;
  if (!cache[id]) cache[id] = (await meta.load()).default;
  return cache[id];
}
