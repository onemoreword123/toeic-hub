// Lesson 5 — Speaking Q3–4 Describe a picture · Công thức 4 bước có vị trí · Học từ mới trên tranh
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-05/photo-${x}.jpg`;
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say.replace(/"/g, '&quot;')}"` : ''}>${w}</span>`;

const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w.replace(/\s*\(.*\)$/, ''), kind: 'note' })),
});
const photoBox = (list, cls = '') => `<div class="photos ${cls}">${list.map(([x, cap]) =>
  `<figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`;
const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
const say = (t) => S(t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), t.replace(/\*\*/g, ''));
const sample = (title, text) => `<div class="sample"><b>${title}</b> ${S('🔊', text.replace(/\*\*/g, ''))}<br>${say(text)}</div>`;
const two = (a, b) => `${sample('Cách 1:', a)}${sample('Cách 2:', b)}`;
const rec = (label, x, prompt) => ({ task_type: 'describe_picture', label, prompt, image: P(x) });
const c = (w) => `<b class="pat">${w}</b>`;
// Khung điền 4 bước: mỗi dòng là [số bước, câu có [[id]]]
const frameFill = (rows) => `<ol class="frame-fill">${rows.map(([p, t]) => `<li class="p${p}"><span class="tag">${p}</span> ${t}</li>`).join('')}</ol>`;
const KEYS = `<div class="kw4">
  <label>Giữa [[k1]]</label><label>Trái [[k2]]</label><label>Phải [[k3]]</label><label>Phía sau [[k4]]</label></div>`;
const ANSWER = '<p class="muted"><b>Câu trả lời của em</b> (viết lại sau khi nói):</p>';

// ---------------------------------------------------------------- từ vựng theo tranh
const R1 = [['sidewalk', '/ˈsaɪdwɔːk/'], ['tall', '/tɔːl/'], ['leash', '/liːʃ/']];
const T = {
  1: [['gym', '/dʒɪm/'], ['treadmill', '/ˈtredmɪl/'], ['exercise machine', '/ˈeksəsaɪz məˌʃiːn/'], ['tank top', '/ˈtæŋk tɒp/'], ['shorts', '/ʃɔːts/'], ['lights', '/laɪts/']],
  2: [['living room', '/ˈlɪvɪŋ ruːm/'], ['sofa', '/ˈsəʊfə/'], ['vacuuming', '/ˈvækjuːmɪŋ/'], ['coffee table', '/ˈkɒfi ˌteɪbl/'], ['rug', '/rʌɡ/']],
  3: [['field', '/fiːld/'], ['fly a kite', '/ˌflaɪ ə ˈkaɪt/'], ['kite', '/kaɪt/'], ['cloudy', '/ˈklaʊdi/']],
  4: [['reception area', '/rɪˈsepʃn ˌeəriə/'], ['front desk', '/ˌfrʌnt ˈdesk/'], ['guest', '/ɡest/'], ['keyboard', '/ˈkiːbɔːd/'], ['shoulder bag', '/ˈʃəʊldə bæɡ/']],
  5: [['laboratory (lab)', '/ləˈbɒrətri/'], ['scientist', '/ˈsaɪəntɪst/'], ['lab coat', '/ˈlæb kəʊt/'], ['clipboard', '/ˈklɪpbɔːd/'], ['machine', '/məˈʃiːn/']],
  6: [['construction site', '/kənˈstrʌkʃn saɪt/'], ['drill', '/drɪl/'], ['wood', '/wʊd/'], ['wheelbarrow', '/ˈwiːlbærəʊ/'], ['gloves', '/ɡlʌvz/']],
};
const Q3 = [['dentist', '/ˈdentɪst/'], ['dental office', '/ˈdentl ˌɒfɪs/'], ['screen', '/skriːn/'], ['X-ray', '/ˈeks reɪ/']];
const Q4 = [['flame', '/fleɪm/'], ['uniform', '/ˈjuːnɪfɔːm/'], ["chef's hat", '/ˌʃefs ˈhæt/'], ['ladle', '/ˈleɪdl/'], ['stainless steel', '/ˌsteɪnləs ˈstiːl/']];
const H1 = [['garden', '/ˈɡɑːdn/'], ['watering can', '/ˈwɔːtərɪŋ kæn/'], ['watering', '/ˈwɔːtərɪŋ/'], ['planting', '/ˈplɑːntɪŋ/'], ['wooden post', '/ˌwʊdn ˈpəʊst/'], ['soil', '/sɔɪl/']];
const H2 = [['beach', '/biːtʃ/'], ['sand', '/sænd/'], ['sea', '/siː/'], ['bucket', '/ˈbʌkɪt/'], ['digging', '/ˈdɪɡɪŋ/']];
const H3S = [['crosswalk', '/ˈkrɒswɔːk/'], ['cross the street', '/ˌkrɒs ðə ˈstriːt/'], ['traffic cone', '/ˈtræfɪk kəʊn/'], ['traffic light', '/ˈtræfɪk laɪt/'], ['apartment building', '/əˈpɑːtmənt ˌbɪldɪŋ/']];
const H4 = [['market', '/ˈmɑːkɪt/'], ['stall', '/stɔːl/'], ['watermelon', '/ˈwɔːtəmelən/'], ['tomatoes', '/təˈmɑːtəʊz/'], ['onions', '/ˈʌnjənz/']];
const H5 = [['café', '/ˈkæfeɪ/'], ['waiter', '/ˈweɪtə/'], ['tray', '/treɪ/'], ['carrying', '/ˈkæriɪŋ/'], ['face mask', '/ˈfeɪs mɑːsk/'], ['coffee cup', '/ˈkɒfi kʌp/']];

const SAMPLES = {
  3: ['This is a picture of a field. In the middle, a man is running. He is flying a kite. On the left, a woman is running. On the right, a girl in a green dress is running. In the background, there are many trees.',
    'This is a park. In the middle, I can see a man. He is wearing a white T-shirt. On the left, there is a kite in the sky. On the right, a little girl is smiling. In the background, there are some tall trees and some clouds.'],
  4: ['This is a picture of a reception area. On the left, a woman is sitting at the front desk. She is typing on a keyboard. On the right, a man is standing at the desk. He is talking to the woman. In the background, there is a TV on the wall.',
    'This is a reception area. In the middle, there is a long white desk with computers. On the left, a receptionist is working. On the right, a guest is standing. He has a shoulder bag. In the background, there is an orange chair.'],
  h2: ['This is a picture of a beach. On the left, a little girl is standing on the sand. On the right, two boys are playing in the sand. One boy is wearing a yellow cap. There is a blue bucket next to them. In the background, there is the sea.',
    'This is a beach. In the middle, a boy is digging in the sand. Next to him, another boy is playing. On the left, a girl is watching them. In the background, I can see the blue sea and the sky.'],
  6: ['This is a picture of a construction site. On the left, a worker is using a drill on a piece of wood. The worker is wearing a yellow hard hat and gloves. On the right, a man is pushing a wheelbarrow. In the background, there are some houses.',
    'This is a construction site. I can see two workers. On the left, one worker is making a hole in some wood. On the right, another worker is walking with a wheelbarrow. He is wearing a black T-shirt. In the background, there is a house with a red roof.'],
  h3: ['This is a picture of a city street. In the middle, two women are crossing the street. One woman has a backpack. On the left, there are some traffic cones. On the right, there is a traffic light. In the background, there are some tall apartment buildings.',
    'This is a street in a city. In the middle, some people are walking on the crosswalk. On the left, there are some orange cones on the road. On the right, there are some trees. In the background, there are some tall buildings.'],
  5: ['This is a picture of a lab. On the left, a woman is using a kind of machine. On the right, a man is holding a clipboard. They are wearing lab coats and face masks. In the background, there are some big windows.',
    'This is a laboratory. I can see two scientists. On the left, a woman is using something for looking at small things. On the right, a man is writing on a clipboard. There are some bottles on the table.'],
  h4: ['This is a picture of a market. In the middle, a woman in red is standing at a fruit stall. She is smiling. On the left, there are many watermelons and onions. On the right, there are some tomatoes. In the background, there are some buildings and a car.',
    'This is an outdoor market. In the middle, there is a big umbrella over a stall. A woman is selling fruit and vegetables. On the right, a man in a blue shirt is walking. In the background, there are some other people.'],
  h5: ['This is a picture of a café. On the left, a waiter is carrying a tray with coffee cups. He is wearing glasses, a face mask and an apron. On the right, a man in a green shirt is sitting at the table. In the background, two women are sitting and talking.',
    'This is a café. In the middle, there is a long wooden table. On the left, a waiter is serving coffee. On the right, a customer is wearing a face mask. In the background, there are some shelves.'],
  q3: ['This is a picture of a dental office. In the middle, there is a screen with an X-ray. On the left, a woman is looking at the screen. On the right, a dentist is pointing at the X-ray. He is wearing a face mask.',
    'This is a dental office. I can see a dentist and a patient. The dentist is pointing at the screen. The patient is looking at it. The dentist is wearing a face mask. In the background, there is a white wall.'],
  q4: ["This is a picture of a kitchen in a restaurant. On the left, a chef is cooking. There are big flames in his pan. He is wearing a white uniform and a chef's hat. On the right, another chef is working. In the background, there are some other chefs.",
    'This is a restaurant kitchen. I can see some chefs. On the left, a chef is cooking with a pan. There is a big fire in the pan. They are all wearing white uniforms. In the background, there are many ladles and pans.'],
};
const reveal = (k) => ({ revealLabel: '💡 Xem câu trả lời mẫu (nói xong mới mở)', reveal: two(...SAMPLES[k]) });
// Một tranh luyện tập: từ mới (ảnh bên cạnh) + bài nói (ảnh bên cạnh)
const PIC = (n) => (n === 5 ? 'lab' : `t${n}`);
const tranh = (n, title, cloze, extra = {}) => [
  { ...vocab(`t${n}v`, T[n], `Tranh ${n} · Từ mới: đọc theo IPA, ghi nghĩa, bấm ✓ Kiểm tra`), side: side(PIC(n), `PICTURE ${n}`) },
  { t: 'ex', id: `tranh${n}`, title, side: side(PIC(n), `PICTURE ${n}`), clozeKind: 'note', cloze, ungraded: true,
    speak: rec(`🎙 Nói Tranh ${n} (45 giây chuẩn bị · 30 giây nói)`, PIC(n), `Tranh ${n} — Describe the picture.`), ...extra },
];
const fourSteps = (pre) => frameFill([
  [1, `This is a picture of [[${pre}1]].`], [2, `In the middle, [[${pre}2]].`], [3, `On the left, [[${pre}3]].`],
  [3, `On the right, [[${pre}4]].`], [4, `In the background, [[${pre}5]].`]]);

export default {
  id: 'lesson-05',
  title: 'Lesson 5',
  skill: 'speaking',
  subtitle: 'Describe a picture (Q3–4) · Công thức 4 bước có vị trí · Học từ mới trên tranh',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <div class="rule"><b>Đề thi Q3–4:</b> mỗi câu 1 tranh. <b>45 giây chuẩn bị, 30 giây nói.</b></div>` },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Làm sao được 3 điểm?' },
    { t: 'html', html: `<table class="lt"><tr><th>Điểm</th><th>ETS mô tả (dịch)</th><th>Nghĩa là</th></tr>
        <tr><td><b>3</b></td><td>Tả được <b>những nét chính</b> của tranh; người nghe nhìn chung hiểu được.</td><td>Nói đúng <b>ở đâu, ai, đang làm gì, ở chỗ nào</b>. Câu ngắn, đúng là đủ.</td></tr>
        <tr><td><b>2</b></td><td>Liên quan đến tranh nhưng <b>có chỗ khó hiểu</b>.</td><td>Thiếu is/are, sai động từ, dừng lâu.</td></tr>
        <tr><td><b>1</b></td><td>Rất khó nói thành câu.</td><td>Chỉ nói từng từ rời.</td></tr></table>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div class="three">
          ${sample('✅ 3 điểm:', 'This is a picture of a classroom. In the middle, two students are doing an experiment. On the left, a girl is wearing safety glasses. On the right, there are some bottles on the table. In the background, there are some other students.')}
          <p class="score2"><b>⚠️ 2 điểm:</b> <i>This picture… science. Two student… they do experiment. Bottle on table.</i></p>
        </div></div>
      <p><i>Khác biệt: câu 3 điểm câu nào cũng có chủ ngữ + is/are, và nói rõ người, vật ở chỗ nào trong tranh.</i></p>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Công thức 4 bước có vị trí' },
    { t: 'html', html: `<div class="ex-split"><aside class="ex-side">${side('grid', 'BỨC TRANH CHIA 4 PHẦN')}</aside><div class="ex-main">
      <table class="lt frame4"><tr><th>Bước</th><th>Mẫu câu</th><th>Ví dụ (tranh Sample)</th></tr>
        <tr class="p1"><td><b>1. Ở đâu?</b></td><td>${c(S('This is a picture of a / an', 'This is a picture of'))} + nơi chốn. (Ngắn hơn: ${c(S('This is a / an', 'This is'))} + nơi chốn.)</td><td>${S('This is a picture of a classroom.')}</td></tr>
        <tr class="p2"><td><b>2. Ở giữa:</b> ai, đang làm gì?</td><td>${c(S('In the middle,'))} người + ${c('is / are + V-ing')}.</td><td>${S('In the middle, two students are doing an experiment.')}</td></tr>
        <tr class="p3"><td><b>3. Bên trái, bên phải:</b> chi tiết</td><td>${c(S('On the left,'))} … · ${c(S('On the right,'))} … + người + V-ing / ${c(S('there is / there are', 'there is. there are.'))} + đồ vật / ${c(S('is wearing'))} + trang phục.</td><td>${S('On the left, a girl is wearing safety glasses.')} ${S('On the right, there are some bottles.')}</td></tr>
        <tr class="p4"><td><b>4. Phía sau</b></td><td>${c(S('In the background, there is', 'In the background, there is'))} + a / an… · ${c(S('there are'))} + some / two…</td><td>${S('In the background, there are some other students.')}</td></tr></table>
      </div></div>
      <table class="lt"><tr><th>Cụm vị trí</th><th>IPA</th><th>Nghĩa</th></tr>
        <tr><td>${c(S('In the middle'))}</td><td class="muted">/ɪn ðə ˈmɪdl/</td><td>ở giữa</td></tr>
        <tr><td>${c(S('On the left'))}</td><td class="muted">/ɒn ðə ˈleft/</td><td>bên trái</td></tr>
        <tr><td>${c(S('On the right'))}</td><td class="muted">/ɒn ðə ˈraɪt/</td><td>bên phải</td></tr>
        <tr><td>${c(S('In the background'))}</td><td class="muted">/ɪn ðə ˈbækɡraʊnd/</td><td>phía sau</td></tr></table>
      <div class="rule"><b>4 điều cần nhớ:</b><ul>
        <li><b>Câu nào cũng có is / are.</b> Không nói "They doing…", phải nói "They <b>are</b> doing…".</li>
        <li><b>Trái / phải tính theo người nhìn tranh.</b> <b>in</b> the middle, <b>in</b> the background · <b>on</b> the left, <b>on</b> the right.</li>
        <li><b>Cụm vị trí đứng đầu câu</b>, nói xong ngừng một chút: <i>On the left, a man is…</i></li>
        <li><b>Không im lặng.</b> Hết ý thì nói thêm 1 câu There is / There are về một đồ vật bất kỳ.</li></ul></div>
      <p><b>45 giây chuẩn bị:</b> không viết câu. Mắt nhìn theo thứ tự <b>Giữa → Trái → Phải → Phía sau</b>, mỗi phần nghĩ 1 từ khóa.</p>` },
    { ...vocab('r1v', R1, 'Picture R1 · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra'), side: side('r1', 'PICTURE R1') },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Look at Picture R1. Complete the sentences with words from the box.', side: side('r1', 'PICTURE R1'),
      box: ['In the background', 'On the right', 'On the left', 'In the middle'],
      cloze: `<ol class="frame-fill">
        <li>(Số 1) [[1]], a man is waiting for the bus.</li>
        <li>(Số 2) [[2]], a woman is walking a dog.</li>
        <li>(Số 3) [[3]], two people are sitting at a table.</li>
        <li>(Số 4) [[4]], there are some tall buildings.</li></ol>
        <p class="muted">Sau khi điền, nói cả đoạn: <i>${S('This is a picture of a street.')}</i> + 4 câu trên.</p>`,
      speak: rec('🎙 Nói cả đoạn Picture R1', 'r1', 'Picture R1 — Describe the picture.') },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện với tranh: học từ mới trên tranh' },
    { t: 'html', html: '<p>Mỗi tranh: đọc từ mới theo IPA, rồi nói 4 bước ngay. Các tranh đi từ dễ đến khó: <b>đọc mẫu → điền từ → viết tiếp câu → từ khóa → nói như thi thật</b>.</p>' },
    ...tranh(1, 'Tranh 1 · Đọc to đoạn mẫu 2 lần.', `<div class="three">
        <p>${S('🔊 Nghe cả đoạn', 'This is a picture of a gym. In the middle, two men are running on treadmills. On the left, there is a big exercise machine. On the right, there are some more treadmills. The men are wearing tank tops and shorts. In the background, there are some windows and lights.')}</p>
        <p class="p1"><b>1.</b> ${S('This is a picture of a gym.')}</p>
        <p class="p2"><b>2.</b> ${S('In the middle, two men are running on treadmills.')}</p>
        <p class="p3"><b>3.</b> ${S('On the left, there is a big exercise machine.')} ${S('On the right, there are some more treadmills.')} ${S('The men are wearing tank tops and shorts.')}</p>
        <p class="p4"><b>4.</b> ${S('In the background, there are some windows and lights.')}</p></div>`),
    ...tranh(2, 'Tranh 2 · Điền từ vào chỗ trống, bấm ✓ Kiểm tra, rồi nói cả đoạn.', frameFill([
      [1, 'This is a picture of a [[1]].'],
      [2, '[[2a]], a man is sitting on a [[2b]]. He is using a laptop.'],
      [3, '[[3a]], a woman is [[3b]] the floor.'],
      [3, '[[4]], there are some plants.'],
      [4, 'In the background, there are many pictures on the [[5]].']]), { ungraded: false, clozeKind: 'blank' }),
    ...tranh(3, 'Tranh 3 · Viết tiếp mỗi câu, rồi nói 30 giây.', fourSteps('s'), reveal(3)),
    ...tranh(4, 'Tranh 4 · Viết 4 từ khóa theo vị trí, nói 30 giây, rồi viết lại.', `${KEYS}${ANSWER}[[a|free]]`, reveal(4)),
    { t: 'h2', text: 'Tranh 5 · Khi quên từ' },
    { t: 'html', html: `<p>Không biết tên một vật? <b>Đừng im lặng</b>, dùng 1 trong 3 cách.</p>
      <table class="lt"><tr><th>Cách</th><th>Ví dụ</th></tr>
        <tr><td>${c('a kind of')} + từ chung (machine, equipment…)</td><td>${S('She is using <b>a kind of machine</b>.', 'She is using a kind of machine.')}</td></tr>
        <tr><td>${c('something for')} + V-ing</td><td>${S('She is using <b>something for</b> looking at small things.', 'She is using something for looking at small things.')}</td></tr>
        <tr><td>${c('Bỏ qua, nói vật khác')} mình biết tên</td><td>${S('There are some bottles on the table.')}</td></tr></table>` },
    ...tranh(5, 'Tranh 5 · Nói 4 bước. Đến cái máy người phụ nữ đang dùng, nói "a kind of machine" hoặc "something for looking at small things". Rồi viết lại.', `${ANSWER}[[a|free]]`,
      { revealLabel: '💡 Xem câu trả lời mẫu và tên chính xác (nói xong mới mở)', reveal: `${two(...SAMPLES[5])}<p><b>Tên chính xác:</b> ${S('microscope')} /ˈmaɪkrəskəʊp/</p>` }),
    ...tranh(6, 'Tranh 6 · Nói như thi thật: 45 giây chuẩn bị (không viết), nói 30 giây, rồi viết lại.', `${ANSWER}[[a|free]]`, reveal(6)),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q3–4: Describe a picture' },
    { t: 'html', html: '<p>45 seconds to prepare, 30 seconds to speak for each picture. Nói xong, viết lại câu trả lời. Bấm 🎙 để thu âm như thi thật.</p>' },
    { ...vocab('q3v', Q3, 'Question 3 · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra'), side: side('c', 'QUESTION 3') },
    { t: 'ex', id: 'q3', title: 'Question 3 · Nói 30 giây, rồi viết lại.', ungraded: true, side: side('c', 'QUESTION 3'), clozeKind: 'free',
      cloze: `${ANSWER}[[a]]`, speak: rec('🎙 Thi thử Q3 (45 giây chuẩn bị · 30 giây nói)', 'c', 'Question 3 — Describe the picture.'),
      revealLabel: '💡 Xem câu trả lời mẫu (thi xong mới mở)', reveal: two(...SAMPLES.q3) },
    { ...vocab('q4v', Q4, 'Question 4 · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra'), side: side('d', 'QUESTION 4') },
    { t: 'ex', id: 'q4', title: 'Question 4 · Nói 30 giây, rồi viết lại.', ungraded: true, side: side('d', 'QUESTION 4'), clozeKind: 'free',
      cloze: `${ANSWER}[[a]]`, speak: rec('🎙 Thi thử Q4 (45 giây chuẩn bị · 30 giây nói)', 'd', 'Question 4 — Describe the picture.'),
      revealLabel: '💡 Xem câu trả lời mẫu (thi xong mới mở)', reveal: two(...SAMPLES.q4) },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 5 — Homework',
    blocks: [
      { t: 'html', html: '<p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>' },
      vocab('hv1', [...R1, ...Object.values(T).flat(), ...Q3, ...Q4],
        'HW 1. Viết nghĩa tiếng Việt cho tất cả từ mới trong bài (bấm ✓ Kiểm tra nghĩa). Đọc to mỗi từ 3 lần theo IPA. Học thuộc công thức 4 bước có vị trí.'),

      { t: 'h2', text: 'HW 2. Look at Picture H1. Complete the sentences.', for: ['hv2', 'hw2'] },
      { ...vocab('hv2', H1, 'Picture H1 · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra nghĩa'), side: side('h1', 'PICTURE H1') },
      { t: 'ex', id: 'hw2', title: 'Picture H1 · điền cụm vị trí.', side: side('h1', 'PICTURE H1'),
        box: ['On the right', 'In the background', 'In the middle', 'On the left'],
        cloze: `<ol class="frame-fill">
          <li>[[1]], a woman in a hat is watering the plants.</li>
          <li>[[2]], there is a wooden post.</li>
          <li>[[3]], another woman is planting flowers.</li>
          <li>[[4]], there are some trees and a green building.</li></ol>` },

      { t: 'h2', text: 'HW 3. Khi quên từ', for: ['hw3'] },
      { t: 'ex', id: 'hw3', title: 'HW 3. Nói 1 câu tả mỗi vật, KHÔNG dùng tên của nó. Dùng "a kind of…" hoặc "something for…". Thu âm, rồi viết lại.',
        ungraded: true, items: ['1. cái dập ghim', '2. máy bán hàng tự động', '3. cái thang', '4. máy chiếu'].map((q, i) => ({ id: String(i + 1), q, kind: 'note' })),
        speak: { task_type: 'respond_questions', label: '🎙 Thu âm HW 3 (4 câu)', prompt: 'HW 3 — Describe each thing without its name: 1. stapler · 2. vending machine · 3. ladder · 4. projector' } },

      { t: 'h2', text: 'HW 4. Look at Picture H2. Write the 4 steps, then record 30 seconds.', for: ['hv4', 'hw4'] },
      { ...vocab('hv4', H2, 'Picture H2 · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra nghĩa'), side: side('t5', 'PICTURE H2') },
      { t: 'ex', id: 'hw4', title: 'Picture H2 · điền công thức 4 bước có vị trí.', ungraded: true, side: side('t5', 'PICTURE H2'), clozeKind: 'note',
        cloze: fourSteps('s'), speak: rec('🎙 Thu âm Picture H2 (30 giây)', 't5', 'HW 4 — Picture H2. Describe the picture.') },

      { t: 'h2', text: 'HW 5. Pictures H3–H5. 45 seconds to prepare, 30 seconds to record. Then write what you said.', for: ['hv5a', 'hw5a', 'hv5b', 'hw5b', 'hv5c', 'hw5c'] },
      ...[['a', 't7', 'H3', H3S], ['b', 'h3', 'H4', H4], ['c', 'a', 'H5', H5]].flatMap(([k, x, l, words]) => [
        { ...vocab(`hv5${k}`, words, `Picture ${l} · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra nghĩa`), side: side(x, `PICTURE ${l}`) },
        { t: 'ex', id: `hw5${k}`, title: `Picture ${l} · nói 30 giây, rồi viết lại.`, ungraded: true, side: side(x, `PICTURE ${l}`), clozeKind: 'free',
          cloze: `${ANSWER}[[a]]`, speak: rec(`🎙 Thu âm Picture ${l} (45 giây chuẩn bị · 30 giây nói)`, x, `HW 5 — Picture ${l}. Describe the picture.`) },
      ]),

      { t: 'h2', text: 'HW 6. Làm lại Question 3 và Question 4 ở mục 3. Thu âm mỗi tranh 30 giây, rồi so sánh với câu trả lời mẫu.', for: ['hw6a', 'hw6b'] },
      { t: 'ex', id: 'hw6a', title: 'Question 3', ungraded: true, cloze: photoBox([['c', 'QUESTION 3']], 'big'),
        speak: rec('🎙 Thu âm lại Question 3', 'c', 'HW 6 — Question 3. Describe the picture.') },
      { t: 'ex', id: 'hw6b', title: 'Question 4', ungraded: true, cloze: photoBox([['d', 'QUESTION 4']], 'big'),
        speak: rec('🎙 Thu âm lại Question 4', 'd', 'HW 6 — Question 4. Describe the picture.') },

      { t: 'ex', id: 'hw7', title: 'HW 7. Nghe lại các bản thu và tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true, options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th></th><th>H2</th><th>H3</th><th>H4</th><th>H5</th><th>Q3</th><th>Q4</th></tr>${[
          'Bước 1: This is a picture of…', 'Bước 2: In the middle, … + is/are + V-ing', 'Bước 3: On the left, … · On the right, …',
          'Bước 4: In the background, there is / there are…', 'Câu nào cũng có is / are; không im lặng lâu; nói gần đủ 30 giây',
        ].map((r, i) => `<tr><td>${r}</td>${['h2', 'h3', 'h4', 'h5', 'q3', 'q4'].map((k) => `<td>[[${k}${i + 1}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Câu của em không cần giống hệt mẫu: chỉ cần đúng tranh, đúng vị trí, câu nào cũng có is/are và đi đủ 4 bước. Cả 2 cách đều đủ 3 điểm. Bấm vào câu để nghe.</i></p>
        <h3>HW 3 · Khi quên từ</h3>
        <table class="lt"><tr><th>Vật</th><th>Câu mẫu</th><th>Tên đúng</th></tr>
          <tr><td>1</td><td>${S("It's a small tool for putting papers together.")}</td><td>${S('stapler')}</td></tr>
          <tr><td>2</td><td>${S("It's a kind of machine for buying drinks.")}</td><td>${S('vending machine')}</td></tr>
          <tr><td>3</td><td>${S("It's something for climbing up.")}</td><td>${S('ladder')}</td></tr>
          <tr><td>4</td><td>${S("It's a kind of machine for showing pictures on a wall.")}</td><td>${S('projector')}</td></tr></table>
        <h3>HW 4 · H2 Bãi biển</h3>${two(...SAMPLES.h2)}
        <h3>HW 5 · H3 Đường phố</h3>${two(...SAMPLES.h3)}
        <h3>HW 5 · H4 Chợ</h3>${two(...SAMPLES.h4)}
        <h3>HW 5 · H5 Quán cà phê</h3>${two(...SAMPLES.h5)}
        <h3>HW 6 · Question 3 và Question 4</h3>${two(...SAMPLES.q3)}${two(...SAMPLES.q4)}` },
    ],
  },
};
