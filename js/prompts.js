// Ngân hàng đề luyện TOEIC Writing (đề tự soạn, mô phỏng dạng bài thật).
// Giáo viên có thể thêm đề vào đây.

export const TASKS = {
  sentence: {
    label: 'Q1–5 · Viết câu theo tranh',
    max: 3,
    minutes: 8, // 5 câu trong 8 phút
    hint: 'Viết MỘT câu mô tả tranh, dùng đủ 2 từ cho trước (được đổi dạng từ, thứ tự tùy ý).',
  },
  email: {
    label: 'Q6–7 · Trả lời email',
    max: 4,
    minutes: 10,
    hint: 'Đọc email, trả lời đủ TẤT CẢ yêu cầu (VD: 2 câu hỏi + 1 đề xuất). Có mở đầu, thân, kết thư.',
  },
  essay: {
    label: 'Q8 · Bài luận nêu quan điểm',
    max: 5,
    minutes: 30,
    minWords: 300,
    hint: 'Nêu rõ quan điểm, 2–3 lý do kèm ví dụ cụ thể, có mở bài và kết luận. Khuyến nghị ≥ 300 từ.',
  },
};

export const PROMPTS = {
  sentence: [
    'Tranh: một người phụ nữ đang tưới cây trên ban công.\nTừ: woman / water',
    'Tranh: hai đồng nghiệp xem tài liệu trước màn hình máy tính.\nTừ: look at / because',
    'Tranh: hành khách xếp hàng trước quầy làm thủ tục sân bay.\nTừ: line / counter',
    'Tranh: một người đàn ông chở hộp hàng bằng xe đẩy trong kho.\nTừ: push / boxes',
    'Tranh: nhân viên nhà hàng đang dọn bàn sau giờ trưa.\nTừ: clean / after',
    'Tranh: một nhóm người đang họp trong phòng có bảng trắng.\nTừ: meeting / while',
    'Tranh: người đi xe đạp dừng lại ở đèn đỏ.\nTừ: bicycle / stop',
    'Tranh: khách hàng đang chọn trái cây ở chợ.\nTừ: choose / so that',
  ],
  email: [
    'FROM: Linda Park, Office Manager\nSUBJECT: Moving to the new office\n\nNext month our team will move to the new building on Hill Street. Please reply with TWO questions you have about the move and ONE suggestion to make it easier.',
    'FROM: Greenway Fitness Center\nSUBJECT: Your membership\n\nThank you for joining Greenway! We would love to hear from you. Write back to describe TWO things you like about the center and ONE thing we could improve.',
    'FROM: Daniel Cho, Event Coordinator\nSUBJECT: Company picnic\n\nWe are planning the annual company picnic. Please reply with ONE idea for an activity and TWO pieces of information you need before you can sign up.',
    'FROM: Brightline Books\nSUBJECT: Order #4821 delayed\n\nWe are sorry that your order is delayed. Please respond to tell us ONE problem this delay causes you and make TWO requests.',
    'FROM: Maria Lopez, HR\nSUBJECT: New training program\n\nWe are starting a computer skills training program. Reply to explain TWO skills you want to learn and ONE time that works best for you.',
  ],
  essay: [
    'Some people prefer to work for a large company, while others prefer a small company. Which do you prefer? Give reasons and examples to support your opinion.',
    'Do you agree or disagree with the following statement? "Employees should be allowed to work from home at least two days a week." Use specific reasons and examples.',
    'What is the most important quality of a good manager? Use specific reasons and examples to support your answer.',
    'Some people think it is better to save money for the future; others think it is better to spend it and enjoy life now. Which view do you agree with, and why?',
    'Do you agree or disagree: "Technology has made people less social." Give reasons and examples.',
    'If your company had extra money to spend, should it improve the office building or give employees a bonus? Explain your choice.',
  ],
};

export function randomPrompt(type) {
  const list = PROMPTS[type];
  return list[Math.floor(Math.random() * list.length)];
}
