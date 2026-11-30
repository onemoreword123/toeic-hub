// TOEIC Speaking — dạng bài, thời gian, bảng tự kiểm tra và ngân hàng đề.
// Giáo viên có thể thêm đề vào PROMPTS.

export const TASKS = {
  read_aloud: {
    label: 'Q1–2 · Đọc to đoạn văn',
    prep: 45, speak: 45, max: 3,
    hint: 'Đánh dấu chỗ ngắt ( / ), từ cần nhấn và ngữ điệu ➚ ➘ trong 45 giây chuẩn bị, rồi đọc trong 45 giây.',
    check: [
      'Em ngắt nghỉ ở dấu phẩy, dấu chấm, dấu hai chấm',
      'Danh sách A, B, and C: lên ➚, lên ➚, xuống ➘',
      'Giọng xuống ➘ ở cuối câu kể',
      'Em nhấn các từ quan trọng (danh từ, động từ, số, tên riêng)',
      'Không ngắt giữa cụm từ hoặc giữa tên và chức danh',
    ],
  },
  describe_picture: {
    label: 'Q3–4 · Mô tả tranh',
    prep: 45, speak: 30, max: 3,
    hint: '45 giây ghi từ khóa theo 5 bước: Địa điểm → Hành động chính → Chi tiết → Phía sau → Cảm nhận. Nói trong 30 giây.',
    check: [
      'Địa điểm: This picture was taken in / at…',
      'Hành động chính: In the middle, a … is …ing',
      'Chi tiết: On the left / right… · He is wearing… · There are…',
      'Phía sau: In the background, there is / are…',
      'Cảm nhận: It looks like… · They look…',
      'Đúng is / are + V-ing, có a / an / the',
    ],
  },
  respond_questions: {
    label: 'Q5–7 · Trả lời câu hỏi',
    prep: 3, speak: 30, max: 3,
    hint: 'Mỗi câu chỉ có 3 giây chuẩn bị. Q5–6 nói 15 giây, Q7 nói 30 giây. Trả lời thẳng vào câu hỏi rồi thêm lý do hoặc ví dụ.',
    check: [
      'Em trả lời đúng điều được hỏi',
      'Câu đầy đủ (có chủ ngữ, động từ)',
      'Có thêm lý do hoặc ví dụ',
      'Không im lặng quá lâu',
    ],
  },
  respond_info: {
    label: 'Q8–10 · Trả lời dựa trên thông tin',
    prep: 45, speak: 30, max: 3,
    hint: 'Đọc bảng thông tin trong 45 giây. Q8–9 nói 15 giây, Q10 nói 30 giây. Lấy đúng giờ, ngày, địa điểm trong bảng.',
    check: [
      'Em lấy đúng thông tin trong bảng',
      'Nói rõ giờ / ngày / địa điểm / tên người',
      'Câu lịch sự, hoàn chỉnh',
    ],
  },
  opinion: {
    label: 'Q11 · Nêu quan điểm',
    prep: 45, speak: 60, max: 5,
    hint: '45 giây chuẩn bị, nói 60 giây: Quan điểm → Lý do 1 + ví dụ → Lý do 2 + ví dụ → Kết luận.',
    check: [
      'Nêu quan điểm ngay câu đầu',
      'Có 2 lý do rõ ràng',
      'Mỗi lý do có ví dụ cụ thể',
      'Có câu kết luận',
      'Nói gần đủ 60 giây',
    ],
  },
};

export const PROMPTS = {
  read_aloud: [
    'Good morning, everyone, and thank you for coming to our monthly staff meeting. Today we have three items on the agenda: the new parking rules, the summer schedule, and the results of our customer survey. Before we begin, I\'d like to welcome Anna Price from Human Resources, who will explain the new parking rules.',
    'Thank you for calling Green Valley Bank. Our offices are open from nine to five, Monday through Friday. To check your balance, press one. To report a lost card, press two. For all other questions, please stay on the line, and a customer service representative will be with you shortly.',
    'Welcome to the Riverside Art Museum. On the first floor, you will find paintings, sculptures, and photographs from local artists. Our gift shop and café are located near the main entrance. Please remember that photography is not allowed in the special exhibition on the second floor.',
    'Attention, passengers. Flight 208 to Singapore has been delayed because of bad weather. The new departure time is six thirty. Passengers with connecting flights should speak to an agent at Gate 12. We apologize for the delay and thank you for your patience.',
  ],
  describe_picture: [
    'Mô tả bức tranh giáo viên đã tải lên. Nói theo 5 bước trong 30 giây.',
  ],
  respond_questions: [
    'Imagine that a marketing company is doing research in your area. You have agreed to a telephone interview about coffee shops.\n\nQ5. How often do you go to a coffee shop, and who do you usually go with?\nQ6. What do you usually order at a coffee shop?\nQ7. Would you prefer to study in a coffee shop or at home? Why?',
    'Imagine that a friend is moving to your city. You are talking on the phone about public transportation.\n\nQ5. How do you usually get to work or school?\nQ6. How long does it take you?\nQ7. What advice would you give your friend about getting around the city?',
    'Imagine that a magazine is doing research about weekends. You have agreed to answer some questions.\n\nQ5. What did you do last weekend?\nQ6. Do you prefer to spend weekends at home or outside? Why?\nQ7. Describe a perfect weekend for you.',
  ],
  respond_info: [
    'Sunrise Hotel — Business Skills Workshop\nSaturday, June 14 · Room 2B\n\n9:00–9:30   Registration & coffee\n9:30–10:30  Writing clear emails — Ms. Karen Wu\n10:45–12:00 Running effective meetings — Mr. David Lee\n12:00–1:00  Lunch (included)\n1:00–2:30   Presentation skills — CANCELLED\n2:30–3:30   Q&A with all speakers\n\nQ8. What time does the workshop start, and where is it?\nQ9. I heard there is a session on presentation skills in the afternoon. Is that right?\nQ10. Could you tell me about the sessions in the morning?',
  ],
  opinion: [
    'Some people prefer to work in a team, while others prefer to work alone. Which do you prefer? Give reasons and examples to support your opinion.',
    'Do you agree or disagree with the following statement? "Companies should give employees one day a week to work from home." Give reasons and examples.',
    'What is the best way to learn a new language: taking a class, using an app, or talking with native speakers? Give reasons and examples.',
  ],
};

export function randomPrompt(type) {
  const list = PROMPTS[type];
  return list[Math.floor(Math.random() * list.length)];
}
