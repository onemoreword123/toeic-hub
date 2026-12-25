// Lesson 6 — Writing Q1–5 · Nối 2 ý: and, but, so, because (bản v3)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-06/photo-${x}.jpg`;
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say.replace(/"/g, '&quot;')}"` : ''}>${w}</span>`;
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));
const sentences = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'sentence' }));

const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w.replace(/\s*\(.*\)$/, ''), kind: 'note' })),
});
const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
// Ô viết câu kèm tranh (ảnh bên trái, từ cho sẵn + ô viết bên phải)
const pic = (photo, label, n, words, id) => `
  <div class="wpic"><figure><img src="${P(photo)}" alt="${label}" loading="lazy"><figcaption>${label}</figcaption></figure>
    <div><p class="wpic-q">${n ? `<b>${n}.</b> ` : ''}<span class="kw">${words}</span></p>[[${id}]]</div></div>`;
const list = (arr) => `<ul class="samples">${arr.map((t) => `<li>${S(t)}</li>`).join('')}</ul>`;
const c = (w) => `<b class="pat">${w}</b>`;

// ---------------------------------------------------------------- từ vựng
const T = {
  1: [['study', '/ˈstʌdi/'], ['together', '/təˈɡeðə/'], ['notes', '/nəʊts/']],
  2: [['sticky note', '/ˈstɪki nəʊt/'], ['monitor', '/ˈmɒnɪtə/'], ['no one', '/ˈnəʊ wʌn/']],
  3: [['snow', '/snəʊ/'], ['coat', '/kəʊt/'], ['scarf', '/skɑːf/'], ['warm', '/wɔːm/']],
  4: [['dark', '/dɑːk/'], ['lamp', '/læmp/'], ['turn on', '/ˌtɜːn ˈɒn/']],
  5: [['fried egg', '/ˌfraɪd ˈeɡ/'], ['toast', '/təʊst/'], ['plate', '/pleɪt/'], ['juice', '/dʒuːs/']],
  6: [['helmet', '/ˈhelmɪt/'], ['hard hat', '/ˈhɑːd hæt/'], ['worker', '/ˈwɜːkə/']],
  7: [['ticket', '/ˈtɪkɪt/'], ['counter', '/ˈkaʊntə/'], ['wait in line', '/ˌweɪt ɪn ˈlaɪn/']],
  8: [['bottle', '/ˈbɒtl/'], ['hot', '/hɒt/'], ['drink', '/drɪŋk/']],
  9: [['bookshop', '/ˈbʊkʃɒp/'], ['closed', '/kləʊzd/'], ['door', '/dɔː/']],
  10: [['flashlight', '/ˈflæʃlaɪt/'], ['street', '/striːt/'], ['night', '/naɪt/']],
};
const V1 = [['umbrella', '/ʌmˈbrelə/'], ['sunglasses', '/ˈsʌnɡlɑːsɪz/'], ['customer', '/ˈkʌstəmə/']];
const VX = [['coworker', '/ˈkəʊwɜːkə/'], ['get out of', '/ˌɡet ˈaʊt əv/'], ['plant', '/plɑːnt/'], ['shoe rack', '/ˈʃuː ræk/'], ['stool', '/stuːl/'], ['floor', '/flɔː/']];
const VH = [['bus shelter', '/ˈbʌs ˌʃeltə/'], ['under', '/ˈʌndə/'], ['raining', '/ˈreɪnɪŋ/'], ['café', '/ˈkæfeɪ/'], ['busy', '/ˈbɪzi/'], ['empty', '/ˈempti/'],
  ['walk a dog', '/ˌwɔːk ə ˈdɒɡ/'], ['phone', '/fəʊn/'], ['path', '/pɑːθ/'], ['snowman', '/ˈsnəʊmæn/'], ['make', '/meɪk/'], ['children', '/ˈtʃɪldrən/'],
  ['sunny', '/ˈsʌni/'], ['carry', '/ˈkæri/'], ['fan', '/fæn/'], ['weather', '/ˈweðə/']];

// Tranh 1–4: nối 2 câu
const JOIN = [
  [1, 'and', 'The students are sitting at a table.', 'They are studying together.'],
  [2, 'but', 'There are many sticky notes on the computer.', 'There is no one at the desk.'],
  [3, 'so', 'It is snowing.', 'The man is wearing a warm coat.'],
  [4, 'because', 'The woman is turning on the lamp.', 'It is dark.'],
];
// Tranh 5–10: 1 câu dùng cả 2 từ
const BOTH = [
  [5, 'egg / and', ['There is a fried egg and some toast on the plate.', 'A plate of eggs and toast is on the table.', 'There is a glass of juice and a plate of eggs on the table.']],
  [6, 'helmet / but', ['The man is holding a helmet, but he is not wearing it.', 'A worker has a yellow helmet, but he is not wearing it.']],
  [7, 'people / so', ['There are many people, so they are waiting in line.', 'There are a lot of people at the ticket counter, so they are waiting in line.']],
  [8, 'water / because', ['The man is drinking water because it is hot.', 'The man is drinking a bottle of water because it is very hot.']],
  [9, 'closed / but', ['The bookshop is closed, but a man is standing at the door.', 'There is a man in front of the bookshop, but it is closed.']],
  [10, 'dark / so', ['It is dark, so the man is using a flashlight.', 'The street is dark, so a man is holding a flashlight.']],
];
const HPICS = [['h1', 'H1', 'rain / because', 'bus shelter · under · raining'], ['h2', 'H2', 'table / but', 'café · busy · empty'],
  ['h3', 'H3', 'dog / and', 'walk a dog · phone · path'], ['h4', 'H4', 'snow / so', 'snowman · make · children'],
  ['h5', 'H5', 'umbrella / but', 'sunny · carry · raining'], ['h6', 'H6', 'hot / so', 'hot · fan · weather']];

export default {
  id: 'lesson-06',
  title: 'Lesson 6',
  skill: 'writing',
  subtitle: 'Write a sentence based on a picture (Q1–5) · Nối 2 ý: and, but, so, because',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <p><b>Hôm nay học theo thứ tự:</b> (0) câu mẫu → (1) bốn từ nối và 2 quy tắc → (2) luyện viết với 10 tranh → (3) làm đề.</p>` },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Câu mẫu' },
    { t: 'html', html: `<p>Trong đề Q1–5, câu 4 và câu 5 thường khó hơn: một trong hai từ đề cho hay là <b>từ nối</b>. Khi đó phải viết <b>1 câu có 2 ý</b>.</p>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div><p>Từ cho sẵn: <span class="kw">coffee / and</span></p>
          <p>Câu trả lời: ${S('A man is drinking coffee <b>and</b> typing on a laptop.', 'A man is drinking coffee and typing on a laptop.')}</p>
          <p class="muted">Ý 1: drinking coffee · <b>and</b> · Ý 2: typing on a laptop</p></div></div>
      <p><i>Câu vẫn là câu đơn giản của Bài 2 (S + is/are + V-ing). Từ nối chỉ giúp ghép thêm 1 ý nữa.</i></p>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Bốn từ nối và 2 quy tắc' },
    { t: 'html', html: `<p>Nhìn hình, đọc ví dụ. Mỗi từ nối cho biết <b>2 ý liên quan với nhau thế nào</b>.</p>
      <table class="lt preps"><tr><th>Hình</th><th>Từ nối</th><th>IPA</th><th>Nghĩa</th><th>Dùng khi</th><th>Ví dụ</th></tr>
        <tr><td><img src="${P('d1')}" alt="and" class="prep-img"></td><td>${c(S('and'))}</td><td class="muted">/ænd/</td><td>và</td><td>Thêm 1 ý <b>cùng chiều</b></td><td>${S('A woman is reading a book <b>and</b> drinking coffee.', 'A woman is reading a book and drinking coffee.')}</td></tr>
        <tr><td><img src="${P('d2')}" alt="but" class="prep-img"></td><td>${c(S('but'))}</td><td class="muted">/bʌt/</td><td>nhưng</td><td>2 ý <b>trái ngược</b></td><td>${S('The shop is open, <b>but</b> there are no customers.', 'The shop is open, but there are no customers.')}</td></tr>
        <tr><td><img src="${P('d3')}" alt="so" class="prep-img"></td><td>${c(S('so'))}</td><td class="muted">/səʊ/</td><td>nên, vì vậy</td><td><b>Lý do</b>, so <b>kết quả</b></td><td>${S('It is raining, <b>so</b> the man is using an umbrella.', 'It is raining, so the man is using an umbrella.')}</td></tr>
        <tr><td><img src="${P('d4')}" alt="because" class="prep-img"></td><td>${c(S('because'))}</td><td class="muted">/bɪˈkɒz/</td><td>vì</td><td><b>Kết quả</b> because <b>lý do</b></td><td>${S('The woman is wearing sunglasses <b>because</b> it is sunny.', 'The woman is wearing sunglasses because it is sunny.')}</td></tr></table>
      <p><b>Từ mới trong hình:</b></p>` },
    vocab('v1', V1),
    { t: 'html', html: `<h3>so và because: cùng 2 ý, đổi chỗ</h3>
      <table class="lt"><tr><th>Từ nối</th><th>Thứ tự</th><th>Ví dụ</th></tr>
        <tr><td>${c('so')}</td><td>Lý do → ${c('so')} → Kết quả</td><td>${S('It is raining, <b>so</b> the man is using an umbrella.', 'It is raining, so the man is using an umbrella.')}</td></tr>
        <tr><td>${c('because')}</td><td>Kết quả → ${c('because')} → Lý do</td><td>${S('The man is using an umbrella <b>because</b> it is raining.', 'The man is using an umbrella because it is raining.')}</td></tr></table>
      <div class="rule"><b>Mẹo nhớ:</b> lý do (trời mưa) luôn đứng ngay sau <b>because</b>. Kết quả (dùng ô) luôn đứng ngay sau <b>so</b>.</div>` },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Choose the correct word.',
      items: [
        ['I am hungry, ___ I am eating a sandwich.', ['and', 'so']],
        ['The store is big, ___ it is not busy.', ['so', 'but']],
        ['A woman is reading ___ drinking tea.', ['and', 'because']],
        ['It is cold, ___ the children are wearing hats.', ['so', 'because']],
        ['The woman is carrying an umbrella ___ it is raining.', ['so', 'because']],
        ['Two men ___ a woman are waiting for the bus.', ['and', 'but']],
      ].map(([q, options], i) => ({ id: String(i + 1), q: `${i + 1}. ${q}`, kind: 'select', options })) },
    { t: 'html', html: `<h3>2 quy tắc viết đúng</h3>
      <table class="lt"><tr><th>Quy tắc</th><th>Sai</th><th>Đúng</th></tr>
        <tr><td><b>1. Sau but, so, because phải có chủ ngữ + động từ</b></td><td class="bad-ex">He is using an umbrella because raining.</td><td>${S('He is using an umbrella because <b>it is</b> raining.', 'He is using an umbrella because it is raining.')}</td></tr>
        <tr><td><b>2. Dấu phẩy trước but và so</b> (because, and: không cần)</td><td class="bad-ex">It is raining so he is using an umbrella.</td><td>${S('It is raining<b>, so</b> he is using an umbrella.', 'It is raining, so he is using an umbrella.')}</td></tr></table>
      <p class="muted"><i><b>and</b> nối 2 hành động của cùng 1 người: không lặp lại chủ ngữ (She is reading and drinking coffee).
        Mẹo với <b>but</b>: …, but + S + is/are + <b>not</b> + V-ing (He is holding a hat, but he is not wearing it).</i></p>
      <div class="rule">Đề cho từ nào thì dùng từ đó, được đổi dạng: rain → raining, shoe → shoes. Chỉ viết điều nhìn thấy trong tranh. Không thấy lý do rõ ràng thì đừng dùng so / because cho ý đó.</div>` },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện viết với tranh' },
    { t: 'h2', text: 'Tranh 1–4: Nối 2 câu bằng từ trong ngoặc' },
    ...JOIN.map(([n, w, a, b]) => ({ ...vocab(`t${n}v`, T[n], `Tranh ${n} · (${w}) ${a} ${b} — Từ mới: ghi nghĩa, bấm ✓ Kiểm tra`), side: side(`t${n}`, `PICTURE ${n}`) })),
    { t: 'ex', id: 'tranh1-4', title: 'Tranh 1–4. Nối 2 câu bằng từ trong ngoặc. Viết thành 1 câu, rồi bấm ✓ Kiểm tra.', clozeKind: 'sentence',
      cloze: `<div class="wpics">${JOIN.map(([n, w, a, b]) => pic(`t${n}`, `PICTURE ${n}`, n, `(${w}) ${a} ${b}`, n)).join('')}</div>` },

    { t: 'h2', text: 'Tranh 5–10: Viết 1 câu, dùng cả 2 từ' },
    ...BOTH.flatMap(([n, words, samples]) => [
      { ...vocab(`t${n}v`, T[n], `Tranh ${n} · ${words} — Từ mới: ghi nghĩa, bấm ✓ Kiểm tra`), side: side(`t${n}`, `PICTURE ${n}`) },
      { t: 'ex', id: `tranh${n}`, title: `Tranh ${n} · Viết 1 câu dùng cả 2 từ: ${words}`, ungraded: true, clozeKind: 'free',
        cloze: pic(`t${n}`, `PICTURE ${n}`, '', words, 'a'),
        revealLabel: '💡 Xem câu mẫu (viết xong mới mở)', reveal: list(samples) },
    ]),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q1–5: Write a sentence based on a picture' },
    { t: 'html', html: '<p><b>Từ gợi ý:</b></p>' },
    vocab('vx', VX),
    { t: 'ex', id: 'test', title: 'Bài thi. Write ONE sentence for each picture. Use both words. Time: 8 minutes.', ungraded: true, clozeKind: 'free', timer: 480,
      cloze: `<div class="wpics">${[['x1', 'people / table'], ['x2', 'plant / table'], ['x3', 'woman / stool'], ['x4', 'car / and'], ['x5', 'shoes / but']]
        .map(([x, w], i) => pic(x, `PHOTO ${i + 1}`, i + 1, w, String(i + 1))).join('')}</div>`,
      revealLabel: '💡 Xem câu mẫu (làm xong mới mở)', reveal: `<ol>${[
        ['Some people are sitting at a table.', 'Some coworkers are having a meeting at a table.'],
        ['There is a plant on the table.', 'A small plant is on the table next to a cup.'],
        ['A woman is sitting on a stool.', 'A woman is sitting on a high stool and using a laptop.'],
        ['A woman is getting out of a car and holding a cup of coffee.', 'A woman is smiling and getting out of her car.'],
        ['There is a shoe rack, but some shoes are on the floor.', 'Most shoes are on the rack, but two shoes are on the floor.'],
      ].map((s) => `<li>${list(s)}</li>`).join('')}</ol>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 6 — Homework',
    blocks: [
      { t: 'html', html: '<p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>' },
      vocab('hv1', [...V1, ...Object.values(T).flat(), ...VX],
        'HW 1. Viết nghĩa tiếng Việt cho tất cả từ mới trong bài (bấm ✓ Kiểm tra nghĩa). Đọc to mỗi từ 3 lần theo IPA. Học thuộc bảng 4 từ nối ở mục 1.'),
      { t: 'ex', id: 'hw2', title: 'HW 2. Vocabulary. Complete the sentences with words from the box.',
        box: ['lamp', 'sunglasses', 'scarf', 'dark', 'umbrella', 'wait in line', 'sunny', 'turn on'],
        items: blanks([
          "1. It is very ___ today. Let's go to the beach.",
          '2. Take an ___ with you. It is going to rain.',
          "3. Please ___ the light. I can't see.",
          '4. It is cold. Wear a ___ around your neck.',
          '5. There are many people. We have to ___ for tickets.',
          '6. It is ___ in the room because the light is off.',
          '7. There is a small ___ on the desk next to the computer.',
          '8. The sun is very bright, so I am wearing my ___.',
        ]) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Write and, but, so or because.',
        items: blanks([
          '1. The bus is late, ___ we are taking a taxi.',
          '2. She is smiling ___ she got a new job.',
          '3. The laptop is old, ___ it works well.',
          '4. A man ___ his son are fishing.',
          '5. The road is wet ___ it rained last night.',
          '6. The café is small, ___ the coffee is very good.',
          '7. It is snowing, ___ the roads are closed.',
          '8. The waiter is pouring water ___ smiling.',
        ]) },
      { t: 'ex', id: 'hw4', title: 'HW 4. so ↔ because. Rewrite each sentence with the other word. Giữ nguyên nghĩa.',
        items: sentences([
          '1. It is raining, so the woman is using an umbrella.',
          '2. The man is wearing a scarf because it is cold.',
          '3. It is dark, so she is turning on the lamp.',
          '4. They are waiting in line because there are many people.',
        ]) },
      { t: 'ex', id: 'hw5', title: 'HW 5. Find the mistake. Write the correct sentence.',
        items: sentences([
          '1. She is wearing sunglasses because sunny.',
          '2. The store is closed but the man is waiting outside.',
          '3. It is snowing so, the children are wearing coats.',
          '4. The man is reading, and drinking coffee.',
          '5. There is a TV on the wall, but no one watching it.',
          '6. The man is wearing a hat so it is sunny.',
        ]) },
      { t: 'h2', text: 'HW 6. New pictures. Write ONE sentence for each picture. Use both words.', for: ['hv6', 'hw6'] },
      vocab('hv6', VH, 'Từ mới cho tranh H1–H6 · ghi nghĩa · bấm ✓ Kiểm tra nghĩa'),
      { t: 'ex', id: 'hw6', title: 'Pictures H1–H6 · write ONE sentence for each picture with both words.', ungraded: true, clozeKind: 'free',
        cloze: `<div class="wpics">${HPICS.map(([x, l, w, nw]) => pic(x, `PICTURE ${l}`, l, `${w}</span> <span class="muted small">Từ mới: ${nw}`, x)).join('')}</div>` },
      { t: 'ex', id: 'hw7', title: 'HW 7. Tự kiểm tra HW 6 (chọn Có hoặc Chưa).', ungraded: true, options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th>Câu</th><th>Đủ 2 từ?</th><th>Sau từ nối có chủ ngữ + động từ?</th><th>Dấu phẩy đúng?</th><th>Viết hoa + dấu chấm?</th><th>Đúng tranh?</th></tr>${
          ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'].map((h) => `<tr><td><b>${h}</b></td>${[1, 2, 3, 4, 5].map((k) => `<td>[[${h.toLowerCase()}c${k}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu · HW 6</h2>
        <p class="muted"><i>Bài viết HW 6 có nhiều câu đúng: câu của em không cần giống hệt, chỉ cần đủ 2 từ, đúng ngữ pháp và đúng tranh. Bấm vào câu để nghe.</i></p>
        <table class="lt"><tr><th>Tranh · Từ</th><th>Câu đúng (chọn 1 cách)</th></tr>${[
          ['H1 · rain / because', ['The people are standing under the bus shelter because it is raining.', 'Three people are waiting under the bus shelter because it is raining.']],
          ['H2 · table / but', ['The café is busy, but one table is empty.', 'Many people are sitting at tables, but one table is empty.']],
          ['H3 · dog / and', ['A woman is walking a dog and talking on the phone.', 'A woman and a dog are walking in a park.']],
          ['H4 · snow / so', ['It is snowing, so the children are making a snowman.', 'There is a lot of snow, so two children are making a snowman.']],
          ['H5 · umbrella / but', ['The man is holding an umbrella, but it is not raining.', 'It is sunny, but the man is carrying an umbrella.']],
          ['H6 · hot / so', ['It is hot, so the woman is using a fan.', 'The weather is hot, so the woman is using a red fan.']],
        ].map(([t, s]) => `<tr><td><b>${t}</b></td><td>${list(s)}</td></tr>`).join('')}</table>
        <h3>Câu sai thường gặp (đừng viết như thế này)</h3>
        <table class="lt"><tr><th>Câu sai</th><th>Vì sao sai?</th></tr>
          <tr><td class="bad-ex">The woman is using a fan because hot.</td><td>Sau because thiếu chủ ngữ + động từ → because <b>it is</b> hot</td></tr>
          <tr><td class="bad-ex">It is hot so the woman is using a fan.</td><td>Thiếu dấu phẩy trước so → hot<b>, so</b></td></tr>
          <tr><td class="bad-ex">The woman is using a fan so it is hot.</td><td>Sai nghĩa: nóng là <b>lý do</b> → because it is hot / It is hot, so…</td></tr>
          <tr><td class="bad-ex">It is sunny, but a man an umbrella.</td><td>Ý 2 chưa có động từ → but a man <b>is carrying</b> an umbrella</td></tr></table>` },
    ],
  },
};
