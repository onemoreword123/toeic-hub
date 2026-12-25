// Lesson 7 — Speaking Q5–7 Respond to questions · Câu hỏi Wh-, Yes / No và kỹ thuật lặp lại câu hỏi
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
// Câu hỏi các bộ đề: học sinh bấm 🔊 để nghe, không hiện chữ (có nút hiện câu hỏi nếu không nghe được).
import { S, c, vocab, numbered, sampleTable, qList, EXAMS, examEx, kit } from './_speak-kit.js';

const P = (x) => `img/lesson-07/photo-${x}.jpg`;
const FREQ = [['once a week', '/ˌwʌns ə ˈwiːk/'], ['twice a month', '/ˌtwaɪs ə ˈmʌnθ/'], ['three times a year', '/ˌθriː taɪmz ə ˈjɪə/'],
  ['rarely', '/ˈreəli/'], ['ago', '/əˈɡəʊ/'], ['on weekends', '/ɒn ˌwiːkˈendz/']];

// Bộ đề: [tên, từ mới, tình huống, [Q5, Q6, Q7], gợi ý mở đầu (nếu có), câu trả lời mẫu]
const SETS = {
  1: ['Movies', [['popcorn', '/ˈpɒpkɔːn/'], ['movie theater', '/ˈmuːvi ˌθɪətə/'], ['comedy', '/ˈkɒmədi/'], ['action movie', '/ˈækʃn ˌmuːvi/'], ['seat', '/siːt/']],
    'Imagine that a marketing firm is doing research in your country. You have agreed to participate in a telephone interview about movies.',
    ['How often do you go to the movies, and who do you usually go with?', 'What kind of movies do you like to watch?', 'Do you prefer to watch movies at a movie theater or at home? Why?'],
    ['I go to the movies ______, and I usually go with ______.', 'I like to watch ______. I like them because ______.', 'I prefer to watch movies ______ because ______. Also, ______.'],
    ['I go to the movies about twice a month, and I usually go with my friends. We often go on Saturday nights.',
      'I like to watch comedies. I like them because they make me laugh after a long day.',
      'I prefer to watch movies at a movie theater because the screen is very big and the sound is great. Also, I can eat popcorn and enjoy the movie with my friends. At home, I often check my phone, so I can’t enjoy the movie.']],
  2: ['Coffee shops', [['order', '/ˈɔːdə/'], ['latte', '/ˈlɑːteɪ/'], ['atmosphere', '/ˈætməsfɪə/'], ['price', '/praɪs/'], ['relax', '/rɪˈlæks/']],
    'Imagine that a coffee company is doing research in your country. You have agreed to participate in a telephone interview about coffee shops.',
    ['When was the last time you went to a coffee shop, and what did you order?', 'How long do you usually stay at a coffee shop?', 'When you choose a coffee shop, which is more important to you, the price or the location? Why?'],
    ['The last time I went to a coffee shop was ______, and I ordered ______.', 'I usually stay ______.', 'For me, ______ is more important because ______.'],
    ['The last time I went to a coffee shop was last Sunday, and I ordered an iced latte.',
      'I usually stay at a coffee shop for about one hour. I talk with my friends or read a book.',
      'For me, the location is more important because I don’t have much time. I like coffee shops near my office or my house. Also, if the coffee shop is close, I can go there often and relax after work.']],
  3: ['Smartphones', [['app', '/æp/'], ['social media', '/ˌsəʊʃl ˈmiːdiə/'], ['message', '/ˈmesɪdʒ/'], ['check', '/tʃek/'], ['useful', '/ˈjuːsfl/']],
    'Imagine that a technology magazine is doing research in your country. You have agreed to participate in a telephone interview about smartphones.',
    ['How many hours a day do you use your smartphone, and what do you usually use it for?', 'What is your favorite app, and why?', 'Do you think children should have their own smartphones? Why or why not?'],
    null,
    ['I use my smartphone about four hours a day, and I usually use it to send messages and check social media.',
      'My favorite app is YouTube because I can watch videos and learn English for free.',
      'I don’t think young children should have their own smartphones because they spend too much time on games and social media. Also, it is not good for their eyes. I think they can have a smartphone when they are about fifteen.']],
  4: ['Public transportation', [['commute', '/kəˈmjuːt/'], ['subway', '/ˈsʌbweɪ/'], ['passenger', '/ˈpæsɪndʒə/'], ['crowded', '/ˈkraʊdɪd/'], ['convenient', '/kənˈviːniənt/'], ['traffic jam', '/ˈtræfɪk dʒæm/']],
    'Imagine that a city transportation office is doing research in your country. You have agreed to participate in a telephone interview about public transportation.',
    ['How do you usually get to work or school, and how long does it take?', 'When was the last time you took a bus or a train?', 'Do you think public transportation in your city is convenient? Why or why not?'],
    null,
    ['I usually get to work by motorbike, and it takes about twenty minutes.',
      'The last time I took a bus was three months ago. I took a bus to visit my parents.',
      'I don’t think public transportation in my city is very convenient because the buses are often crowded and late. Also, there are many traffic jams, so the bus takes a long time. That’s why most people use motorbikes.']],
  5: ['Online shopping', [['credit card', '/ˈkredɪt kɑːd/'], ['deliver', '/dɪˈlɪvə/'], ['website', '/ˈwebsaɪt/'], ['free delivery', '/ˌfriː dɪˈlɪvəri/'], ['return', '/rɪˈtɜːn/']],
    'Imagine that an online store is doing research in your country. You have agreed to participate in a telephone interview about shopping online.',
    ['How often do you shop online, and what do you usually buy?', 'Which website or app do you use most for shopping?', 'Do you prefer to shop online or in a store? Why?'],
    null,
    ['I shop online about twice a month, and I usually buy clothes and things for my house.',
      'I use Shopee most for shopping because it has a lot of discounts.',
      'I prefer to shop online because it is fast and convenient. I can buy things at home, and the store delivers them to my house. Also, online stores often have discounts, so I can save money.']],
  7: ['Concerts', [['concert', '/ˈkɒnsət/'], ['stage', '/steɪdʒ/'], ['audience', '/ˈɔːdiəns/'], ['singer', '/ˈsɪŋə/'], ['live music', '/ˌlaɪv ˈmjuːzɪk/']],
    'Imagine that a music company is doing research in your country. You have agreed to participate in a telephone interview about concerts.',
    ['When was the last time you went to a concert, and who did you go with?', 'Who is your favorite singer, and why?', 'Do you prefer to listen to live music or to music on your phone? Why?'],
    null,
    ['The last time I went to a concert was last year, and I went with my best friend.',
      'My favorite singer is Son Tung M-TP because his songs are fun and easy to remember.',
      'I prefer to listen to music on my phone because it is free and I can listen anywhere. Also, concert tickets are expensive and the crowd is very noisy. I usually listen to music on the bus.']],
  8: ['Cooking', [['recipe', '/ˈresəpi/'], ['ingredient', '/ɪnˈɡriːdiənt/'], ['meal', '/miːl/'], ['healthy', '/ˈhelθi/'], ['countertop', '/ˈkaʊntətɒp/']],
    'Imagine that a food magazine is doing research in your country. You have agreed to participate in a telephone interview about cooking at home.',
    ['How often do you cook at home, and what do you usually cook?', 'Who taught you how to cook?', 'Is it better to eat at home or at a restaurant? Why?'],
    null,
    ['I cook at home about four times a week, and I usually cook rice, soup, and vegetables.',
      'My mother taught me how to cook when I was a teenager.',
      'I think it is better to eat at home because home-cooked meals are healthy and cheap. I can choose fresh ingredients. Also, eating at home is a good time to talk with my family.']],
  9: ['News', [['headline', '/ˈhedlaɪn/'], ['article', '/ˈɑːtɪkl/'], ['local', '/ˈləʊkl/'], ['sports', '/spɔːts/'], ['online', '/ˌɒnˈlaɪn/']],
    'Imagine that a media company is doing research in your country. You have agreed to participate in a telephone interview about the news.',
    ['How often do you read the news, and where do you usually read it?', 'What kind of news are you interested in?', 'Do you prefer to read the news in a newspaper or on your phone? Why?'],
    null,
    ['I read the news every morning, and I usually read it on my phone.',
      'I am interested in local news because I want to know what is happening in my city.',
      'I prefer to read the news on my phone because it is fast and I can read it anywhere. Also, online articles are free. I usually read the headlines on the bus to work.']],
};

const { classSet, set } = kit({ lesson: 'Lesson 7', P, SETS });

const EX2 = ['Do you usually drink coffee in the morning?', 'Have you ever lost your phone?', 'Is there a supermarket near your home?', 'Do you like to take photos?'];
const EX2A = ['Yes, I do. I usually drink a cup of black coffee at home.', 'Yes, I have. I lost my phone on a bus last year. / No, I haven’t, but I lost my wallet once.',
  'Yes, there is. There is a small supermarket next to my apartment.', 'Yes, I do. I like to take photos of food and flowers.'];
const EX3 = ['How often do you eat out?', 'Where do you usually buy groceries?', 'When was the last time you bought new shoes?',
  'What is your favorite season?', 'Who do you usually go shopping with?', 'How long does it take you to cook dinner?'];
const EX3A = ['I eat out once a week.', 'I usually buy groceries at a supermarket near my house.', 'The last time I bought new shoes was last month.',
  'My favorite season is fall.', 'I usually go shopping with my mother.', 'It takes me about 40 minutes to cook dinner.'];
const HW2 = ['How often do you exercise?', 'Where do you usually go on vacation?', 'When was the last time you bought a book?',
  'What is your favorite food?', 'Who do you usually talk to on the phone?', 'How long do you sleep every night?'];
const HW2A = ['I exercise three times a week.', 'I usually go on vacation to the beach.', 'The last time I bought a book was last month.',
  'My favorite food is pho.', 'I usually talk to my mother on the phone.', 'I sleep about seven hours every night.'];

export default {
  id: 'lesson-07',
  title: 'Lesson 7',
  skill: 'speaking',
  blocks: [
    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Đề Q5–7 trông thế nào?' },
    { t: 'html', html: `<p>Màn hình hiện một tình huống: một công ty đang khảo sát và em đồng ý trả lời phỏng vấn qua điện thoại về một chủ đề quen thuộc (phim ảnh, mua sắm, đi lại…). Sau đó có 3 câu hỏi về chính em. Câu hỏi hiện trên màn hình và được đọc to.</p>
      <p><b>Khi thi:</b> nghe xong câu hỏi có câu "Begin preparing now", 3 giây chuẩn bị, rồi tiếng bíp → bắt đầu nói. Góc màn hình có đồng hồ RESPONSE TIME đếm ngược. Hết giờ máy tự chuyển câu.</p>
      <table class="lt"><tr><th>Câu</th><th>Chuẩn bị</th><th>Nói</th><th>Trả lời thế nào?</th></tr>
        <tr><td><b>Q5</b></td><td>3 giây</td><td>15 giây</td><td>Câu hỏi ngắn, thường có 2 phần (How often… and who…?)</td></tr>
        <tr><td><b>Q6</b></td><td>3 giây</td><td>15 giây</td><td>Câu hỏi ngắn: 1 câu đầy đủ + 1 chi tiết</td></tr>
        <tr><td><b>Q7</b></td><td>3 giây</td><td>30 giây</td><td>Ý kiến / lựa chọn: câu trả lời + lý do</td></tr></table>
      <div class="rule">Chỉ có 3 giây chuẩn bị, nên không có thời gian nghĩ câu mở đầu. <b>Bí quyết của bài hôm nay: lấy luôn câu hỏi để làm câu mở đầu.</b> Trả lời 1–2 từ thì điểm thấp; câu đầy đủ, đúng câu hỏi thì được điểm cao.</div>
      <table class="lt"><tr><th>${S('How often do you go to the movies?')}</th><th>Điểm</th></tr>
        <tr><td>${S('Twice a month.')}</td><td>⚠️ Thấp: chỉ 2 từ, không phải câu</td></tr>
        <tr><td>${S('I go to the movies about twice a month, usually on Saturday nights.')}</td><td>✅ Cao: câu đầy đủ + 1 chi tiết</td></tr></table>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Kiến thức' },
    { t: 'h2', text: '1a. Từ để hỏi: nghe từ đầu tiên, biết ngay phải trả lời gì' },
    { t: 'html', html: `<table class="lt"><tr><th>Từ để hỏi</th><th>Hỏi về</th><th>Trả lời bằng</th><th>Ví dụ</th></tr>
      ${[['How often', 'bao lâu một lần', 'tần suất', 'once a week, every day'], ['Where', 'ở đâu', 'nơi chốn', 'at a mall, at home'],
        ['When', 'khi nào', 'thời gian', 'on weekends, last month, two weeks ago'], ['Who … with', 'với ai', 'người', 'with my friends, with my family'],
        ['What / What kind of', 'cái gì / loại gì', 'sự vật', 'action movies, coffee'], ['How long', 'bao lâu', 'khoảng thời gian', 'about 30 minutes, two hours'],
        ['How many / How much', 'bao nhiêu', 'số lượng / tiền', 'three hours, about 50 dollars'], ['Which', 'cái nào (chọn)', 'lựa chọn', 'I prefer…'],
        ['Why', 'tại sao', 'lý do', 'because…']].map(([a, b, d, e]) => `<tr><td>${c(S(a, a.replace(/…/g, '')))}</td><td>${b}</td><td>${d}</td><td>${S(e)}</td></tr>`).join('')}</table>` },
    vocab('v0', FREQ, 'Từ chỉ tần suất (How often) · ghi nghĩa · bấm 🔊 để nghe · bấm ✓ Kiểm tra'),
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Match each question with the best answer.',
      intro: 'Chọn chữ cái của câu trả lời đúng cho mỗi câu hỏi.',
      items: ['How often do you go to the gym?', 'Where do you usually buy shoes?', 'When did you start your job?', 'Who do you usually have lunch with?',
        'How long does it take you to get to work?', 'Why do you like this restaurant?'].map((q, i) =>
        ({ id: String(i + 1), q: `${i + 1}. ${q} → ___`, kind: 'select', options: ['a', 'b', 'c', 'd', 'e', 'f'] })),
      side: `<div class="lhtml"><table class="lt"><tr><th>Câu trả lời</th></tr>${['At a shopping mall.', 'About 20 minutes.', 'Because the food is cheap.',
        'Three times a week.', 'My coworkers.', 'Two years ago.'].map((a, i) => `<tr><td><b>${'abcdef'[i]}.</b> ${S(a)}</td></tr>`).join('')}</table></div>` },

    { t: 'h2', text: '1b. Câu hỏi Yes / No: nói Yes / No trước, rồi thêm 1 chi tiết' },
    { t: 'html', html: `<p>Đề thật rất hay hỏi kiểu <b>Do you…? Have you ever…?</b> Trả lời trực tiếp ngay câu đầu, rồi thêm chi tiết (khi nào, ở đâu, với ai).</p>
      <table class="lt"><tr><th>Câu hỏi</th><th>Câu đầu tiên</th><th>Thêm 1 chi tiết</th></tr>
      ${[['Do you usually eat breakfast?', 'Yes, I do. / No, I don’t.', 'I usually eat bread and drink milk at home.'],
        ['Do you like to cook?', 'Yes, I do. I like to cook…', '…on weekends, for my family.'],
        ['Have you ever been to Da Nang?', 'Yes, I have. / No, I haven’t.', 'I went there last summer. / …but I want to go there next year.'],
        ['Is there a park near your home?', 'Yes, there is. / No, there isn’t.', 'There is a big park about five minutes from my house.'],
        ['Would you like to…?', 'Yes, I would. / No, I wouldn’t.', '…because…']]
        .map(([q, a, d]) => `<tr><td>${S(q, q.replace(/…/g, ''))}</td><td>${c(S(a, a.replace(/…/g, '')))}</td><td>${S(d, d.replace(/…/g, ''))}</td></tr>`).join('')}</table>
      <div class="rule"><b>Have you ever…?</b> → câu sau kể 1 lần cụ thể bằng quá khứ: ${c('I went / I visited / I saw')} + last year, two months ago. Đừng chỉ nói "Yes." rồi dừng: <b>ít nhất 2 câu</b>.</div>` },
    { ...qList('ex2', 'Exercise 2. Answer each question with 2 sentences: Yes / No first, then 1 detail.', EX2),
      revealLabel: '💡 Xem câu mẫu (làm xong mới mở)', reveal: numbered(EX2A) },

    { t: 'h2', text: '1c. Lặp lại câu hỏi Wh-: biến câu hỏi thành câu mở đầu' },
    { t: 'html', html: `<div class="rule"><b>3 bước:</b> (1) bỏ từ để hỏi và ${c('do / does / did')}; (2) đổi ${c('you → I')}, ${c('your → my')}; (3) đặt câu trả lời vào chỗ của từ để hỏi.</div>
      <table class="lt"><tr><th>Câu hỏi</th><th>Câu mở đầu</th></tr>
      ${[['How often do you go to the movies?', 'I go to the movies **twice a month**.'], ['Where do you usually buy clothes?', 'I usually buy clothes **at a shopping mall**.'],
        ['Who do you usually go with?', 'I usually go **with my friends**.'], ['What is your favorite app?', 'My favorite app is **YouTube**.'],
        ['When was the last time you went to a café?', 'The last time I went to a café was **last weekend**.'],
        ['How long does it take you to get to work?', 'It takes me **about 30 minutes** to get to work.'], ['Do you prefer A or B?', 'I prefer **A**.']]
        .map(([q, a]) => `<tr><td>${S(q)}</td><td>${S(a.replace(/\*\*(.+?)\*\*/g, '<b class="pat">$1</b>'), a.replace(/\*\*/g, ''))}</td></tr>`).join('')}</table>
      <p>⚠️ <b>Chú ý:</b> câu hỏi quá khứ (${c('did / was / went')}) → trả lời cũng quá khứ: ${S('The last time I went… was…', 'The last time I went to a café was last weekend.')}</p>` },
    { ...qList('ex3', 'Exercise 3. Write the first sentence of your answer. Repeat the question.', EX3),
      revealLabel: '💡 Xem câu mẫu (làm xong mới mở)', reveal: numbered(EX3A) },

    { t: 'h2', text: '1d. Công thức trả lời' },
    { t: 'html', html: `<table class="lt"><tr><th>Câu</th><th>Công thức</th><th>Ví dụ</th></tr>
        <tr><td><b>Q5–Q6</b> (15 giây)</td><td>${c('Câu lặp lại (hoặc Yes / No) + 1 chi tiết')}</td><td>${S('I go to the movies twice a month. I usually go on Saturday nights.')}</td></tr>
        <tr><td><b>Câu hỏi 2 phần</b></td><td>Trả lời đủ cả 2 phần, nối bằng ${c('and')}</td><td>${S('I go to the movies twice a month, and I usually go with my sister.')}</td></tr>
        <tr><td><b>Q7</b> (30 giây)</td><td>${c('I prefer / I think…')} + ${c('because…')} + ${c('Also,…')}</td><td>${S('I prefer to watch movies at home because it is cheaper. Also, I can stop the movie and take a break.')}</td></tr></table>
      <p class="rule">Không cần nói thật. Chọn câu trả lời nào dễ nói nhất.</p>` },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện theo bộ đề' },
    { t: 'html', html: `<p>Mỗi bộ: học từ mới bên cạnh ảnh, đọc tình huống, rồi trả lời Q5–Q7.</p>
      <div class="rule"><b>Như thi thật:</b> bấm <b>🔊 Nghe câu hỏi</b> (câu hỏi không hiện chữ). Đọc xong có 3 giây chuẩn bị, rồi đồng hồ đếm giờ nói. Không nghe được thì bấm <b>👀 Hiện câu hỏi</b>. Ghi ý ngắn vào ô, nói to, rồi bấm 🎙 để thu âm.</div>` },
    ...[1, 2, 3, 4, 5].flatMap((n) => classSet(n)),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q5–7: Bài thi như thật' },
    examEx('exam1', 1, 'Phòng thi thử Q5–7 · Đề thật 1 · Fast food',
      'Máy đọc tình huống và câu hỏi, có 3 giây chuẩn bị, tiếng bíp và đồng hồ đếm ngược như khi thi. Không viết trước. Nói xong cả 3 câu, viết lại câu trả lời.'),
    { t: 'html', html: `<details class="reveal"><summary>💡 Xem câu trả lời mẫu Đề thật 1 (thi xong mới mở)</summary><div>${sampleTable(EXAMS[1].samples)}</div></details>` },
  ],

  homework: {
    title: 'Lesson 7 — Homework',
    blocks: [
      vocab('hv1', [...FREQ, ...[1, 2, 3, 4, 5].flatMap((n) => SETS[n][1])],
        'HW 1. Viết nghĩa tiếng Việt cho tất cả từ mới trong bài (bấm ✓ Kiểm tra nghĩa). Đọc to mỗi từ 3 lần theo IPA.'),

      qList('hw2', 'HW 2. Write the first sentence of your answer. Repeat the question.', HW2),

      { t: 'h2', text: 'HW 3. Bộ đề mới. Nghe câu hỏi, trả lời Q5–Q7, nói to và thu âm.', for: [7, 8, 9].flatMap((n) => [`h${n}v`, `h${n}q5`, `h${n}q6`, `h${n}q7`]) },
      { t: 'html', html: '<p class="muted">Bấm <b>🔊 Nghe câu hỏi</b> (không hiện chữ). Không nghe được thì bấm <b>👀 Hiện câu hỏi</b>.</p>' },
      ...[7, 8, 9].flatMap((n) => [{ t: 'h2', text: `Bộ ${n} · ${SETS[n][0]}` }, ...set(n, { pre: 'h' })]),

      { t: 'h2', text: 'HW 4. Phòng thi thử Q5–7: làm Đề thật 2 · Art museum. Sau đó làm lại Đề thật 1 · Fast food. Ghi âm, nghe lại và đánh dấu ✓.', for: ['hw4a', 'hw4b', 'hw4c'] },
      examEx('hw4a', 2, 'Đề thật 2 · Art museum'),
      examEx('hw4b', 1, 'Làm lại Đề thật 1 · Fast food'),
      { t: 'ex', id: 'hw4c', title: 'Tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true, options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th></th><th>Art museum</th><th>Fast food</th></tr>${[
          'Câu đầu trả lời trực tiếp (Yes, I have / I usually eat…)?', 'Q5, Q6: có thêm 1 chi tiết?',
          'Q7: có lý do (because) và nói gần đủ 30 giây?', 'Nói rõ âm cuối (visited, liked, eats), không dừng lâu?',
        ].map((r, i) => `<tr><td>${r}</td><td>[[a${i + 1}]]</td><td>[[f${i + 1}]]</td></tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Câu của em không cần giống hệt: chỉ cần câu đầy đủ, đúng câu hỏi và nói đủ giờ. Bấm vào câu để nghe.</i></p>
        <h3>HW 2</h3>${numbered(HW2A)}
        ${[7, 8, 9].map((n) => `<h3>Bộ ${n} · ${SETS[n][0]}</h3>${sampleTable(SETS[n][5])}`).join('')}
        <h3>HW 4 · Đề thật 2 · Art museum</h3>${sampleTable(EXAMS[2].samples)}
        <h3>HW 4 · Đề thật 1 · Fast food</h3>${sampleTable(EXAMS[1].samples)}` },
    ],
  },
};
