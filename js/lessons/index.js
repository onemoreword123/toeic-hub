// Danh sách bài học. Thêm bài mới: tạo file class-XX.js rồi thêm 1 dòng ở đây.
export const LESSONS = [
  { id: 'class-01', title: 'Class 1', subtitle: 'Office & meetings · Tả tranh · Đọc to (Q1–4)', load: () => import('./class-01.js') },
];

const cache = {};
export async function loadLesson(id) {
  const meta = LESSONS.find((l) => l.id === id);
  if (!meta) return null;
  if (!cache[id]) cache[id] = (await meta.load()).default;
  return cache[id];
}
