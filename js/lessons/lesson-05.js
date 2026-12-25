// Lesson 5 — Speaking Q3–4 Describe a picture · Công thức 4 bước · Luyện 8 tranh (bản v8)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-05/photo-${x}.jpg`;
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say.replace(/"/g, '&quot;')}"` : ''}>${w}</span>`;
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));

const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w.replace(/\s*\(.*\)$/, ''), kind: 'note' })),
});
const photoBox = (list, cls = '') => `<div class="photos ${cls}">${list.map(([x, cap]) =>
  `<figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`;
const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
// Câu mẫu bấm được để nghe
const say = (t) => S(t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), t.replace(/\*\*/g, ''));
const sample = (title, text) => `<div class="sample"><b>${title}</b> ${S('🔊', text.replace(/\*\*/g, ''))}<br>${say(text)}</div>`;
// Nút ghi âm dạng thi thật Q3–4
const rec = (label, x, prompt) => ({ task_type: 'describe_picture', label, prompt, image: P(x) });

// ---------------------------------------------------------------- từ vựng theo tranh
const T1 = [['restaurant', '/ˈrestrɒnt/'], ['serve', '/sɜːv/'], ['waiter', '/ˈweɪtə/'], ['plate', '/pleɪt/'], ['customer', '/ˈkʌstəmə/'], ['apron', '/ˈeɪprən/']];
const T2 = [['office', '/ˈɒfɪs/'], ['pointing at', '/ˈpɔɪntɪŋ æt/'], ['typing', '/ˈtaɪpɪŋ/'], ['folder', '/ˈfəʊldə/'], ['laptop', '/ˈlæptɒp/'], ['building', '/ˈbɪldɪŋ/']];
const T3 = [['café', '/ˈkæfeɪ/'], ['face mask', '/ˈfeɪs mɑːsk/'], ['tray', '/treɪ/'], ['glasses', '/ˈɡlɑːsɪz/'], ['carrying', '/ˈkæriɪŋ/'], ['shelf / shelves', '/ʃelf/ · /ʃelvz/']];
const T4 = [['warehouse', '/ˈweəhaʊs/'], ['cart', '/kɑːt/'], ['worker', '/ˈwɜːkə/'], ['hard hat', '/ˈhɑːd hæt/'], ['moving', '/ˈmuːvɪŋ/'], ['safety vest', '/ˈseɪfti vest/']];
const T5 = [['laboratory (lab)', '/ləˈbɒrətri/'], ['machine', '/məˈʃiːn/'], ['scientist', '/ˈsaɪəntɪst/'], ['equipment', '/ɪˈkwɪpmənt/']];
const T6 = [['library', '/ˈlaɪbrəri/'], ['reading', '/ˈriːdɪŋ/'], ['student', '/ˈstjuːdnt/'], ['bookshelf', '/ˈbʊkʃelf/']];
const T7 = [['supermarket', '/ˈsuːpəmɑːkɪt/'], ['cash register', '/ˈkæʃ ˌredʒɪstə/'], ['cashier', '/kæˈʃɪə/'], ['vest', '/vest/']];
const T8 = [['train station', '/ˈtreɪn ˌsteɪʃn/'], ['suitcase', '/ˈsuːtkeɪs/'], ['platform', '/ˈplætfɔːm/'], ['talk on the phone', '/ˌtɔːk ɒn ðə ˈfəʊn/'], ['passenger', '/ˈpæsɪndʒə/']];
const V6 = [['food truck', '/ˈfuːd trʌk/'], ['artist', '/ˈɑːtɪst/'], ['buy', '/baɪ/'], ['paint (v.)', '/peɪnt/'], ['street', '/striːt/'], ['studio', '/ˈstjuːdiəʊ/']];
const T9 = [['kitchen', '/ˈkɪtʃɪn/'], ['stirring', '/ˈstɜːrɪŋ/'], ['chef', '/ʃef/'], ['cutting', '/ˈkʌtɪŋ/'], ['pot', '/pɒt/'], ['vegetables', '/ˈvedʒtəblz/']];
const T10 = [['clinic', '/ˈklɪnɪk/'], ['giving', '/ˈɡɪvɪŋ/'], ['receptionist', '/rɪˈsepʃənɪst/'], ['counter', '/ˈkaʊntə/'], ['patient', '/ˈpeɪʃnt/'], ['sign', '/saɪn/']];
const T11 = [['airport', '/ˈeəpɔːt/'], ['scale', '/skeɪl/'], ['check-in counter', '/ˈtʃek ɪn ˌkaʊntə/'], ['departures board', '/dɪˈpɑːtʃəz bɔːd/'], ['passport', '/ˈpɑːspɔːt/']];
const T12 = [['teacher', '/ˈtiːtʃə/'], ['raising a hand', '/ˈreɪzɪŋ ə hænd/'], ['whiteboard', '/ˈwaɪtbɔːd/'], ['desk', '/desk/'], ['pointing at', '/ˈpɔɪntɪŋ æt/']];
const T13 = [['riding', '/ˈraɪdɪŋ/'], ['grass', '/ɡrɑːs/'], ['bicycle', '/ˈbaɪsɪkl/'], ['cap', '/kæp/'], ['path', '/pɑːθ/']];
const PLACES = [['p1', 'an office', '/ˈɒfɪs/'], ['p2', 'a restaurant', '/ˈrestrɒnt/'], ['p3', 'a café', '/ˈkæfeɪ/'], ['p4', 'a kitchen', '/ˈkɪtʃɪn/'],
  ['p5', 'a supermarket', '/ˈsuːpəmɑːkɪt/'], ['p6', 'a park', '/pɑːk/'], ['p7', 'a street', '/striːt/'], ['p8', 'an airport', '/ˈeəpɔːt/'],
  ['p9', 'a train station', '/ˈtreɪn ˌsteɪʃn/'], ['p10', 'a library', '/ˈlaɪbrəri/'], ['p11', 'a hospital', '/ˈhɒspɪtl/'], ['p12', 'a classroom', '/ˈklɑːsruːm/']];
const CLOTHES = [['a suit', '/suːt/'], ['a tie', '/taɪ/'], ['glasses', '/ˈɡlɑːsɪz/'], ['a dress', '/dres/'],
  ['a hat', '/hæt/'], ['a cap', '/kæp/'], ['a T-shirt', '/ˈtiː ʃɜːt/'], ['a backpack', '/ˈbækpæk/']];
const H3 = [['fix', '/fɪks/'], ['watch', '/wɒtʃ/'], ['cable', '/ˈkeɪbl/'], ['computer', '/kəmˈpjuːtə/']];
const H5 = [['café', '/ˈkæfeɪ/'], ['barista', '/bəˈrɪstə/'], ['counter', '/ˈkaʊntə/'], ['laptop', '/ˈlæptɒp/']];
const H6 = [['meeting', '/ˈmiːtɪŋ/'], ['office', '/ˈɒfɪs/'], ['chart', '/tʃɑːt/'], ['whiteboard', '/ˈwaɪtbɔːd/']];
const H7 = [['park', '/pɑːk/'], ['bench', '/bentʃ/'], ['run', '/rʌn/'], ['dog', '/dɒɡ/'],
  ['bus stop', '/ˈbʌs stɒp/'], ['wait for', '/ˈweɪt fə/'], ['bus', '/bʌs/'], ['building', '/ˈbɪldɪŋ/']];

// Khung điền 4 bước: mỗi dòng là [số bước, câu có [[id]]]
const frameFill = (rows) => `<ol class="frame-fill">${rows.map(([p, t]) => `<li class="p${p}"><span class="tag">${p}</span> ${t}</li>`).join('')}</ol>`;
// 4 ô từ khóa + ô viết lại câu trả lời
const KEYS = `<div class="kw4">
  <label>Nơi chốn [[k1]]</label><label>Ai + làm gì [[k2]]</label><label>1 chi tiết [[k3]]</label><label>Phía sau [[k4]]</label></div>`;
const ANSWER = '<p class="muted"><b>Câu trả lời của em</b> (viết lại sau khi nói):</p>';
const two = (a, b) => `${sample('Cách 1:', a)}${sample('Cách 2:', b)}`;
// Một tranh luyện tập: từ vựng (ảnh bên cạnh) + bài nói (ảnh bên cạnh)
const tranh = (n, x, words, title, cloze, extra = {}) => [
  { ...vocab(`t${n}v`, words, `Tranh ${n} · Học từ: đọc theo IPA, ghi nghĩa, bấm ✓ Kiểm tra`), side: side(x, `PICTURE ${n}`) },
  { t: 'ex', id: `tranh${n}`, title, side: side(x, `PICTURE ${n}`), clozeKind: 'note', cloze,
    speak: rec(`🎙 Nói Tranh ${n} (45 giây chuẩn bị · 30 giây nói)`, x, `Tranh ${n} — Describe the picture.`), ...extra },
];
// Tranh 9–13 (luyện thêm, chưa xong thì làm ở nhà)
const MORE = [
  [9, 'x1', T9, ['This is a picture of a kitchen. I can see two chefs. One chef is cooking. He is stirring food in a pot. The other chef is cutting vegetables. They are wearing white uniforms and chef\'s hats. In the background, there are some lamps.',
    'This is a kitchen. Two chefs are working. There are some vegetables on a board. A chef is cutting them. They are wearing chef\'s hats. In the background, there is a white wall.']],
  [10, 'x2', T10, ['This is a picture of a clinic. I can see a receptionist and a patient. The patient is giving a paper to the receptionist. There is a computer on the counter. A woman is sitting on a chair. In the background, there is a sign. It says Reception.',
    'This is a clinic. I can see three people. A man is standing at the counter. He is giving a paper to a woman. Another woman is waiting on a chair. There is a plant next to the chairs.']],
  [11, 'x3', T11, ['This is a picture of an airport. I can see a man and a woman. The man is giving his passport to the woman. The woman is working at the check-in counter. There is an orange suitcase on the scale. In the background, there is a departures board.',
    'This is an airport. A passenger is standing at the check-in counter. He is holding his passport. There is a black bag next to him. In the background, there is a big board.']],
  [12, 'x4', T12, ['This is a picture of a classroom. I can see a teacher and three students. The teacher is pointing at the whiteboard. One student is raising a hand. The students are sitting at their desks. In the background, there is a big whiteboard.',
    'This is an English class. A teacher is standing next to the whiteboard. The students are sitting at desks. One student is raising a hand. There are some words on the whiteboard.']],
  [13, 'x5', T13, ['This is a picture of a park. I can see two people. They are riding bicycles. One man is wearing a red cap. There is a lot of grass next to the path. In the background, there are some tall buildings.',
    'This is a park in a city. Two people are riding bikes on a path. One person is wearing a pink shirt. There are two trees. In the background, there are some buildings.']],
];
const more = (pre, withReveal) => MORE.flatMap(([n, x, words, [a, b]]) => [
  { ...vocab(`${pre}${n}v`, words, `Tranh ${n} · Học từ: đọc theo IPA, ghi nghĩa, bấm ✓ Kiểm tra`), side: side(x, `PICTURE ${n}`) },
  { t: 'ex', id: `${pre}${n}`, title: `Tranh ${n} · Nói 4 bước trong 30 giây (bấm 🎙), rồi viết lại câu trả lời.`, ungraded: true,
    side: side(x, `PICTURE ${n}`), clozeKind: 'free', cloze: `${ANSWER}[[a]]`,
    speak: rec(`🎙 Nói Tranh ${n}`, x, `Tranh ${n} — Describe the picture.`),
    ...(withReveal ? { revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(a, b) } : {}) },
]);

export default {
  id: 'lesson-05',
  title: 'Lesson 5',
  skill: 'speaking',
  subtitle: 'Describe a picture (Q3–4) · Công thức 4 bước · Luyện 8 tranh, học từ mới trên tranh',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <div class="rule"><b>Đề thi Q3–4:</b> mỗi câu 1 tranh. <b>45 giây chuẩn bị, 30 giây nói.</b></div>
      <p><b>Hôm nay học theo thứ tự:</b> (0) giám khảo chấm gì → (1) công thức 4 bước → (2) luyện 8 tranh, mỗi tranh học từ mới rồi nói ngay → (3) làm đề.</p>` },
    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Giám khảo chấm gì? Làm sao được 3 điểm?' },
    { t: 'html', html: `<p>Đây là thang chấm chính thức của ETS cho Q3–4 (dịch sang tiếng Việt):</p>
      <table class="lt"><tr><th>Điểm</th><th>ETS mô tả</th><th>Nghĩa là</th></tr>
        <tr><td><b>3</b></td><td>Tả được những nét chính của tranh. Người nghe có thể phải cố một chút, nhưng nhìn chung hiểu được. Từ vựng và cấu trúc đủ để diễn đạt mạch lạc.</td><td>Nói đúng <b>ở đâu, ai, đang làm gì</b>. Câu đơn giản, đúng, dễ hiểu là đủ.</td></tr>
        <tr><td><b>2</b></td><td>Có liên quan đến tranh, nhưng có chỗ khó hiểu. Từ vựng và cấu trúc hạn chế.</td><td>Thiếu is/are, sai động từ, dừng lâu → người nghe không chắc mình hiểu đúng.</td></tr>
        <tr><td><b>1</b></td><td>Có thể liên quan đến tranh, nhưng rất khó nói thành câu.</td><td>Chỉ nói được từng từ rời: "student… bottle… science".</td></tr></table>
      <div class="rule"><b>Kết luận:</b> thang chấm chỉ yêu cầu tả những nét chính sao cho người nghe hiểu. Không cần từ khó, câu dài, đoán nghề nghiệp hay nói cảm xúc. Khoảng 5–6 câu ngắn, đúng, nói rõ là đủ cho 30 giây.</div>
      <h3>So sánh 3 câu trả lời cho cùng một tranh</h3>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div class="three">
          ${sample('✅ 3 điểm:', 'This is a picture of a classroom. I can see two students. They are doing an experiment. There are some bottles on the table. One student is wearing safety glasses. In the background, there are some other students.')}
          <p class="score2"><b>⚠️ 2 điểm:</b> <i>This picture… science. Two student… they do experiment. Bottle on table.</i></p>
        </div></div>
      <p>Câu trả lời 3 điểm chỉ dùng 4 mẫu câu quen thuộc, từ dễ. Điểm khác biệt với câu 2 điểm: câu nào cũng đủ chủ ngữ + động từ (is/are), nên người nghe hình dung được bức tranh.</p>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Công thức 4 bước' },
    { t: 'html', html: `<p>Dùng công thức này cho mọi tranh. Mỗi bước có mẫu câu cố định, chỉ cần thay từ. Mỗi câu ngắn (5–8 từ), nói chậm, rõ.</p>
      <div class="ex-split"><aside class="ex-side">${side('s', 'SAMPLE')}</aside><div class="ex-main">
      <table class="lt frame4"><tr><th>Bước</th><th>Mẫu câu</th><th>Ví dụ (tranh Sample)</th></tr>
        <tr class="p1"><td><b>1. Opening</b><br><span class="muted">Ở đâu?</span></td><td>Cách A: <b class="pat">${S('This is a picture of')} a / an</b> + nơi chốn.<br>Cách B (ngắn hơn): <b class="pat">${S('This is')} a / an</b> + nơi chốn.</td><td>${S('This is a picture of a classroom.')} / ${S('This is a classroom.')}</td></tr>
        <tr class="p2"><td><b>2. Main action</b><br><span class="muted">Ai? Đang làm gì?</span></td><td><b class="pat">${S('I can see')}</b> + người. <b class="pat">They are / He is / She is</b> + V-ing.<br>(Hoặc nói thẳng: người + <b class="pat">is / are</b> + V-ing.)</td><td>${S('I can see two students. They are doing an experiment.')} / ${S('Two students are doing an experiment.')}</td></tr>
        <tr class="p3"><td><b>3. Details</b><br><span class="muted">Đồ vật, trang phục</span></td><td><b class="pat">${S('There is')} / ${S('There are')}</b> + đồ vật + giới từ.<br><b class="pat">He / She ${S('is wearing')}</b> + trang phục.</td><td>${S('There are some bottles on the table.')} ${S('One student is wearing safety glasses.')}</td></tr>
        <tr class="p4"><td><b>4. Location</b><br><span class="muted">Phía sau có gì?</span></td><td><b class="pat">${S('In the background, there is')}</b> + a / an + 1 người / vật.<br><b class="pat">${S('In the background, there are')}</b> + some / two… + nhiều người / vật.</td><td>${S('In the background, there are some other students.')}</td></tr></table>
      </div></div>` },
    { t: 'html', html: `
      <p class="muted"><b>Bước 1:</b> chọn 1 trong 2 cách, cả hai đều đúng và đủ điểm. Nhớ <b>a / an</b>: a classroom, a park, an office.
        <b>Bước 2:</b> "I can see" không bắt buộc. Nói thẳng "Two students are…" cũng đúng. "I can see" giúp có thêm 1–2 giây để nghĩ.</p>
      <div class="rule"><b>3 nguyên tắc:</b><ul>
        <li>Câu nào cũng có <b>is / are</b>. Không nói "They doing…", phải nói "They <b>are</b> doing…".</li>
        <li>Nói cái mình biết. Thấy chi tiết khó thì bỏ qua, chọn chi tiết khác dễ nói hơn. Không cần nói đủ mọi thứ trong tranh.</li>
        <li>Không im lặng. Hết ý thì nói thêm 1 câu There is / There are về một đồ vật bất kỳ.</li></ul></div>
      <p><b>45 giây chuẩn bị:</b> không viết câu. Nghĩ 4 từ khóa theo 4 bước: nơi chốn – ai + làm gì – 1 đồ vật – phía sau. Ví dụ: <i>classroom – two students, experiment – bottles – other students</i>.</p>` },
    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện với tranh: học từ mới ngay trên tranh' },
    { t: 'html', html: `<p>Mỗi tranh làm theo 2 bước: <b>(1) Học từ:</b> nhìn tranh, đọc từ theo IPA và ghi nghĩa. <b>(2) Nói 4 bước:</b> dùng ngay những từ vừa học.
      Các tranh đi từ dễ đến khó: <b>đọc mẫu → điền khung → chỉ có từ khóa → nói như thi thật</b>.</p>` },
    ...tranh(1, 'm1', T1, 'Tranh 1 · Đọc mẫu. Học từ, rồi đọc to đoạn mẫu 2 lần.',
      `<div class="three">
        <p>${S('🔊 Nghe cả đoạn', 'This is a picture of a restaurant. I can see a waiter and two customers. The waiter is serving food. The customers are sitting at a table. There are two plates on the table. The waiter is wearing a black apron. In the background, there is a big window.')}</p>
        <p class="p1"><b>Bước 1:</b> ${S('This is a picture of a restaurant.')}</p>
        <p class="p2"><b>Bước 2:</b> ${S('I can see a waiter and two customers.')} ${S('The waiter is serving food.')}</p>
        <p class="p3"><b>Bước 3:</b> ${S('The customers are sitting at a table.')} ${S('There are two plates on the table.')} ${S('The waiter is wearing a black apron.')}</p>
        <p class="p4"><b>Bước 4:</b> ${S('In the background, there is a big window.')}</p></div>`, { ungraded: true }),
    ...tranh(2, 'm2', T2, 'Tranh 2 · Điền khung. Điền từ vào chỗ trống, bấm ✓ Kiểm tra, rồi nói cả đoạn.',
      frameFill([
        [1, 'This is a picture of an [[1|blank]].'],
        [2, 'I can see a man and a woman. The woman is [[2a|blank]] on a laptop. The man is [[2b|blank]] the laptop.'],
        [3, 'He is holding a yellow [[3|blank]].'],
        [4, 'In the background, there is a window. I can see some [[4|blank]] outside.']]),
      { clozeKind: 'blank', revealLabel: '💡 Xem câu trả lời mẫu', reveal: two(
        'This is a picture of an office. I can see a man and a woman. The woman is typing on a laptop. The man is pointing at the laptop. He is holding a yellow folder. In the background, there is a window. I can see some buildings outside.',
        'This is an office. A woman is sitting at a desk. She is using a laptop. A man is standing next to her. There is a clock on the wall. In the background, there are some tall buildings.') }),
    ...tranh(3, 'a', T3, 'Tranh 3 · Điền khung. Tự viết phần còn lại, rồi nói 30 giây.',
      frameFill([
        [1, 'This is a picture of [[1]].'],
        [2, 'I can see [[2]]. He is [[3]].'],
        [3, 'He is wearing [[4]].'],
        [4, 'In the background, there is / there are [[5]].']]),
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(
        'This is a picture of a café. I can see a waiter. He is carrying a tray of coffee cups. He is wearing glasses, a face mask and an apron. In the background, there are some shelves.',
        'This is a café. I can see a waiter and some customers. The waiter is serving coffee to a man. The man is wearing a green shirt. There are some glasses of water on the tray. In the background, two women are sitting at the table.') }),
    ...tranh(4, 'b', T4, 'Tranh 4 · Chỉ viết từ khóa. Viết 4 từ khóa (không viết câu), rồi nói 30 giây.',
      `${KEYS}${ANSWER}[[a|free]]`,
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: `<p class="muted">Từ khóa: warehouse – a worker, moving a cart – hard hats – shelves</p>${two(
        'This is a picture of a warehouse. I can see three workers. One worker is moving a cart with boxes. They are wearing hard hats and safety vests. In the background, there are many shelves.',
        'This is a warehouse. I can see three workers. A man is moving a cart. There are many boxes on the cart. He is wearing a safety vest. In the background, there are two other workers.')}` }),
    { t: 'h2', text: 'Tranh 5 · Khi quên từ' },
    { t: 'html', html: `<p>Không biết tên một vật? <b>Đừng im lặng.</b> Dùng 1 trong 3 cách dưới đây.</p>
      <table class="lt"><tr><th>Cách</th><th>Ví dụ</th></tr>
        <tr><td><b>a kind of</b> + từ chung (machine, equipment…)</td><td>${S('There is a kind of machine on the table.')}</td></tr>
        <tr><td><b>something for</b> + V-ing</td><td>${S('He is using something for looking at small things.')}</td></tr>
        <tr><td><b>Bỏ qua, nói vật khác</b> mình biết tên</td><td>${S('There are some small dishes on the table.')}</td></tr></table>` },
    ...tranh(5, 'e', T5, 'Tranh 5 · Nói 4 bước. Đến cái máy trên bàn (chưa biết tên), dùng "a kind of machine" hoặc "something for looking at small things". Rồi viết lại.',
      `${ANSWER}[[a|free]]`,
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu và tên chính xác (nói xong mới mở)', reveal: `${two(
        'This is a picture of a lab. I can see two scientists. One scientist is using a kind of machine. They are wearing white coats. There are some small dishes on the table. In the background, there are some shelves.',
        'This is a lab. I can see two people. They are working at a table. One man is using something for looking at small things. They are wearing face masks. In the background, there are some folders on the shelves.')}
        <p><b>Tên chính xác:</b> ${S('microscope')} /ˈmaɪkrəskəʊp/ · ${S('hairnet')} /ˈheənet/</p>` }),
    ...tranh(6, 'n1', T6, 'Tranh 6 · Từ khóa rồi nói. Nghĩ 4 từ khóa trong 45 giây, nói 30 giây, rồi viết lại.',
      `${KEYS}${ANSWER}[[a|free]]`,
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(
        'This is a picture of a library. I can see three students. They are sitting at a table. They are reading books. One student is wearing a red shirt. In the background, there are many bookshelves.',
        'This is a library. I can see three students. They are reading at a long table. There are some books on the table. One student is wearing a blue shirt. In the background, there are many books on the shelves.') }),
    ...tranh(7, 'h', T7, 'Tranh 7 · Nói như thi thật. 45 giây chuẩn bị (không viết), 30 giây nói. Nói xong mới viết.',
      `${KEYS}${ANSWER}[[a|free]]`,
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(
        'This is a picture of a supermarket. I can see two women. The cashier is helping a customer. There is a cash register on the counter. The cashier is wearing a green vest. In the background, there are some shelves.',
        'This is a supermarket. I can see a cashier and a customer. They are standing at the counter. The cashier is wearing a green vest. The customer has long hair. In the background, there are some shelves with food.') }),
    ...tranh(8, 'n2', T8, 'Tranh 8 · Nói như thi thật. 45 giây chuẩn bị (không viết), 30 giây nói. Nói xong mới viết.',
      `${KEYS}${ANSWER}[[a|free]]`,
      { ungraded: true, revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(
        'This is a picture of a train station. I can see three passengers. They are waiting on the platform. A woman is talking on the phone. Two men have suitcases. One man is wearing a red cap. In the background, there is a blue train.',
        'This is a train station. I can see two men and a woman. They are standing on the platform. A man is pulling a red suitcase. The woman is talking on the phone. In the background, there is a sign. It says Platform 3.') }),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q3–4: Describe a picture' },
    { t: 'html', html: '<p><b>Từ gợi ý</b> — đọc nhanh trước khi bấm giờ:</p>' },
    vocab('v6', V6),
    { t: 'html', html: '<p><b>Bài thi.</b> 45 seconds to prepare, 30 seconds to speak for each picture. Dùng công thức 4 bước. Bấm 🎙 để thu âm như thi thật.</p>' },
    { t: 'ex', id: 'ex6a', title: 'Question 3 · Photo I', ungraded: true,
      cloze: photoBox([['i', 'QUESTION 3 · PHOTO I']], 'big'),
      speak: rec('🎙 Thi thử Q3 (45 giây chuẩn bị · 30 giây nói)', 'i', 'Question 3 — Photo I. Describe the picture.'),
      revealLabel: '💡 Xem câu trả lời mẫu (thi xong mới mở)', reveal: two(
        'This is a picture of a street. I can see a food truck. A woman is buying food. There is a man in the food truck. In the background, there are some buildings.',
        'This is a city street. I can see two men and a woman. The woman is talking to the man in the truck. She is wearing a yellow sweater. A man is walking near the truck.') },
    { t: 'ex', id: 'ex6b', title: 'Question 4 · Photo G', ungraded: true,
      cloze: photoBox([['g', 'QUESTION 4 · PHOTO G']], 'big tall'),
      speak: rec('🎙 Thi thử Q4 (45 giây chuẩn bị · 30 giây nói)', 'g', 'Question 4 — Photo G. Describe the picture.'),
      revealLabel: '💡 Xem câu trả lời mẫu (thi xong mới mở)', reveal: two(
        'This is a picture of a room. I can see a woman. She is painting a picture. She is holding a brush. There is a big board in front of her.',
        'This is an art studio. I can see an artist. She is painting on a big board. She is wearing a light shirt. In the background, there is a lamp.') },

    // ---------------------------------------------------------------- luyện thêm
    { t: 'h1', text: 'Luyện thêm: Tranh 9–13' },
    ...more('tranh', true),
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 5 — Homework',
    blocks: [
      { t: 'html', html: `<p><b>Trước tiên:</b> làm nốt Tranh 9–13 nếu trên lớp chưa làm kịp. Sau đó bài về nhà có 4 phần, làm theo thứ tự:
        <b>A. Từ vựng → B. Khi quên từ → C. Tả tranh mới → D. Làm lại và tự kiểm tra</b>.
        Phần C đi từ dễ đến khó: viết từng câu → điền công thức 4 bước rồi nói → nói như thi thật.</p>
        <p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>` },

      { t: 'h2', text: 'Tranh 9–13 (nếu trên lớp chưa làm kịp)', for: ['hx9', 'hx10', 'hx11', 'hx12', 'hx13'] },
      ...more('hx', false),

      { t: 'h2', text: 'A. Từ vựng', for: ['hv1a', 'hv1b', 'hw1b', 'hv1c', 'hw2', 'hw3a', 'hv3', 'hw3b'] },
      { t: 'ex', id: 'hv1a', kind: 'vocab', clozeKind: 'note',
        title: 'HW 1 (a). 12 nơi hay gặp trong đề: đọc theo IPA, viết nghĩa (bấm ✓ Kiểm tra nghĩa), rồi nói "This is a picture of a / an…" cho mỗi tranh.',
        cloze: `<div class="place-grid">${PLACES.map(([x, w, ipa], i) => `<figure><img src="${P(x)}" alt="${w}" loading="lazy">
          <figcaption><b>${S(w)}</b> <span class="muted">${ipa}</span><br>[[${i + 1}]]</figcaption></figure>`).join('')}</div>
          <p class="muted"><i>Nhớ: <b>an</b> + từ bắt đầu bằng a, e, i, o, u (an office, an airport); còn lại dùng <b>a</b>.</i></p>` },
      { ...vocab('hv1b', CLOTHES, 'HW 1 (b). Trang phục: viết nghĩa (số 1–8 trên tranh W1) · bấm ✓ Kiểm tra nghĩa'), side: side('w1', 'PICTURE W1') },
      { t: 'ex', id: 'hw1b', title: 'Tả 3 người trong tranh W1 bằng "He / She is wearing…".', ungraded: true, side: side('w1', 'PICTURE W1'),
        items: ['Người bên trái:', 'Người ở giữa:', 'Người bên phải:'].map((q, i) => ({ id: String(i + 1), q, kind: 'note' })) },
      vocab('hv1c', [...new Map([...T1, ...T2, ...T3, ...T4, ...T5, ...T6, ...T7, ...T8].map((w) => [w[0], w])).values()],
        'HW 1 (c). Ôn lại tất cả từ mới của 8 tranh trên lớp · ghi nghĩa · bấm ✓ Kiểm tra nghĩa'),
      { t: 'ex', id: 'hw2', title: 'HW 2. Complete the sentences with words from the box.',
        box: ['serving', 'holding', 'typing', 'standing', 'wearing', 'carrying', 'pointing', 'talking'],
        items: blanks([
          '1. The receptionist is ___ on her computer.',
          '2. A man is ___ a heavy box up the stairs.',
          '3. Two colleagues are ___ to each other in the hallway.',
          '4. The presenter is ___ at a chart on the wall.',
          '5. The customers are ___ in line at the counter.',
          '6. A waitress is ___ food to a family.',
          '7. All the workers are ___ hard hats.',
          '8. A woman is ___ a cup of tea in both hands.',
        ]) },
      { t: 'ex', id: 'hw3a', title: 'HW 3 (a). Look at Photo L. Write the number (1–7) next to each word.',
        side: side('l', 'PHOTO L'), cols: 2,
        items: ['cables', 'younger man', 'desk', 'shirt', 'computer', 'glasses', 'older man'].map((w) => ({ id: w, q: `${w} → ___`, kind: 'blank' })) },
      vocab('hv3', H3, 'HW 3. Từ mới cho Photo L · ghi nghĩa · bấm ✓ Kiểm tra nghĩa'),
      { t: 'ex', id: 'hw3b', title: 'HW 3 (b). Complete the sentences with words from the box. Then say them.',
        side: side('l', 'PHOTO L'),
        box: ['watching', 'sitting', 'fixing', 'wearing'],
        items: blanks([
          '1. The younger man is ___ a computer.',
          '2. He is ___ a white shirt.',
          '3. The older man is ___ behind the desk.',
          '4. He is ___ the younger man.',
        ]) },

      { t: 'h2', text: 'B. Khi quên từ', for: ['hw4'] },
      { t: 'ex', id: 'hw4', title: 'HW 4. Nói 1 câu để tả mỗi vật, KHÔNG dùng tên của nó. Dùng "a kind of…" hoặc "something for…". Viết câu vào ô, rồi thu âm.',
        ungraded: true,
        items: ['1. cái dập ghim', '2. máy bán hàng tự động', '3. cái thang', '4. máy chiếu']
          .map((q, i) => ({ id: String(i + 1), q, kind: 'note' })),
        speak: { task_type: 'respond_questions', label: '🎙 Thu âm HW 4 (4 câu)', prompt: 'HW 4 — Describe each thing without its name: 1. stapler · 2. vending machine · 3. ladder · 4. projector' } },

      { t: 'h2', text: 'C. Tả tranh mới', for: ['hv5', 'hw5', 'hv6', 'hw6', 'hv7', 'hw7a', 'hw7b'] },
      { t: 'html', for: ['hv5', 'hw5'], html: '<h3>HW 5. Bước 1 – Viết từng câu</h3><p>Look at Picture K1. Complete the sentences. Use is + V-ing.</p>' },
      vocab('hv5', H5),
      { t: 'ex', id: 'hw5', title: 'Picture K1 · hoàn thành câu cho người A–D', ungraded: true, clozeKind: 'note',
        side: side('k1', 'PICTURE K1'),
        cloze: `<ol class="frame-fill" type="A">
          <li>I can see a barista. He is [[a]].</li>
          <li>A woman is [[b]].</li>
          <li>A man is [[c]].</li>
          <li>A woman is [[d]].</li></ol>
          <p class="muted">Sau khi viết xong, nói cả đoạn theo 4 bước: This is a picture of a café. → I can see… (chọn 2 người) → There is / There are… → In the background, there is / there are…</p>`,
        speak: rec('🎙 Nói cả đoạn Picture K1', 'k1', 'HW 5 — Picture K1. Describe the picture.') },

      { t: 'html', for: ['hv6', 'hw6'], html: '<h3>HW 6. Bước 2 – Điền công thức 4 bước rồi nói</h3><p>Look at Picture K2. Write the sentences, then record 30 seconds.</p>' },
      vocab('hv6', H6),
      { t: 'ex', id: 'hw6', title: 'Picture K2 · điền công thức 4 bước', ungraded: true, clozeKind: 'note',
        side: side('k2', 'PICTURE K2'),
        cloze: frameFill([
          [1, 'This is a picture of [[p1]].'],
          [2, 'I can see [[p2]]. A woman is [[p3]].'],
          [3, 'There is / There are [[p4]].'],
          [4, 'In the background, there is / there are [[p5]].']]),
        speak: rec('🎙 Thu âm Picture K2 (45 giây chuẩn bị · 30 giây nói)', 'k2', 'HW 6 — Picture K2. Describe the picture.') },

      { t: 'html', for: ['hv7', 'hw7a', 'hw7b'], html: '<h3>HW 7. Bước 3 – Thi thử Q3 và Q4</h3><p>Learn the words first. Then 45 seconds to prepare, 30 seconds to record for each picture. Không viết gì.</p>' },
      vocab('hv7', H7),
      { t: 'ex', id: 'hw7a', title: 'Question 3 · Picture K3', ungraded: true,
        cloze: photoBox([['k3', 'QUESTION 3 · PICTURE K3']], 'big'),
        speak: rec('🎙 Thi thử Q3 · K3', 'k3', 'HW 7 — Question 3, Picture K3. Describe the picture.') },
      { t: 'ex', id: 'hw7b', title: 'Question 4 · Picture K4', ungraded: true,
        cloze: photoBox([['k4', 'QUESTION 4 · PICTURE K4']], 'big'),
        speak: rec('🎙 Thi thử Q4 · K4', 'k4', 'HW 7 — Question 4, Picture K4. Describe the picture.') },

      { t: 'h2', text: 'D. Làm lại và tự kiểm tra', for: ['hw8a', 'hw8b', 'hw9'] },
      { t: 'html', for: ['hw8a', 'hw8b'], html: '<h3>HW 8. Làm lại Q3 và Q4 của Exercise 6 theo công thức 4 bước</h3><p>Thu âm lại mỗi tranh 30 giây.</p>' },
      { t: 'ex', id: 'hw8a', title: 'Photo I (Q3)', ungraded: true,
        cloze: photoBox([['i', 'PHOTO I']], 'big'),
        speak: rec('🎙 Thu âm lại Photo I', 'i', 'HW 8 — Photo I (Q3). Describe the picture.') },
      { t: 'ex', id: 'hw8b', title: 'Photo G (Q4)', ungraded: true,
        cloze: photoBox([['g', 'PHOTO G']], 'big tall'),
        speak: rec('🎙 Thu âm lại Photo G', 'g', 'HW 8 — Photo G (Q4). Describe the picture.') },
      { t: 'ex', id: 'hw9', title: 'HW 9. Nghe lại các bản thu và tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true,
        options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th></th><th>K2</th><th>K3</th><th>K4</th><th>I</th><th>G</th></tr>${[
          'Bước 1: This is a picture of…', 'Bước 2: I can see… + is/are + V-ing',
          'Bước 3: There is / There are… hoặc wearing…', 'Bước 4: In the background, there is / there are…', 'Không im lặng lâu, nói gần đủ 30 giây',
        ].map((r, i) => `<tr><td>${r}</td>${['k2', 'k3', 'k4', 'i', 'g'].map((c) => `<td>[[${c}${i + 1}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Câu của em không cần giống hệt mẫu: chỉ cần đúng tranh, đúng is/are + V-ing và đủ 4 câu. Mỗi tranh có 2 cách, cả hai đều theo công thức 4 bước (đủ 3 điểm). Bấm vào câu để nghe.</i></p>
        <h3>HW 4 · Khi quên từ</h3>
        <table class="lt"><tr><th>Vật</th><th>Câu mẫu</th><th>Tên đúng</th></tr>
          <tr><td>1</td><td>${S("It's a small tool for putting papers together.")}</td><td>${S('stapler')}</td></tr>
          <tr><td>2</td><td>${S("It's a kind of machine for buying drinks.")}</td><td>${S('vending machine')}</td></tr>
          <tr><td>3</td><td>${S("It's something for climbing up.")}</td><td>${S('ladder')}</td></tr>
          <tr><td>4</td><td>${S("It's a kind of machine for showing pictures on a wall.")}</td><td>${S('projector')}</td></tr></table>
        <h3>HW 5 · Picture K1</h3>
        <table class="lt"><tr><th>Người</th><th>Câu mẫu (chọn 1)</th></tr>
          <tr><td>A</td><td>${S('He is giving a cup of coffee to a customer.')} / ${S('He is working behind the counter.')}</td></tr>
          <tr><td>B</td><td>${S('A woman is taking her coffee.')} / ${S('A woman is standing at the counter.')}</td></tr>
          <tr><td>C</td><td>${S('A man is typing on a laptop.')} / ${S('A man is using a laptop.')}</td></tr>
          <tr><td>D</td><td>${S('A woman is holding a cup.')} / ${S('A woman is drinking coffee.')}</td></tr></table>
        ${sample('Cả đoạn (mẫu):', 'This is a picture of a café. I can see a barista and some customers. The barista is giving a cup of coffee to a woman. A man is typing on a laptop. There are some tables and chairs. In the background, there is a big menu.')}
        <h3>HW 6 · Picture K2</h3>
        ${sample('Cách 1:', 'This is a picture of an office. I can see three people. A woman is pointing at a chart. Two men are sitting at a table. There is a laptop on the table. In the background, there is a clock on the wall.')}
        ${sample('Cách 2:', 'This is a meeting room. I can see a woman and two men. The woman is giving a presentation. The men are listening to her. She is wearing a red top. In the background, there is a whiteboard.')}
        <h3>HW 7 · Picture K3 và K4</h3>
        ${sample('K3 · Cách 1:', 'This is a picture of a park. I can see three people and a dog. A woman is running. An old man is sitting on a bench. There are two big trees. In the background, there is a man with a dog.')}
        ${sample('K3 · Cách 2:', 'This is a park. I can see an old man. He is reading a newspaper on a bench. A woman is jogging on the path. She is wearing a red cap. In the background, there are some trees.')}
        ${sample('K4 · Cách 1:', 'This is a picture of a city street. I can see three people. They are waiting for the bus. There is a yellow bus on the street. One woman is looking at her phone. In the background, there are some tall buildings.')}
        ${sample('K4 · Cách 2:', 'This is a bus stop. I can see two men and a woman. They are standing near the bus stop. One man is holding a bag. A young man is wearing a backpack. In the background, there are some buildings.')}
        <h3>HW 8 · Photo I và Photo G</h3>
        ${sample('I · Cách 1:', 'This is a picture of a street. I can see a food truck. A woman is buying food. There is a man in the food truck. In the background, there are some buildings.')}
        ${sample('I · Cách 2:', 'This is a city street. I can see two men and a woman. The woman is talking to the man in the truck. She is wearing a yellow sweater. A man is walking near the truck.')}
        ${sample('G · Cách 1:', 'This is a picture of a room. I can see a woman. She is painting a picture. She is holding a brush. There is a big board in front of her.')}
        ${sample('G · Cách 2:', 'This is an art studio. I can see an artist. She is painting on a big board. She is wearing a light shirt. In the background, there is a lamp.')}` },
    ],
  },
};
