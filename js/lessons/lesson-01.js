// Lesson 1 — Speaking Q1–2 Read aloud · Final sounds -s / -ed · Word stress
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-01/photo-${x}.jpg`;
const S = (w) => `<span class="say" title="Bấm để nghe">${w}</span>`; // từ bấm để nghe
const say = (list) => list.split(', ').map(S).join(', ');

const TEXT_8 = 'Attention, *passengers.* The 10:15 train to Da Nang has been *delayed* because of heavy rain. It will now *depart* from Platform 4 at 11:30. Passengers who have booked seats in coaches A and B should wait near the stairs. Snacks, drinks, and newspapers are *available* in the shops next to the main *entrance.* We *apologize* for the delay and thank you for your patience.';
const TEXT_9 = 'Thank you for shopping at Green Market. This week, all fruits and vegetables are twenty percent off. Customers who spend more than fifty dollars will receive a free shopping bag. Our new bakery, located near the checkout, opened last Monday and offers fresh bread, cakes, and sandwiches every morning. If you need help, please ask any staff member in a green shirt.';
const TEXT_A = "Welcome to Sunrise Hotel. Breakfast is served in the restaurant on the first floor from six thirty to ten o'clock. Guests who want to visit the old town can join our free walking tour, which starts at nine every morning. Towels, maps, and umbrellas are available at the front desk. If you have any questions, please call reception by pressing zero.";
const TEXT_B = "Good afternoon, listeners. Here is your traffic report. Main Street is blocked because a large tree fell during last night's storm. Drivers who need to get downtown should use River Road instead. Buses on Route 12 are running about twenty minutes late. Workers expect to open the road again by six o'clock this evening.";
const plain = (t) => t.replace(/\*/g, '');

const vocab = (id, words) => ({
  t: 'ex', id, title: 'Ghi nghĩa · bấm 🔊 để nghe phát âm', kind: 'vocab', cols: 2, say: true,
  items: words.map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })),
});
const stressItems = (words) => words.map((w, i) => ({ id: String(i + 1), q: `${i + 1}. ${w}`, word: w, kind: 'syll' }));

export default {
  id: 'lesson-01',
  title: 'Lesson 1',
  subtitle: 'Read aloud (Q1–2) · Âm cuối -s / -ed · Trọng âm',
  blocks: [
    { t: 'html', html: '<p class="muted">Bấm vào chữ có gạch chấm hoặc nút 🔊 để nghe phát âm.</p>' },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Vocabulary: travel & public places' },
    { t: 'photos', items: 'abcdefgh'.split('').map((x) => [x.toUpperCase(), P(x)]) },
    { t: 'h2', text: '1.1 Words in the photos' },
    vocab('v11', ['platform', 'passenger', 'security check', 'suitcase', 'staff member',
      'give directions', 'cashier', 'customer', 'blocked', 'busy street']),
    { t: 'h2', text: '1.2 Words in announcements' },
    vocab('v12', ['announcement', 'attention', 'departure', 'delay', 'baggage claim',
      'umbrella', 'available', 'located', 'remind', 'apologize']),

    { t: 'ex', id: 'ex1', title: 'Exercise 1. Which photo shows it? Choose the letter A–H.', cols: 4,
      options: 'ABCDEFGH'.split(''),
      items: ['baggage claim', 'give directions', 'platform', 'umbrella', 'cashier', 'a blocked road', 'security check', 'a busy street']
        .map((w, i) => ({ id: String(i + 1), q: `${i + 1}. ${w} ___`, kind: 'select' })) },

    { t: 'ex', id: 'ex2', title: 'Exercise 2. Complete the announcements with words from the box.',
      box: ['located', 'passengers', 'delay', 'remind', 'attention', 'platform', 'available', 'departure'],
      items: [
        '1. May I have your ___, please?',
        '2. The train to Hue will leave from ___ 3.',
        '3. The ___ time of flight VN204 is 9:15.',
        '4. We are sorry for the ___.',
        '5. Free Wi-Fi is ___ in the waiting area.',
        '6. The information desk is ___ next to Gate 5.',
        '7. We would like to ___ you to keep your bags with you.',
        '8. All ___ must show their tickets before boarding.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Final sounds: -s / -es và -ed' },
    { t: 'html', html: `
      <p><b>Vì sao quan trọng?</b> Tiếng Việt không đọc âm cuối như /s/, /z/, /t/, /d/. Người Việt hay nuốt mất âm cuối:
      ${S('tickets')} nghe như ${S('ticket')}, ${S('asked')} nghe như ${S('ask')}. Giám khảo chấm Q1–2 sẽ trừ điểm phát âm.</p>
      <p><b>Âm vô thanh và hữu thanh:</b> đặt tay lên cổ rồi đọc. Cổ <b>không rung</b> là âm vô thanh: /p/, /k/, /f/, /s/, /ʃ/ (sh), /tʃ/ (ch), /θ/ (th).
      Cổ <b>rung</b> là âm hữu thanh: /b/, /g/, /v/, /m/, /n/, /l/, /r/ và mọi nguyên âm.</p>` },
    { t: 'h2', text: '2.1 Đuôi -ed (động từ quá khứ)' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Đọc là</th><th>Khi nào?</th><th>Ví dụ</th></tr>
        <tr><td><b>/ɪd/</b> (thêm 1 âm tiết)</td><td>Từ kết thúc bằng âm /t/ hoặc /d/</td><td>${say('visited, needed, waited')}</td></tr>
        <tr><td><b>/t/</b></td><td>Từ kết thúc bằng âm vô thanh /p/ /k/ /f/ /s/ /ʃ/ /tʃ/</td><td>${say('stopped, asked, missed, watched')}</td></tr>
        <tr><td><b>/d/</b></td><td>Các trường hợp còn lại (âm hữu thanh, nguyên âm)</td><td>${say('planned, called, delayed, arrived')}</td></tr></table>
      <p class="mistake"><b>Lỗi hay gặp:</b> đọc “${S('asked')}” thành “ask-ed” (2 âm tiết). Chỉ có nhóm /ɪd/ mới thêm âm tiết.</p>` },
    { t: 'h2', text: '2.2 Đuôi -s / -es (danh từ số nhiều, động từ ngôi 3)' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Đọc là</th><th>Khi nào?</th><th>Ví dụ</th></tr>
        <tr><td><b>/ɪz/</b> (thêm 1 âm tiết)</td><td>Từ kết thúc bằng âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/ (s, x, sh, ch, ge, ce)</td><td>${say('buses, boxes, changes, offices')}</td></tr>
        <tr><td><b>/s/</b></td><td>Từ kết thúc bằng âm vô thanh /p/ /t/ /k/ /f/ /θ/</td><td>${say('tickets, shops, maps, flights')}</td></tr>
        <tr><td><b>/z/</b></td><td>Các trường hợp còn lại (âm hữu thanh, nguyên âm)</td><td>${say('passengers, trains, bags, stores')}</td></tr></table>
      <p class="rule"><b>Mẹo:</b> khi đọc to, kéo dài âm cuối một chút để giám khảo nghe rõ: tickets-s, trains-z.</p>` },

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Choose the sound of each -ed ending. Then read them aloud.', cols: 4, say: true,
      options: ['/t/', '/d/', '/ɪd/'],
      items: ['asked', 'planned', 'visited', 'stopped', 'called', 'needed', 'watched', 'delayed',
        'started', 'missed', 'arrived', 'waited', 'booked', 'opened', 'included', 'closed']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'sort' })) },
    { t: 'ex', id: 'ex4', title: 'Exercise 4. Choose the sound of each -s ending. Then read them aloud.', cols: 4, say: true,
      options: ['/s/', '/z/', '/ɪz/'],
      items: ['passengers', 'tickets', 'buses', 'trains', 'shops', 'bags', 'offices', 'changes',
        'flights', 'stores', 'packages', 'maps']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'sort' })) },
    { t: 'ex', id: 'ex5', title: 'Exercise 5. Listen and choose the word you hear.',
      intro: 'Bấm 🔊 Nghe, rồi chọn từ em nghe được. Bấm 🔊 lần nữa để luyện tiếp. Trên lớp: giáo viên đọc 1 từ trong mỗi cặp, rồi đổi vai.',
      pairs: [['plan', 'plans'], ['ask', 'asked'], ['visit', 'visited'], ['ticket', 'tickets'],
        ['close', 'closed'], ['change', 'changes'], ['need', 'needed'], ['book', 'booked']] },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Word stress' },
    { t: 'html', html: `
      <p><b>Trọng âm là gì?</b> Từ có 2 âm tiết trở lên thì có 1 âm tiết được đọc <b>to hơn, dài hơn, cao hơn</b>.
      Đọc sai trọng âm thì người nghe khó hiểu, dù phát âm từng âm đúng. Trong bài này, âm tiết được nhấn viết IN HOA.</p>
      <table class="lt"><tr><th>Quy tắc</th><th>Giải thích</th><th>Ví dụ</th></tr>
        <tr><td>1. Danh từ, tính từ 2 âm tiết</td><td>Thường nhấn âm tiết <b>thứ nhất</b></td><td>${S('TICKet')}, ${S('OFFice')}, ${S('TRAvel')}, ${S('BUSy')}</td></tr>
        <tr><td>2. Động từ 2 âm tiết</td><td>Thường nhấn âm tiết <b>thứ hai</b></td><td>${S('deLAY')}, ${S('arRIVE')}, ${S('reTURN')}, ${S('dePART')}</td></tr>
        <tr><td>3. Từ đuôi -tion, -sion, -ic</td><td>Nhấn âm tiết <b>ngay trước</b> đuôi đó</td><td>${S('STAtion')}, ${S('atTENtion')}, ${S('inforMAtion')}, ${S('deCIsion')}</td></tr>
        <tr><td>4. Danh từ ghép</td><td>Nhấn <b>từ đầu tiên</b></td><td>${S('BUS stop')}, ${S('TRAIN station')}, ${S('BAGgage claim')}</td></tr></table>
      <p class="mistake">Có ngoại lệ (ví dụ: ${S('hoTEL')} là danh từ nhưng nhấn âm 2). Khi không chắc, tra
      <a href="https://dictionary.cambridge.org" target="_blank" rel="noopener">từ điển Cambridge</a> và nghe phát âm.</p>` },
    { t: 'ex', id: 'ex6', title: 'Exercise 6. Click the stressed syllable. Then press 🔊 and repeat.', cols: 3, say: true,
      items: stressItems(['pas-sen-ger', 'plat-form', 'de-par-ture', 'an-nounce-ment', 'a-vail-a-ble', 'cus-tom-er',
        'en-trance', 'at-ten-tion', 'ar-rive', 'lug-gage', 'se-cur-i-ty', 'in-for-ma-tion']) },
    { t: 'ex', id: 'ex7', title: 'Exercise 7. Odd one out. Choose the word with a DIFFERENT stress pattern.',
      items: [
        ['ticket', 'office', 'arrive', 'platform'],
        ['depart', 'return', 'travel', 'delay'],
        ['customer', 'passenger', 'entrance', 'departure'],
        ['luggage', 'hotel', 'garden', 'window'],
      ].map((ws, i) => ({ id: String(i + 1), q: `${i + 1}.`, words: ws, options: ws, kind: 'select' })) },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. TOEIC Q1–2: Read a text aloud' },
    { t: 'html', html: `
      <p><b>Đề thi:</b> đọc to 1 đoạn văn ngắn (thông báo, quảng cáo, tin tức). <b>45 giây chuẩn bị, 45 giây đọc.</b> Q1 và Q2 là 2 đoạn khác nhau.</p>
      <p><b>Làm gì trong 45 giây chuẩn bị?</b></p>
      <ul><li><b>Bước 1 (15 giây):</b> đọc lướt, khoanh các đuôi -s và -ed.</li>
        <li><b>Bước 2 (15 giây):</b> tìm 3–4 từ dài, đọc thầm đúng trọng âm.</li>
        <li><b>Bước 3 (15 giây):</b> đọc thầm cả đoạn bằng tốc độ chậm, rõ.</li></ul>
      <p class="rule">Khi đọc: đọc <b>chậm và rõ</b>, không cần nhanh. Đọc sai 1 từ thì đọc tiếp, không quay lại đầu câu.</p>` },
    { t: 'ex', id: 'ex8', title: 'Exercise 8. Prepare and read (Q1).',
      intro: 'a) Bấm vào các từ có đuôi -s / -ed để khoanh tròn. b) Chọn âm tiết nhấn của các từ in đậm. c) 45 giây chuẩn bị, 45 giây đọc — bấm Ghi âm.',
      items: [
        { id: 'text', kind: 'mark', mode: 'circle', q: TEXT_8 },
        ...['pas-sen-gers', 'de-layed', 'de-part', 'a-vail-a-ble', 'en-trance', 'a-pol-o-gize']
          .map((w, i) => ({ id: String(i + 1), q: `${w.replace(/-/g, '')}`, word: w, kind: 'syll' })),
      ],
      reveal: '<b>Đuôi cần khoanh:</b> passengers, delayed, booked, seats, coaches, stairs, Snacks, drinks, newspapers, shops.',
      model: plain(TEXT_8),
      speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Exercise 8 (45 giây)', prompt: plain(TEXT_8) } },
    { t: 'ex', id: 'ex9', title: 'Exercise 9. TOEIC practice (Q2). No marking — read in real test time.',
      intro: TEXT_9,
      speak: { task_type: 'read_aloud', label: '🎙 Thi thử Q2 (45 giây chuẩn bị · 45 giây đọc)', prompt: TEXT_9 } },
    { t: 'html', html: `<p class="rule"><b>Giáo viên chấm (0–3)</b> ở trang Speaking: âm cuối -s / -ed rõ ràng · trọng âm từ dài đúng ·
      đọc trôi chảy, không dừng lâu. <b>Lỗi hôm nay:</b> ghi vào ô 📝 Ghi chú kiến thức để lưu vào Sổ tay.</p>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 1 — Homework',
    blocks: [
      { t: 'html', html: `<p>Làm trong <b>3 ngày</b>, mỗi ngày khoảng 20 phút. Phần điền / chọn được chấm ngay khi bấm <b>Nộp bài</b>;
        bài thu âm giáo viên nghe và chấm.</p>
        <table class="lt"><tr><th>Ngày</th><th>Làm gì</th></tr>
          <tr><td>Ngày 1</td><td>HW 1 + HW 2. Thu âm HW 5 lần 1.</td></tr>
          <tr><td>Ngày 2</td><td>HW 3 + HW 4.</td></tr>
          <tr><td>Ngày 3</td><td>Ôn 20 từ. Thu âm HW 5 lần 2 (ghi đè bản cũ), rồi <b>nộp bản thu ngày 3</b>. Cuối cùng bấm Nộp bài ở cuối trang.</td></tr></table>` },
      vocab('hv1', ['platform', 'passenger', 'security check', 'suitcase', 'staff member', 'give directions', 'cashier',
        'customer', 'blocked', 'busy street', 'announcement', 'attention', 'departure', 'delay', 'baggage claim',
        'umbrella', 'available', 'located', 'remind', 'apologize']),
      { t: 'ex', id: 'hw1', title: 'HW 1. Complete the sentences with words from the box.',
        box: ['umbrella', 'suitcase', 'staff member', 'cashier', 'baggage claim', 'security check', 'blocked'],
        items: [
          '1. After the flight, we waited for our bags at the ___.',
          '2. The ___ is giving the customer her change.',
          '3. The road is ___ by a fallen tree.',
          '4. It is raining, so she is holding an ___.',
          '5. Every passenger must go through the ___ before the gate.',
          '6. Excuse me, could a ___ help me find Gate 7?',
          '7. He is pulling a red ___ through the airport.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },
      { t: 'ex', id: 'hw2', title: 'HW 2. Final sounds. Choose the right group for each word. Then read all the words aloud.', cols: 3, say: true,
        options: ['-ed /t/', '-ed /d/', '-ed /ɪd/', '-s /s/', '-s /z/', '-s /ɪz/'],
        items: ['helped', 'rooms', 'changed', 'desks', 'checked', 'boxes', 'landed', 'gates', 'cleaned', 'phones', 'wanted', 'places']
          .map((w, i) => ({ id: String(i + 1), q: w, kind: 'sort' })) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Word stress. Click the stressed syllable. Check on dictionary.cambridge.org and listen.', cols: 3, say: true,
        items: stressItems(['ho-tel', 'tick-et', 'res-tau-rant', 'de-cide', 're-ceive', 'va-ca-tion', 'im-por-tant',
          'en-trance', 'to-mor-row', 'res-er-va-tion']) },
      { t: 'ex', id: 'hw4', title: 'HW 4. Read each sentence aloud 3 times. Make every ending clear. (🔊 = nghe mẫu)',
        items: [
          'The passengers asked for their tickets.',
          'She checked the gates and boarded the plane.',
          'The shops opened at nine and closed at six.',
          'We waited for two buses and missed both of them.',
          'He visited three offices and needed five forms.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'line' })) },
      { t: 'ex', id: 'hw5a', title: 'HW 5 · Text A. Click the -s / -ed endings, then record (45 seconds).',
        items: [{ id: 'text', kind: 'mark', mode: 'circle', q: TEXT_A }],
        speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Text A', prompt: TEXT_A } },
      { t: 'ex', id: 'hw5b', title: 'HW 5 · Text B. Click the -s / -ed endings, then record (45 seconds).',
        items: [{ id: 'text', kind: 'mark', mode: 'circle', q: TEXT_B }],
        speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Text B', prompt: TEXT_B } },
      { t: 'html', html: `<p class="muted small">Sau khi ghi âm, nghe lại bản thu và tự tick bảng kiểm tra trong trang ghi âm.
        Audio thêm (không bắt buộc): Collins, Speaking Q1–2, pp. 3–8, “Question 01-02 Track 01” đến “Track 16”.</p>` },
    ],
  },
};
