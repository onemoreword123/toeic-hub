// Danh sách bài học. Thêm bài mới: tạo file lesson-XX.js rồi thêm 1 dòng ở đây.
export const LESSONS = [
  { id: 'lesson-01', title: 'Lesson 1', subtitle: 'Read aloud (Q1–2) · Âm cuối -s / -ed · Trọng âm', load: () => import('./lesson-01.js') },
];

const cache = {};
export async function loadLesson(id) {
  const meta = LESSONS.find((l) => l.id === id);
  if (!meta) return null;
  if (!cache[id]) cache[id] = (await meta.load()).default;
  return cache[id];
}
