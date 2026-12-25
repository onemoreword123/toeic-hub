// Lesson 6 — Writing Q1–5 · Từ nối, động từ cho đồ vật và trạng thái, tự kiểm lỗi (bản hoàn chỉnh)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-06/photo-${x}.jpg`;
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say.replace(/"/g, '&quot;')}"` : ''}>${w}</span>`;
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));
const sentences = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'sentence' }));
const c = (w) => `<b class="pat">${w}</b>`;
const say = (t) => S(t.replace(/\*\*(.+?)\*\*/g, '<b class="pat">$1</b>'), t.replace(/\*\*/g, ''));

const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w.replace(/\s*\(.*\)$/, '').replace(' / ', ', '), kind: 'note' })),
});
const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
// Ô viết câu kèm tranh (ảnh bên trái, từ cho sẵn + ô viết bên phải)
const pic = (photo, label, n, words, id) => `
  <div class="wpic"><figure><img src="${P(photo)}" alt="${label}" loading="lazy"><figcaption>${label}</figcaption></figure>
    <div><p class="wpic-q">${n ? `<b>${n}.</b> ` : ''}<span class="kw">${words}</span></p>[[${id}]]</div></div>`;
const list = (arr) => `<ul class="samples">${arr.map((t) => `<li>${S(t)}</li>`).join('')}</ul>`;

// ---------------------------------------------------------------- từ vựng
const V3 = [['parked', '/pɑːkt/'], ['arranged', '/əˈreɪndʒd/'], ['stacked', '/stækt/'], ['lined up', '/ˌlaɪnd ˈʌp/'], ['displayed', '/dɪˈspleɪd/'],
  ['filled with', '/ˈfɪld wɪð/'], ['placed', '/pleɪst/'], ['covered with', '/ˈkʌvəd wɪð/'], ['hung (hang)', '/hʌŋ/'], ['closed / open', '/kləʊzd/ · /ˈəʊpən/']];
const T = {
  1: [['in a row', '/ɪn ə ˈrəʊ/'], ['parking lot', '/ˈpɑːkɪŋ lɒt/'], ['puddle', '/ˈpʌdl/']],
  2: [['beanie', '/ˈbiːni/'], ['sunglasses', '/ˈsʌnɡlɑːsɪz/'], ['turtleneck', '/ˈtɜːtlnek/']],
  3: [['tired', '/ˈtaɪəd/'], ['rub his eyes', '/ˌrʌb ɪz ˈaɪz/'], ['brick wall', '/ˌbrɪk ˈwɔːl/']],
  4: [['frame', '/freɪm/'], ['lampshade', '/ˈlæmpʃeɪd/'], ['black-and-white', '/ˌblæk ən ˈwaɪt/']],
  5: [['refrigerator', '/rɪˈfrɪdʒəreɪtə/'], ['lime', '/laɪm/'], ['carrot', '/ˈkærət/']],
  6: [['florist', '/ˈflɒrɪst/'], ['basket', '/ˈbɑːskɪt/'], ['vase', '/vɑːz/']],
  7: [['elderly', '/ˈeldəli/'], ['newspaper', '/ˈnjuːzpeɪpə/'], ['beard', '/bɪəd/']],
  8: [['paper cup', '/ˌpeɪpə ˈkʌp/'], ['puppy', '/ˈpʌpi/'], ['lawn', '/lɔːn/']],
};
const VX = [['upside down', '/ˌʌpsaɪd ˈdaʊn/'], ['van', '/væn/'], ['tablecloth', '/ˈteɪblklɒθ/'], ['shop door', '/ˌʃɒp ˈdɔː/'], ['price tag', '/ˈpraɪs tæɡ/'], ['rope', '/rəʊp/']];
const H = {
  1: ['cars / park', [['pedestrian', '/pəˈdestriən/'], ['wet', '/wet/'], ['headlight', '/ˈhedlaɪt/']],
    ['Some cars are parked on the street.', 'Many cars are parked in a row, and some people are walking.']],
  2: ['gloves / and', [['window cleaner', '/ˈwɪndəʊ ˌkliːnə/'], ['wipe', '/waɪp/'], ['squeegee', '/ˈskwiːdʒiː/']],
    ['A man is wearing gloves and cleaning a window.']],
  3: ['plates / stack', [['bowl', '/bəʊl/'], ['wooden tray', '/ˌwʊdn ˈtreɪ/'], ['on top', '/ɒn ˈtɒp/']],
    ['Some plates are stacked on a wooden tray.', 'Some plates are stacked, and a bowl is placed on top.']],
  4: ['ladder / place', [['paint roller', '/ˈpeɪnt ˌrəʊlə/'], ['stepladder', '/ˈsteplædə/'], ['paint tray', '/ˈpeɪnt treɪ/']],
    ['A ladder is placed in the room.', 'A ladder is placed near the window, and a man is painting the wall.']],
  5: ['crate / fill', [['awning', '/ˈɔːnɪŋ/'], ['crate', '/kreɪt/'], ['produce', '/ˈprɒdjuːs/']],
    ['The crates are filled with fruit and vegetables.']],
  6: ['guitar case / open', [['guitar case', '/ɡɪˈtɑː keɪs/'], ['coin', '/kɔɪn/'], ['busker', '/ˈbʌskə/']],
    ['A guitar case is open on the ground.', 'A man is playing the guitar, and his guitar case is open.']],
};

// Tranh 1–3: tìm lỗi, viết lại câu đúng (có chấm)
const FIX = [[1, 'Some cars are parking in a row.'], [2, 'The woman is having some shopping bags.'], [3, 'The man is rubbing his eyes, so he is tired.']];
// Tranh 4–8: 1 câu, dùng cả 2 từ
const BOTH = [
  [4, 'picture / hang', ['Four pictures are hung on the wall.', 'Some black-and-white pictures are hanging on the wall.']],
  [5, 'refrigerator / fill', ['The refrigerator is filled with fruit and vegetables.']],
  [6, 'store / sell', ['The store sells flowers.', 'The store sells flowers, and a woman is holding a basket.']],
  [7, 'man / and', ['An elderly man is sitting on a bench and reading a newspaper.']],
  [8, 'dog / but', ['The people are sitting on the grass, but the dog is standing.', 'Four people are having a picnic, but the dog is walking away.']],
];
const TEST = [
  ['chairs / place', ['Some chairs are placed on the tables.', 'Some chairs are placed upside down on the tables.']],
  ['fruit / display', ['Some fruit is displayed in green boxes.', 'Different kinds of fruit are displayed with price tags.']],
  ['boxes / stack', ['Many boxes are stacked next to the van.', 'Some boxes are stacked, and two people are loading the van.']],
  ['sign / closed', ['The sign says that the store is closed.', 'A "Closed" sign is hung on the door.']],
  ['children / and', ['Three children are smiling, and one girl is sitting on a swing.', 'Two girls are holding the ropes, and one girl is on the swing.']],
];
const CHECK = [
  'Có đủ cả 2 từ đề cho không? (được đổi dạng: park → parked, have → has)',
  'Người đang làm → is/are + V-ing. Đồ vật đứng yên → is/are + V3. have / look / sell / say → has / looks / sells / says.',
  'Có từ nối: mỗi vế đủ chủ ngữ + động từ? so (kết quả) / because (lý do) đúng chiều?',
  'is / are có hợp với chủ ngữ không? (1 → is, nhiều → are)',
  'Có a / the, viết hoa chữ đầu, dấu chấm cuối câu chưa?',
];
const checklist = `<table class="lt"><tr><th></th><th>Bảng kiểm lỗi: đọc lại câu, kiểm 5 điểm</th></tr>${CHECK.map((r, i) => `<tr><td><b>${i + 1}</b></td><td>${r}</td></tr>`).join('')}</table>`;

export default {
  id: 'lesson-06',
  title: 'Lesson 6',
  skill: 'writing',
  blocks: [
    { t: 'html', html: '<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>' },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Ba lỗi hay gặp' },
    { t: 'html', html: `<p>Em đã viết tốt câu tả người đang làm gì: ${S('A man is carrying a box.')} Q1–5 còn hay cho <b>từ nối</b> (and, but, so, because), <b>tranh đồ vật đứng yên</b>, hoặc từ như <b>have, look</b>. Đây là 3 lỗi hay gặp nhất:</p>
      <table class="lt"><tr><th>Câu sai</th><th>Câu đúng</th><th>Học ở</th></tr>
        <tr><td class="bad-ex">The man is tired, because he is rubbing his eyes.</td><td>${say('The man is rubbing his eyes **because he is tired**.')}</td><td>1a</td></tr>
        <tr><td class="bad-ex">Some cars are parking in a row.</td><td>${say('Some cars **are parked** in a row.')}</td><td>1b</td></tr>
        <tr><td class="bad-ex">The woman is having some bags.</td><td>${say('The woman **has** some bags.')}</td><td>1c</td></tr></table>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Kiến thức' },
    { t: 'h2', text: '1a. Đề cho từ nối: and, but, so, because' },
    { t: 'html', html: `<p>Từ nối ghép 2 câu. <b>Mỗi vế phải có chủ ngữ + động từ riêng.</b></p>
      <table class="lt"><tr><th>Từ nối</th><th>Dùng khi</th><th>Ví dụ</th></tr>
        <tr><td>${c(S('and'))}</td><td>thêm 1 việc nữa</td><td>${say('A man is sitting on a bench **and** reading a newspaper.')}</td></tr>
        <tr><td>${c(S('but'))}</td><td>2 ý trái ngược</td><td>${say('The store is open, **but** there are no customers.')}</td></tr>
        <tr><td>${c(S('so'))}</td><td>vế sau là <b>kết quả</b></td><td>${say('It is raining, **so** she has an umbrella.')}</td></tr>
        <tr><td>${c(S('because'))}</td><td>vế sau là <b>lý do</b></td><td>${say('She has an umbrella **because** it is raining.')}</td></tr></table>
      <div class="rule"><b>Mẹo so / because:</b> so → "nên…", because → "vì…". Viết xong, đọc lại bằng tiếng Việt: "Trời mưa, nên cô ấy cầm ô" (đúng) · "Trời mưa, vì cô ấy cầm ô" (sai).</div>` },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Write so or because.',
      items: ['The man is tired, ___ he is rubbing his eyes.', 'The children are smiling ___ they are playing on a swing.',
        'The store is closed, ___ there are no customers.', 'Some people are wearing coats ___ it is cold.']
        .map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q}`, kind: 'select', options: ['so', 'because'] })) },

    { t: 'h2', text: '1b. Đồ vật đứng yên: is / are + V3' },
    { t: 'html', html: `<p><b>Hỏi:</b> trong tranh có ai <b>đang làm</b> việc đó không?</p>
      <table class="lt"><tr><th></th><th>Công thức</th><th>Ví dụ</th></tr>
        <tr><td>Có người đang làm</td><td>${c('Người + is/are + V-ing')}</td><td>${say('A man **is parking** his car.')}</td></tr>
        <tr><td>Không ai làm, đồ vật đã ở trạng thái đó</td><td>${c('Đồ vật + is/are + V3')}</td><td>${say('Some cars **are parked** in a row.')}</td></tr></table>
      <p><b>10 cụm hay gặp nhất</b> (học thuộc như cụm từ):</p>` },
    vocab('v3', V3, '10 cụm V3 · ghi nghĩa · bấm 🔊 để nghe · bấm ✓ Kiểm tra'),
    { t: 'html', html: '<div class="rule">Không viết "<b>is being parked</b>" nếu trong tranh không có người đang đỗ xe. "being" = có người đang làm việc đó ngay lúc này. Riêng <b>hang</b>: "are hung" và "are hanging" đều đúng.</div>' },
    { t: 'ex', id: 'ex2', title: 'Exercise 2. V-ing or V3? Write the correct form.',
      items: blanks(['1. Some cars ___ (park) in a parking lot.', '2. A man ___ (park) his car.', '3. The shelves ___ (fill) with books.',
        '4. A woman ___ (fill) a glass with water.', '5. Some boxes ___ (stack) next to the door.', '6. Two workers ___ (stack) boxes.']) },

    { t: 'h2', text: '1c. have, look, sell, say: KHÔNG dùng V-ing' },
    { t: 'html', html: `<table class="lt"><tr><th>Động từ</th><th>Nghĩa trong tả tranh</th><th>Câu đúng</th><th>Đừng viết</th></tr>
        <tr><td>${c(S('have'))}</td><td>có, cầm theo</td><td>${say('The woman **has** a bag.')}</td><td class="bad-ex">is having a bag</td></tr>
        <tr><td>${c(S('look'))} + tính từ</td><td>trông (mệt, vui…)</td><td>${say('The man **looks** tired.')}</td><td class="bad-ex">is looking tired</td></tr>
        <tr><td>${c(S('sell'))}</td><td>(cửa hàng) bán</td><td>${say('The store **sells** flowers.')}</td><td class="bad-ex">is selling flowers</td></tr>
        <tr><td>${c(S('say'))}</td><td>(biển) ghi</td><td>${say('The sign **says** "Closed."')}</td><td class="bad-ex">is saying</td></tr></table>
      <div class="rule"><b>look + tính từ</b> (trông) → ${say('looks tired')}; <b>look at</b> (nhìn) là hành động → ${say('is looking at the screen')}.</div>` },
    { t: 'ex', id: 'ex3', title: 'Exercise 3. Write the correct form.',
      items: blanks(['1. The woman ___ (have) a red bag.', '2. The store ___ (sell) fresh fruit.', '3. The children ___ (look) happy.', '4. The man ___ (look) at his phone.']) },
    { t: 'html', html: checklist },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Luyện viết với tranh' },
    { t: 'h2', text: 'Tranh 1–3: Tìm lỗi trong câu, viết lại câu đúng' },
    ...FIX.map(([n, wrong]) => ({ ...vocab(`t${n}v`, T[n], `Tranh ${n} · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra`), side: side(`t${n}`, `PICTURE ${n}`) })),
    { t: 'ex', id: 'tranh1-3', title: 'Tranh 1–3. Câu dưới mỗi tranh có lỗi. Viết lại câu đúng, rồi bấm ✓ Kiểm tra.', clozeKind: 'sentence',
      cloze: `<div class="wpics">${FIX.map(([n, wrong]) => pic(`t${n}`, `PICTURE ${n}`, n, `<s>${wrong}</s>`, n)).join('')}</div>` },

    { t: 'h2', text: 'Tranh 4–8: Viết 1 câu, dùng cả 2 từ' },
    ...BOTH.flatMap(([n, words, samples]) => [
      { ...vocab(`t${n}v`, T[n], `Tranh ${n} · ${words} — Từ mới: ghi nghĩa, bấm ✓ Kiểm tra`), side: side(`t${n}`, `PICTURE ${n}`) },
      { t: 'ex', id: `tranh${n}`, title: `Tranh ${n} · Viết 1 câu dùng cả 2 từ: ${words}`, ungraded: true, clozeKind: 'free',
        cloze: pic(`t${n}`, `PICTURE ${n}`, '', words, 'a'),
        revealLabel: '💡 Xem câu mẫu (viết xong mới mở)', reveal: list(samples) },
    ]),

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. TOEIC Q1–5: Write a sentence based on a picture' },
    vocab('vx', VX, 'Từ gợi ý · ghi nghĩa · bấm 🔊 để nghe · bấm ✓ Kiểm tra'),
    { t: 'ex', id: 'test', title: 'Bài thi. Write ONE sentence for each picture. Use both words. Time: 8 minutes.', ungraded: true, clozeKind: 'free', timer: 480,
      intro: 'Có tranh cần V-ing, có tranh cần V3, says hoặc từ nối. Viết xong, dùng bảng kiểm lỗi để đọc lại.',
      cloze: `<div class="wpics">${TEST.map(([w], i) => pic(`p${i + 1}`, `PHOTO ${i + 1}`, i + 1, w, String(i + 1))).join('')}</div>`,
      revealLabel: '💡 Xem câu mẫu (làm xong mới mở)', reveal: `<ol>${TEST.map(([, s]) => `<li>${list(s)}</li>`).join('')}</ol>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 6 — Homework',
    blocks: [
      { t: 'html', html: '<p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>' },
      vocab('hv1', [...V3, ...Object.values(T).flat(), ...VX],
        'HW 1. Viết nghĩa tiếng Việt cho tất cả từ mới trong bài (bấm ✓ Kiểm tra nghĩa). Đọc to mỗi từ 3 lần theo IPA. Học thuộc 10 cụm V3, 4 động từ have / look / sell / say và cách dùng so / because.'),
      { t: 'ex', id: 'hw2', title: 'HW 2. Write the correct form or the correct word.',
        items: blanks(['1. Some books ___ (arrange) on the shelf.', '2. A woman ___ (arrange) some flowers.', '3. The bakery ___ (sell) bread and cakes.',
          '4. Some pictures ___ (hang) on the wall.', '5. The street ___ (cover) with snow.', '6. The workers ___ (look) busy.',
          '7. The road is wet ___ (so / because) it is raining.', '8. The girl is hungry, ___ (so / because) she is eating a sandwich.']) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Find the mistake. Write the correct sentence.',
        items: sentences(['1. Some cars are parking on the street.', '2. The man is looking tired.', '3. The shelves is filled with books.',
          '4. Some plates are stack on the table.', '5. She is wearing a coat, because it is cold.', '6. A man is sitting on a bench and read a book.']) },

      { t: 'h2', text: 'HW 4. New pictures. Write ONE sentence for each picture. Use both words. Then check with the 5-point checklist.',
        for: Object.keys(H).flatMap((n) => [`h${n}v`, `hw4h${n}`]) },
      ...Object.entries(H).flatMap(([n, [words, nw]]) => [
        { ...vocab(`h${n}v`, nw, `H${n} · ${words} — Từ mới: ghi nghĩa, bấm ✓ Kiểm tra nghĩa`), side: side(`h${n}`, `PICTURE H${n}`) },
        { t: 'ex', id: `hw4h${n}`, title: `H${n} · Viết 1 câu dùng cả 2 từ: ${words}`, ungraded: true, clozeKind: 'free',
          cloze: pic(`h${n}`, `PICTURE H${n}`, '', words, 'a') },
      ]),
      { t: 'html', html: checklist },
      { t: 'ex', id: 'hw5', title: 'HW 5. Tự kiểm tra HW 4 (chọn Có hoặc Chưa).', ungraded: true, options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th>Câu</th><th>Đủ 2 từ?</th><th>V-ing / V3 / has, looks đúng?</th><th>Từ nối: 2 vế đủ S + V?</th><th>is / are hợp chủ ngữ?</th><th>a / the, viết hoa, dấu chấm?</th></tr>${
          Object.keys(H).map((n) => `<tr><td><b>H${n}</b></td>${[1, 2, 3, 4, 5].map((k) => `<td>[[h${n}c${k}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu · HW 4</h2>
        <p class="muted"><i>Câu của em không cần giống hệt: chỉ cần đủ 2 từ, đúng ngữ pháp và đúng tranh. Bấm vào câu để nghe.</i></p>
        <table class="lt"><tr><th>Tranh · Từ</th><th>Câu đúng (chọn 1 cách)</th></tr>${
          Object.entries(H).map(([n, [w, , s]]) => `<tr><td><b>H${n} · ${w}</b></td><td>${list(s)}</td></tr>`).join('')}</table>
        <h3>Câu sai thường gặp (đừng viết như thế này)</h3>
        <table class="lt"><tr><th>Câu sai</th><th>Vì sao sai?</th></tr>
          <tr><td class="bad-ex">Some cars are being parked.</td><td>Không có ai đang đỗ xe → <b>are parked</b></td></tr>
          <tr><td class="bad-ex">The woman is having a bag.</td><td>have = có → <b>has</b></td></tr>
          <tr><td class="bad-ex">It is raining, because she has an umbrella.</td><td>Ngược chiều → <b>so</b> she has an umbrella</td></tr>
          <tr><td class="bad-ex">A man is sitting and read a book.</td><td>Sau and vẫn là V-ing → <b>reading</b></td></tr></table>` },
    ],
  },
};
