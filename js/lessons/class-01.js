// Class 1 — Office & meetings · Describing pictures · Read aloud
// Nội dung bài học (không chứa đáp án — đáp án nằm trong database).
const P = (x) => `img/class-01/photo-${x}.gif`;

export default {
  id: 'class-01',
  title: 'Class 1',
  subtitle: 'Office & meetings · Tả tranh · Đọc to (Q1–4)',
  blocks: [
    { t: 'h1', text: '1. Vocabulary: office & meetings' },
    { t: 'photos', items: ['a', 'b', 'c', 'd', 'e', 'f'].map((x) => [x.toUpperCase(), P(x)]) },

    { t: 'h2', text: '1.1 Office words' },
    { t: 'ex', id: 'v11', title: 'Ghi nghĩa', kind: 'vocab', cols: 2,
      items: ['colleague', 'review a document', 'type on a laptop', 'sit around a table', 'take notes', 'hold a cup',
        'sticky notes', 'conference room', 'announce', 'meeting agenda', 'department', 'participate in']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })) },

    { t: 'ex', id: 'ex1', title: 'Exercise 1. Which photo shows it? Choose the letter A–F.', cols: 3,
      options: ['A', 'B', 'C', 'D', 'E', 'F'],
      items: ['review a document', 'type on a laptop', 'sit around a table', 'hold a cup', 'sticky notes', 'conference room']
        .map((w, i) => ({ id: String(i + 1), q: `${i + 1}. ${w} ___`, kind: 'select' })) },

    { t: 'ex', id: 'ex2', title: 'Exercise 2. Complete the sentences with words from the box.',
      box: ['colleagues', 'announce', 'agenda', 'participate in', 'Department'],
      items: [
        "1. There are three items on today's meeting ___.",
        '2. Please contact the Sales ___ for more information.',
        '3. All staff are invited to ___ the new training program.',
        '4. We are happy to ___ the opening of our new office.',
        '5. Two ___ are reviewing a document in Photo B.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },

    { t: 'h2', text: '1.2 Từ chỉ vị trí' },
    { t: 'html', html: '<p>Dùng để nói người hoặc đồ vật <b>ở đâu</b> trong tranh.</p>' },
    { t: 'ex', id: 'v12', title: 'Ghi nghĩa', kind: 'vocab', cols: 2,
      items: ['in the middle', 'on the left', 'on the right', 'in the background', 'in the foreground',
        'next to', 'behind', 'in front of', 'on the table']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })) },

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Look at Photo C and Photo D. Complete the sentences with words from the box.',
      photos: [['C', P('c')], ['D', P('d')]],
      box: ['behind', 'on the right', 'in the middle', 'in the background', 'on the table'],
      items: [
        '1. Photo C: A man in a shirt and tie is sitting ___.',
        '2. Photo C: There is a large screen ___.',
        '3. Photo C: There are some laptops and a cup of pencils ___.',
        '4. Photo C: A man with glasses is sitting ___.',
        '5. Photo D: There is a lamp ___ the man.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },

    { t: 'h2', text: '1.3 Tả người' },
    { t: 'ex', id: 'v13', title: 'Ghi nghĩa', kind: 'vocab', cols: 2,
      items: ['wear a shirt and tie', 'wear a suit', 'wear a jacket / a sweater', 'wear glasses',
        'a man with glasses', 'a woman in a white top']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })) },
    { t: 'html', html: `<div class="rule"><b>Cách dùng:</b><ul>
      <li><b>is / are wearing</b> + quần áo: <i>The man is wearing a suit.</i></li>
      <li>danh từ + <b>with</b> + đặc điểm (kính, tóc…): <i>a man with glasses</i></li>
      <li>danh từ + <b>in</b> + màu hoặc quần áo: <i>a woman in a white top</i></li></ul></div>` },

    { t: 'ex', id: 'ex4', title: 'Exercise 4. Choose wearing, with or in.', options: ['wearing', 'with', 'in'],
      items: [
        '1. Photo D: The man is ___ a suit and tie.',
        '2. Photo C: A man ___ glasses is sitting on the right.',
        '3. Photo A: The man is ___ a green sweater.',
        '4. Photo C: A man ___ a shirt and tie is talking to his colleagues.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },

    { t: 'h1', text: '2. Grammar: describing pictures' },
    { t: 'h2', text: '2.1 Thì hiện tại tiếp diễn: is / are + V-ing' },
    { t: 'html', html: `
      <p><b>Dùng khi nào?</b> Để tả hành động <b>đang xảy ra</b> trong tranh.</p>
      <p><b>Công thức:</b> Chủ ngữ + <b>is / are</b> + <b>động từ thêm -ing</b></p>
      <table class="lt"><tr><th>Chủ ngữ</th><th>Dùng</th><th>Ví dụ</th></tr>
        <tr><td>Số ít: a man, the woman, everyone, the team</td><td><b>is</b></td><td>The man <b>is typing</b> on a laptop.</td></tr>
        <tr><td>Số nhiều: two men, the students, they</td><td><b>are</b></td><td>The students <b>are sitting</b> around a table.</td></tr></table>
      <p><b>Cách thêm -ing:</b></p>
      <table class="lt"><tr><th>Quy tắc</th><th>Ví dụ</th></tr>
        <tr><td>Thông thường: thêm -ing</td><td>work → working · hold → holding · review → reviewing</td></tr>
        <tr><td>Tận cùng bằng -e: bỏ e rồi thêm -ing</td><td>type → typing · write → writing · give → giving</td></tr>
        <tr><td>Động từ ngắn, tận cùng 1 nguyên âm + 1 phụ âm: gấp đôi phụ âm cuối</td><td>sit → sitting · run → running · put → putting</td></tr></table>
      <p class="mistake"><b>Lỗi hay gặp:</b> quên <i>is / are</i>. Sai: <s>The man typing.</s> Đúng: The man <b>is</b> typing.</p>` },

    { t: 'ex', id: 'ex5', title: 'Exercise 5. Write the -ing form.', cols: 4,
      items: ['talk', 'take', 'sit', 'review', 'smile', 'drink', 'put', 'discuss']
        .map((w, i) => ({ id: String(i + 1), q: `${w} → ___`, kind: 'blank' })) },

    { t: 'ex', id: 'ex6', title: 'Exercise 6. Choose is or are.', options: ['is', 'are'],
      items: [
        '1. Photo A: The man ___ typing on his laptop.',
        '2. Photo F: The students ___ studying around a table.',
        '3. Photo C: Everyone ___ sitting around a white table.',
        '4. Photo B: Two colleagues ___ reviewing a document.',
        '5. Photo D: The man ___ drinking coffee.',
        '6. Photo C: The man in the middle ___ talking to his colleagues.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },

    { t: 'h2', text: '2.2 There is / There are' },
    { t: 'html', html: `
      <p><b>Dùng khi nào?</b> Để nói trong tranh <b>“có”</b> cái gì. Rất hữu ích khi tranh <b>không có người</b> (như Photo E).</p>
      <table class="lt"><tr><th>Cấu trúc</th><th>Dùng với</th><th>Ví dụ</th></tr>
        <tr><td><b>There is</b> + a / an + danh từ</td><td>danh từ số ít</td><td><b>There is</b> a keyboard on the desk.</td></tr>
        <tr><td><b>There are</b> + some / many / two + danh từ</td><td>danh từ số nhiều</td><td><b>There are</b> many sticky notes on the monitor.</td></tr></table>
      <p class="mistake"><b>Lỗi hay gặp:</b> dịch “có” thành <i>have</i>. Sai: <s>There have many notes.</s> Đúng: <b>There are</b> many notes.</p>` },

    { t: 'ex', id: 'ex7', title: 'Exercise 7. Look at Photo E. Choose There is or There are.',
      photos: [['E', P('e')]], options: ['There is', 'There are'],
      items: [
        '1. ___ a keyboard on the desk.',
        '2. ___ many sticky notes on the monitor.',
        '3. ___ some pencils in a cup.',
        '4. ___ a small plant next to the folders.',
        '5. ___ a calendar on the desk.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },

    { t: 'h2', text: '2.3 Mạo từ a / an / the' },
    { t: 'html', html: `
      <p>Danh từ đếm được <b>số ít</b> luôn cần <i>a / an / the</i> đứng trước.</p>
      <table class="lt"><tr><th>Mạo từ</th><th>Dùng khi</th><th>Ví dụ</th></tr>
        <tr><td><b>a</b></td><td>nhắc đến lần đầu; từ bắt đầu bằng phụ âm</td><td><b>a</b> man · <b>a</b> laptop</td></tr>
        <tr><td><b>an</b></td><td>nhắc đến lần đầu; từ bắt đầu bằng nguyên âm (a, e, i, o, u)</td><td><b>an</b> office · <b>an</b> employee</td></tr>
        <tr><td><b>the</b></td><td>người hoặc vật đã nhắc đến, hoặc ai cũng biết là cái nào</td><td><b>the</b> man · <b>the</b> screen on the wall</td></tr></table>
      <p class="mistake"><b>Lỗi hay gặp:</b> bỏ mạo từ. Sai: <s>Man is drinking coffee.</s> Đúng: <b>A</b> man is drinking coffee.</p>` },

    { t: 'ex', id: 'ex8', title: 'Exercise 8. Each sentence has ONE mistake. Write the correct sentence.',
      items: [
        'The man typing on his laptop.',
        'The students is sitting around a table.',
        'Two colleagues are review a document.',
        'There have many sticky notes on the monitor.',
        'There are a large screen on the wall.',
        'Man is drinking coffee.',
      ].map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q}`, kind: 'sentence' })) },

    { t: 'h1', text: '3. Speaking technique: pauses, stress, up & down (Q1–2 Read aloud)' },
    { t: 'h2', text: '3.1 Ngắt nghỉ ( / )' },
    { t: 'html', html: `<ul>
      <li><b>Ngắt</b> ở dấu phẩy ( , ), dấu chấm ( . ) và dấu hai chấm ( : ).</li>
      <li><b>Không ngắt</b> giữa một cụm từ (<i>the new parking rules</i>) hoặc giữa tên và chức danh (<i>Anna Price from Human Resources</i>).</li></ul>` },
    { t: 'ex', id: 'ex9', title: 'Exercise 9. Click between words to put / where you should pause. Then read aloud.',
      items: [
        'Good morning, everyone, and welcome to our staff meeting.',
        'Today we will talk about the new schedule, the budget, and the customer survey.',
        "Before we begin, I'd like to introduce Tom Brown from the Sales Department.",
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'mark', mode: 'pause' })) },

    { t: 'h2', text: '3.2 Nhấn trọng âm' },
    { t: 'html', html: `<ul>
      <li><b>Nhấn</b> (đọc to hơn, dài hơn): danh từ, động từ chính, tính từ, con số, tên riêng.</li>
      <li><b>Không nhấn:</b> <i>the, a, an, of, to, and, our, will, is, are</i>.</li></ul>
      <p>Ví dụ: We have <u>three</u> <u>items</u> on the <u>agenda</u>.</p>` },
    { t: 'ex', id: 'ex10', title: 'Exercise 10. Click the stressed words to underline them. Then read aloud.',
      items: [
        "The meeting will start at nine o'clock.",
        'Please bring your laptop and your notebook.',
        'Our new office is on the fifth floor.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'mark', mode: 'stress' })) },

    { t: 'h2', text: '3.3 Lên ➚ – xuống ➘' },
    { t: 'html', html: `
      <p><b>Cách nhớ:</b> ý <b>chưa xong</b> → giọng <b>lên ➚</b>. Ý <b>đã xong</b> → giọng <b>xuống ➘</b>.</p>
      <table class="lt"><tr><th>Trường hợp</th><th>Ngữ điệu</th><th>Ví dụ</th></tr>
        <tr><td>Kết thúc câu kể (dấu chấm)</td><td>➘</td><td>…our customer survey ➘.</td></tr>
        <tr><td>Danh sách A, B, and C</td><td>➚ ➚ ➘</td><td>printers ➚, desks ➚, and chairs ➘</td></tr>
        <tr><td>Ý chưa xong (cụm mở đầu, trước dấu phẩy, trước dấu hai chấm)</td><td>➚ nhẹ, rồi ngắt</td><td>Before we begin ➚, / I'd like…</td></tr>
        <tr><td>Câu hỏi Yes/No</td><td>➚</td><td>Are you looking for a new car ➚?</td></tr>
        <tr><td>Câu hỏi Wh- (What, Where, How…)</td><td>➘</td><td>What are you waiting for ➘?</td></tr>
        <tr><td>Câu hỏi lựa chọn A or B</td><td>➚ ở A, ➘ ở B</td><td>Tea ➚ or coffee ➘?</td></tr></table>` },
    { t: 'ex', id: 'ex11', title: 'Exercise 11. Choose ➚ or ➘ in each box. Then read the sentences aloud.',
      options: ['➚', '➘'], clozeKind: 'select',
      cloze: `<ol>
        <li>We sell printers [[1a]], desks [[1b]], and office chairs [[1c]].</li>
        <li>The meeting starts at nine [[2]].</li>
        <li>Before we begin [[3a]], please turn off your phones [[3b]].</li>
        <li>Are you looking for a new laptop [[4]]?</li>
        <li>What are you waiting for [[5]]?</li>
        <li>Today we have two speakers [[6a]]: Mr. Kim [[6b]] and Ms. Lee [[6c]].</li>
        <li>Would you like a window seat [[7a]] or an aisle seat [[7b]]?</li></ol>` },

    { t: 'h2', text: '3.4 Read like the real test' },
    { t: 'ex', id: 'ex12',
      title: 'Exercise 12. Text 1: click between words for / pauses, click words to underline stressed words. Then record it in 45 seconds.',
      items: [{ id: '1', kind: 'mark', mode: 'both',
        q: "Good morning, everyone, and thank you for coming to our monthly staff meeting. Today we have three items on the agenda: the new parking rules, the summer schedule, and the results of our customer survey. Before we begin, I'd like to welcome Anna Price from Human Resources, who will explain the new parking rules." }],
      speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Text 1 (45 giây)',
        prompt: "Good morning, everyone, and thank you for coming to our monthly staff meeting. Today we have three items on the agenda: the new parking rules, the summer schedule, and the results of our customer survey. Before we begin, I'd like to welcome Anna Price from Human Resources, who will explain the new parking rules." } },

    { t: 'h1', text: '4. TOEIC Speaking Q3–4: Describe a picture (45s prepare · 30s speak)' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Bước</th><th>Nói</th><th>Ví dụ (Photo C)</th></tr>
        <tr><td>1 Place</td><td>This picture was taken in / at…</td><td>…in a meeting room.</td></tr>
        <tr><td>2 Main action</td><td>In the middle, a ___ is ___ing…</td><td>…a man is talking to his colleagues.</td></tr>
        <tr><td>3 Details</td><td>On the left / right… · He is wearing… · There are…</td><td>On the right, a man is holding a pen.</td></tr>
        <tr><td>4 Background</td><td>In the background, there is / are…</td><td>…there is a large screen.</td></tr>
        <tr><td>5 Feeling</td><td>It looks like… · They look…</td><td>It looks like a friendly meeting.</td></tr></table>` },
    { t: 'ex', id: 'ex13', title: 'Exercise 13. Complete the description of Photo C with words from the box. Then read it aloud in 30 seconds.',
      photos: [['C', P('c')]],
      box: ['is holding', 'friendly', 'are', 'a meeting room', 'is', 'are listening', 'are sitting', 'is talking'],
      clozeKind: 'blank',
      cloze: `<p class="cloze">This picture was taken in [[1]]. Six colleagues [[2]] around a white table. In the middle,
        a man in a shirt and tie [[3]], and the others [[4]] to him. On the table, there [[5]] some laptops,
        a tablet and a cup of pencils. On the right, a man with glasses [[6]] a pen. In the background,
        there [[7]] a large screen on the wall. It looks like a [[8]] meeting.</p>`,
      speak: { task_type: 'describe_picture', image: P('c'), label: '🎙 Ghi âm mô tả Photo C (30 giây)',
        prompt: 'Class 1 · Exercise 13: Describe Photo C in 30 seconds.' } },

    { t: 'ex', id: 'ex14', title: 'Exercise 14. The real test: 45 seconds to write keywords, then 30 seconds to speak.',
      photos: [['G', P('g')]],
      items: ['1 Place', '2 Main action', '3 Details', '4 Background', '5 Feeling']
        .map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })),
      speak: { task_type: 'describe_picture', image: P('g'), label: '🎙 Thi thử: mô tả Photo G',
        prompt: 'Class 1 · Exercise 14: Describe Photo G (45s prepare · 30s speak).' } },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Class 1 — Homework',
    blocks: [
      { t: 'html', html: '<p>Làm hết rồi bấm <b>Nộp bài</b> ở cuối trang — hệ thống chấm ngay. Bài nói (phần 8, 9) giáo viên sẽ nghe và chấm.</p>' },
      { t: 'ex', id: 'h1', title: '1. Complete the sentences with words from the box.',
        box: ['colleagues', 'conference room', 'take notes', 'sticky notes', 'agenda', 'department'],
        items: [
          '1. The meeting is in ___ 3B on the second floor.',
          '2. Please ___ during the presentation so you remember the details.',
          '3. She put two yellow ___ on her computer screen.',
          '4. My ___ and I work on the same team.',
          '5. The first item on the ___ is the new budget.',
          '6. He works in the Marketing ___.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },
      { t: 'ex', id: 'h2', title: '2. Write the -ing form.', cols: 4,
        items: ['write', 'run', 'make', 'plan', 'read', 'give', 'stop', 'hold']
          .map((w, i) => ({ id: String(i + 1), q: `${w} → ___`, kind: 'blank' })) },
      { t: 'ex', id: 'h3', title: '3. Choose is or are.', options: ['is', 'are'],
        items: [
          '1. The students ___ studying in the library.',
          '2. A woman ___ talking on the phone.',
          '3. My colleagues ___ having a meeting.',
          '4. Everyone ___ listening to the speaker.',
          '5. The team ___ working on a new project.',
          '6. Two men ___ carrying a box.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },
      { t: 'ex', id: 'h4', title: '4. Choose There is or There are.', options: ['There is', 'There are'],
        items: [
          '1. ___ a printer next to the window.',
          '2. ___ some chairs around the table.',
          '3. ___ a woman in a white top on the left.',
          '4. ___ many people in the waiting room.',
          '5. ___ an umbrella behind the door.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },
      { t: 'ex', id: 'h5', title: '5. Choose a, an or the.', options: ['a', 'an', 'the'],
        items: [
          '1. ___ man is reading a newspaper.',
          '2. She is eating ___ apple.',
          '3. There is a laptop on the desk. ___ laptop is open.',
          '4. He works in ___ office downtown.',
          '5. There is ___ calendar on the wall.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'select' })) },
      { t: 'ex', id: 'h6', title: '6. Each sentence has ONE mistake. Write the correct sentence.',
        items: [
          'The woman wearing a red jacket.',
          'The workers is standing near the door.',
          'Two men are carry boxes.',
          'There have a plant on the desk.',
          'Woman is sitting on the right.',
          'There is many cups on the table.',
        ].map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q}`, kind: 'sentence' })) },
      { t: 'ex', id: 'h7', title: '7. Look at Photo E. Complete with words from the box.',
        photos: [['E', P('e')]], box: ['on', 'next to', 'in front of', 'in the background'],
        items: [
          '1. There are many sticky notes ___ the monitor.',
          '2. There is a small plant ___ the folders.',
          '3. The keyboard is ___ the monitor.',
          '4. There is a dark green wall ___.',
        ].map((q, i) => ({ id: String(i + 1), q, kind: 'blank' })) },
      { t: 'ex', id: 'h8', title: '8. Read aloud (Q1–2): mark pauses and stressed words, then record in 45 seconds.',
        items: [{ id: '1', kind: 'mark', mode: 'both',
          q: 'Hello, everyone, and welcome to the Greenfield Office Center. Today you will visit the reception area, the conference rooms, and our new staff kitchen. Please stay with your group, and remember to wear your visitor badge at all times. After the tour, we will meet in Room 204 for coffee, tea, and a short video.' }],
        speak: { task_type: 'read_aloud', label: '🎙 Ghi âm bài đọc (45 giây)',
          prompt: 'Hello, everyone, and welcome to the Greenfield Office Center. Today you will visit the reception area, the conference rooms, and our new staff kitchen. Please stay with your group, and remember to wear your visitor badge at all times. After the tour, we will meet in Room 204 for coffee, tea, and a short video.' } },
      { t: 'ex', id: 'h9', title: '9. Describe a picture (Q3–4): write keywords for 5 steps, then record in 30 seconds.',
        photos: [['B', P('b')]],
        items: ['1 Place', '2 Main action', '3 Details', '4 Background', '5 Feeling']
          .map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })),
        speak: { task_type: 'describe_picture', image: P('b'), label: '🎙 Ghi âm mô tả Photo B (30 giây)',
          prompt: 'Class 1 · Homework 9: Describe Photo B (45s prepare · 30s speak).' } },
    ],
  },
};
