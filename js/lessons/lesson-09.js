// Lesson 9 — Speaking Q7 (30 giây) · Ý + Lý do + Ví dụ
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
// Câu hỏi các bộ đề: học sinh bấm 🔊 để nghe, không hiện chữ (có nút hiện câu hỏi nếu không nghe được).
import { S, c, vocab, numbered, sampleTable, EXAMS, examEx, kit } from './_speak-kit.js';

const P = (x) => `img/lesson-09/photo-${x}.jpg`;
const say = (t) => S(t.replace(/\*\*(.+?)\*\*/g, '<b class="pat">$1</b>'), t.replace(/\*\*/g, ''));
const V0 = [['advantage', '/ədˈvɑːntɪdʒ/'], ['disadvantage', '/ˌdɪsədˈvɑːntɪdʒ/'], ['prefer', '/prɪˈfɜː/'],
  ['recommend', '/ˌrekəˈmend/'], ['for example', '/fər ɪɡˈzɑːmpl/'], ['in my case', '/ɪn ˈmaɪ keɪs/']];

// Bộ đề: [tên, từ mới, tình huống, [Q5, Q6, Q7], gợi ý mở đầu (nếu có), câu trả lời mẫu]
const SETS = {
  1: ['Shopping for clothes', [['clothing store', '/ˈkləʊðɪŋ stɔː/'], ['try on', '/ˌtraɪ ˈɒn/'], ['size', '/saɪz/'], ['on sale', '/ɒn ˈseɪl/'], ['blazer', '/ˈbleɪzə/']],
    'Imagine that a clothing company is doing research in your country. You have agreed to participate in a telephone interview about shopping for clothes.',
    ['How often do you buy new clothes, and where do you usually buy them?', 'Do you usually try on clothes before you buy them?', 'Do you prefer to buy clothes in a store or online? Why?'],
    [null, null, 'Trả lời: ______ · Lý do: because ______ · Ví dụ: For example, ______ · Kết: That’s why ______'],
    ['I buy new clothes about once a month, and I usually buy them at a shopping mall near my house.',
      'Yes, I do. I always try on clothes because the size is different in every store.',
      'I prefer to buy clothes in a store because I can try them on and choose the right size. Also, I can see the color clearly. For example, last month I bought a shirt online, but it was too small, so I had to send it back. That’s why I usually buy clothes in a store.']],
  2: ['Restaurants', [['waitress', '/ˈweɪtrəs/'], ['dish', '/dɪʃ/'], ['booth', '/buːð/'], ['menu', '/ˈmenjuː/'], ['tip', '/tɪp/']],
    'Imagine that a restaurant magazine is doing research in your country. You have agreed to participate in a telephone interview about eating at restaurants.',
    ['When was the last time you ate at a restaurant, and who did you eat with?', 'Is there a good restaurant near your home?', 'What are some advantages of eating at a restaurant?'],
    null,
    ['The last time I ate at a restaurant was last Saturday, and I ate with my family.',
      'Yes, there is. There is a good Vietnamese restaurant about five minutes from my home.',
      'There are some advantages of eating at a restaurant. First, I don’t need to cook or wash the dishes, so I can relax. Also, I can try new dishes. For example, last month I tried Thai food at a restaurant for the first time, and I loved it. So I eat out with my family once a week.']],
  3: ['A friend visits your city', [['tourist', '/ˈtʊərɪst/'], ['backpack', '/ˈbækpæk/'], ['sightseeing', '/ˈsaɪtsiːɪŋ/'], ['local food', '/ˌləʊkl ˈfuːd/'], ['famous', '/ˈfeɪməs/']],
    'Imagine that a friend from another country is visiting your city for a few days. You are talking on the phone about places to visit.',
    ['What is the best time of year to visit your city?', 'Where can I try some local food?', 'What place would you recommend I visit first? Why?'],
    null,
    ['The best time to visit my city is in spring, from March to April, because the weather is cool and sunny.',
      'You can try some local food at Dong Xuan Market. There are many small food stalls there.',
      'I recommend that you visit the Old Quarter first because it is the most famous place in my city. You can walk around, see old houses, and try street food. For example, when my cousin visited me last year, we went there on the first day, and he really enjoyed it. That’s why you should go there first.']],
  4: ['Exercise', [['jogging', '/ˈdʒɒɡɪŋ/'], ['sportswear', '/ˈspɔːtsweə/'], ['stay fit', '/ˌsteɪ ˈfɪt/'], ['badminton', '/ˈbædmɪntən/'], ['give up', '/ˌɡɪv ˈʌp/']],
    'Imagine that a sports company is doing research in your country. You have agreed to participate in a telephone interview about exercise.',
    ['How often do you exercise, and what kind of exercise do you do?', 'Have you ever played a team sport?', 'Do you prefer to exercise alone or with other people? Why?'],
    null,
    ['I exercise three times a week, and I usually go jogging in the park near my house.',
      'Yes, I have. I played soccer in a team when I was in high school.',
      'I prefer to exercise with other people because it is more fun and I don’t give up easily. For example, every Sunday morning I play badminton with two friends, and we play for two hours. If I exercise alone, I often stop after twenty minutes. That’s why I like exercising with friends.']],
  5: ['Your neighborhood', [['neighborhood', '/ˈneɪbəhʊd/'], ['neighbor', '/ˈneɪbə/'], ['quiet', '/ˈkwaɪət/'], ['front yard', '/ˌfrʌnt ˈjɑːd/'], ['move', '/muːv/']],
    'Imagine that a real estate company is doing research in your country. You have agreed to participate in a telephone interview about where people live.',
    ['How long have you lived in your neighborhood?', 'Do you know your neighbors well?', 'What are some advantages of living in a quiet neighborhood?'],
    null,
    ['I have lived in my neighborhood for about five years. I moved there with my family in 2021.',
      'Yes, I do. I know most of my neighbors, and we often say hello in the morning.',
      'There are some advantages of living in a quiet neighborhood. First, I can sleep well at night. Also, it is safe for children to play outside. For example, my son rides his bike on our street every afternoon. That’s why I like my quiet neighborhood.']],
  6: ['Travel', [['pack', '/pæk/'], ['suitcase', '/ˈsuːtkeɪs/'], ['sun hat', '/ˈsʌn hæt/'], ['trip', '/trɪp/'], ['plan', '/plæn/']],
    'Imagine that a travel agency is doing research in your country. You have agreed to participate in a telephone interview about vacations.',
    ['When was the last time you went on a trip, and where did you go?', 'Do you usually pack your suitcase the night before a trip?', 'Do you prefer to travel with your family or with your friends? Why?'],
    null,
    ['The last time I went on a trip was in July, and I went to Da Lat with my family.',
      'No, I don’t. I usually pack my suitcase two or three days before the trip.',
      'I prefer to travel with my family because we can relax together and I don’t need to plan everything. For example, last summer my family went to Nha Trang, and my parents booked the hotel and the tours. We had a great time. That’s why I like traveling with my family.']],
  7: ['Health', [['salad', '/ˈsæləd/'], ['chopsticks', '/ˈtʃɒpstɪks/'], ['balanced diet', '/ˌbælənst ˈdaɪət/'], ['vitamin', '/ˈvɪtəmɪn/'], ['skip a meal', '/ˌskɪp ə ˈmiːl/']],
    'Imagine that a health magazine is doing research in your country. You have agreed to participate in a telephone interview about healthy habits.',
    ['How many hours do you sleep every night?', 'Have you ever skipped breakfast?', 'What is the best way to stay healthy? Why?'],
    null,
    ['I sleep about seven hours every night. I usually go to bed at eleven.',
      'Yes, I have. I sometimes skip breakfast when I am late for work.',
      'I think the best way to stay healthy is to eat a balanced diet because good food gives us energy and vitamins. For example, I eat a salad and some fruit every day, and I don’t drink soda. Now I feel better and I rarely get sick. That’s why I think eating well is the best way.']],
  8: ['Working with others', [['colleague', '/ˈkɒliːɡ/'], ['teamwork', '/ˈtiːmwɜːk/'], ['project', '/ˈprɒdʒekt/'], ['share ideas', '/ˌʃeər aɪˈdɪəz/'], ['deadline', '/ˈdedlaɪn/']],
    'Imagine that a business magazine is doing research in your country. You have agreed to participate in a telephone interview about working with other people.',
    ['How many people do you work or study with?', 'Do you usually have lunch with your colleagues or classmates?', 'Do you prefer to work alone or in a team? Why?'],
    null,
    ['I work with about ten people in my office, and we are in the same team.',
      'Yes, I do. I usually have lunch with my colleagues at a small restaurant near our office.',
      'I prefer to work in a team because we can share ideas and help each other. Also, the work is faster. For example, last month my team finished a big project before the deadline because everyone did a small part. That’s why I like teamwork.']],
};
const { classSet, set } = kit({ lesson: 'Lesson 9', P, SETS });

export default {
  id: 'lesson-09',
  title: 'Lesson 9',
  skill: 'speaking',
  blocks: [
    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Q7 khác Q5–6 ở đâu?' },
    { t: 'html', html: `<p>Q5–6 chỉ cần 1 câu + 1 chi tiết (15 giây). <b>Q7 có 30 giây</b> và thường hỏi ý kiến, lựa chọn, lý do. Nói 1 câu rồi dừng thì không đủ điểm; cần <b>câu trả lời + lý do + ví dụ</b>. Đây là 5 dạng Q7 hay gặp:</p>
      <table class="lt"><tr><th>Dạng</th><th>Câu hỏi thường gặp</th><th>Câu đầu tiên</th></tr>
      ${[['A. Chọn 1 trong 2', 'Do you prefer A or B? Why? · Which is better, A or B?', 'I prefer A.'],
        ['B. Ưu / nhược điểm', 'What are some advantages / disadvantages of…?', 'There are some advantages of…'],
        ['C. Yêu thích + vì sao', 'What’s your favorite…? Why?', 'My favorite… is…'],
        ['D. Có nghĩ là… không?', 'Do you think…? Why or why not? · Would you…?', 'Yes, I think… / No, I don’t think so.'],
        ['E. Gợi ý (nói với bạn)', 'What would you recommend…? · Where should I…?', 'I recommend… / You should…']]
        .map(([a, b, d]) => `<tr><td><b>${a}</b></td><td>${S(b, b.replace(/…/g, ''))}</td><td>${c(S(d, d.replace(/…/g, '')))}</td></tr>`).join('')}</table>
      <table class="lt"><tr><th>${S('Do you prefer to exercise alone or with friends? Why?')}</th><th>Điểm</th></tr>
        <tr><td>${S('I prefer to exercise with friends because it is fun.')}</td><td>⚠️ Thấp: chỉ 1 câu, hết ở giây thứ 5</td></tr>
        <tr><td>${S('I prefer to exercise with friends because it is more fun and I don’t give up easily. For example, every Sunday I play badminton with two friends, and we play for two hours. That’s why I like exercising with friends.')}</td><td>✅ Cao: trả lời + lý do + ví dụ + câu kết, đủ 30 giây</td></tr></table>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Khung 30 giây: 4 phần' },
    { t: 'html', html: `<table class="lt frame4"><tr><th>Phần</th><th>Mẫu câu</th><th>Khoảng</th></tr>
        <tr class="p1"><td><b>1. Trả lời</b></td><td>Lặp lại câu hỏi: ${c('I prefer… / My favorite… is… / Yes, I think…')}</td><td>5 giây</td></tr>
        <tr class="p2"><td><b>2. Lý do</b></td><td>${c('because + S + V.')} (thêm lý do 2: ${c('Also, …')})</td><td>10 giây</td></tr>
        <tr class="p3"><td><b>3. Ví dụ</b></td><td>${c('For example, / In my case,')} + 1 việc em đã làm (thời gian + việc)</td><td>10 giây</td></tr>
        <tr class="p4"><td><b>4. Kết</b></td><td>${c('That’s why')} + nhắc lại câu trả lời. / ${c('So I…')}</td><td>5 giây</td></tr></table>
      <p><b>Mẫu câu cho từng dạng:</b></p>
      <table class="lt"><tr><th>Dạng</th><th>Mẫu câu</th></tr>
        <tr><td><b>A</b></td><td>${c('I prefer A because…')} · ${c('A is better for me because…')}</td></tr>
        <tr><td><b>B</b></td><td>${c('There are some advantages of + V-ing.')} First, … Also, … · ${c('One disadvantage is that + S + V.')}</td></tr>
        <tr><td><b>C</b></td><td>${c('My favorite… is… because…')}</td></tr>
        <tr><td><b>D</b></td><td>${c('Yes, I think + S + V, because…')} · ${c('No, I don’t think so, because…')}</td></tr>
        <tr><td><b>E</b></td><td>${c('I recommend + N / V-ing… because…')} · ${c('You should + V… because…')}</td></tr></table>
      <p><b>Từ mới:</b></p>` },
    vocab('v0', V0),
    { t: 'html', html: `<div class="rule"><b>Ví dụ phải nhỏ và cụ thể:</b> 1 lần, 1 nơi, 1 người. ${say('**For example, last Saturday I…**')} dễ nói hơn và rõ hơn "For example, many people…". Không cần nói thật.</div>` },

    { t: 'ex', id: 'ex1', title: 'Exercise 1. Which type (A–E) is each question?',
      items: ['What are some disadvantages of living in a big city?', 'Would you like to work from home? Why or why not?', 'Do you prefer to travel by bus or by train? Why?',
        'What’s your favorite holiday? Why?', 'Where should I go shopping in your city?', 'What are some advantages of having a pet?']
        .map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q} → ___`, kind: 'select', options: ['A', 'B', 'C', 'D', 'E'] })) },

    { t: 'ex', id: 'ex2', title: 'Exercise 2. Put the sentences in order to make a 30-second answer.',
      intro: 'Question: Do you prefer to eat at home or at a restaurant? Why?',
      cloze: `<table class="lt"><tr><th></th><th>Câu</th></tr>${[
        'For example, last night I made chicken soup, and it cost only five dollars for my whole family.', 'That’s why I usually eat at home.',
        'I prefer to eat at home.', 'It is cheaper, and I can choose healthy food. Also, I can relax with my family.',
      ].map((t, i) => `<tr><td><b>${'abcd'[i]}</b></td><td>${S(t)}</td></tr>`).join('')}</table>
      <p><b>Thứ tự</b> (viết 4 chữ cái, ví dụ: a b c d): [[order]]</p>
      <p><b>Câu d còn thiếu từ nào ở đầu câu?</b> [[missing]]</p>` },

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Write one example sentence for each reason. Start with "For example, …"', ungraded: true,
      items: ['I like shopping online because it saves time.', 'I prefer to study in the morning because I can focus better.',
        'One advantage of living near my office is that I don’t need to drive.'].map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q} →`, kind: 'note' })),
      revealLabel: '💡 Xem câu mẫu (làm xong mới mở)',
      reveal: numbered(['For example, last week I bought a new shirt online in five minutes.',
        'For example, yesterday I studied English from 6 to 7 a.m., and I learned twenty new words.', 'For example, I walk to work in ten minutes every day.']) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện theo bộ đề' },
    { t: 'html', html: `<p><b>Q5–6:</b> dùng cách của bài 7 (lặp lại câu hỏi hoặc Yes / No + 1 chi tiết). <b>Q7:</b> viết 4 từ khóa (Trả lời · Lý do · Ví dụ · Kết), rồi nói đủ 30 giây.</p>
      <div class="rule"><b>Như thi thật:</b> bấm <b>🔊 Nghe câu hỏi</b> (câu hỏi không hiện chữ). Đọc xong có 3 giây chuẩn bị, rồi đồng hồ đếm giờ nói. Không nghe được thì bấm <b>👀 Hiện câu hỏi</b>. Bấm 🎙 để thu âm.</div>` },
    ...[1, 2, 3, 4].flatMap((n) => classSet(n, { q7kw: true })),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q5–7: Bài thi như thật' },
    examEx('exam3', 3, 'Phòng thi thử Q5–7 · Đề thật 3 · Music',
      'Không viết trước. Q7 nhớ đủ 4 phần: Trả lời · Lý do · Ví dụ · Kết. Nói xong, viết lại câu trả lời.'),
    { t: 'html', html: `<details class="reveal"><summary>💡 Xem câu trả lời mẫu Đề thật 3 (thi xong mới mở)</summary><div>${sampleTable(EXAMS[3].samples)}</div></details>` },
  ],

  homework: {
    title: 'Lesson 9 — Homework',
    blocks: [
      vocab('hv1', [...V0, ...[1, 2, 3, 4].flatMap((n) => SETS[n][1])],
        'HW 1. Viết nghĩa tiếng Việt cho tất cả từ mới trong bài (bấm ✓ Kiểm tra nghĩa). Học thuộc khung 4 phần và mẫu câu 5 dạng.'),

      { t: 'h2', text: 'HW 2. Bộ đề mới. Q7: viết 4 từ khóa, nói đủ 30 giây, ghi âm.', for: [5, 6, 7, 8].flatMap((n) => [`h${n}v`, `h${n}q5`, `h${n}q6`, `h${n}q7`]) },
      { t: 'html', html: '<p class="muted">Bấm <b>🔊 Nghe câu hỏi</b> (không hiện chữ). Không nghe được thì bấm <b>👀 Hiện câu hỏi</b>.</p>' },
      ...[5, 6, 7, 8].flatMap((n) => [{ t: 'h2', text: `Bộ ${n} · ${SETS[n][0]}` }, ...set(n, { pre: 'h', q7kw: true })]),

      { t: 'h2', text: 'HW 3. Phòng thi thử Q5–7: làm lại Đề thật 3 · Music. Nghe lại bản ghi âm và đánh dấu ✓.', for: ['hw3a', 'hw3b'] },
      examEx('hw3a', 3, 'Làm lại Đề thật 3 · Music'),
      { t: 'ex', id: 'hw3b', title: 'Q7 có đủ… (chọn Có hoặc Chưa)', ungraded: true, options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th>Q7 có đủ…</th><th>Lần 1 (trên lớp)</th><th>Lần 2 (ở nhà)</th></tr>${[
          '1. Câu trả lời trực tiếp', '2. Lý do (because / Also)', '3. Ví dụ (For example, + 1 việc cụ thể)', '4. Câu kết (That’s why…)', 'Nói gần đủ 30 giây, không dừng lâu',
        ].map((r, i) => `<tr><td>${r}</td><td>[[a${i + 1}]]</td><td>[[b${i + 1}]]</td></tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Câu của em không cần giống hệt. Q7 chỉ cần đủ 4 phần và nói gần đủ 30 giây. Bấm vào câu để nghe.</i></p>
        ${[5, 6, 7, 8].map((n) => `<h3>Bộ ${n} · ${SETS[n][0]}</h3>${sampleTable(SETS[n][5])}`).join('')}
        <h3>HW 3 · Đề thật 3 · Music</h3>${sampleTable(EXAMS[3].samples)}` },
    ],
  },
};
