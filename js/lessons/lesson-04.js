// Lesson 4 — Writing Q1–5 · Giới từ chỉ vị trí · Danh từ số nhiều & không đếm được · There is / There are (bản v2)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-04/photo-${x}.jpg`;
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say}"` : ''}>${w}</span>`;
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));

const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w.replace(/\s*\(.*\)$/, ''), kind: 'note' })),
});

// Ô viết câu kèm tranh (Ex 9, Ex 10, HW 6)
const pic = (photo, label, n, words, id) => `
  <div class="wpic"><figure><img src="${P(photo)}" alt="Photo ${label}" loading="lazy">
    <figcaption>PHOTO ${label}</figcaption></figure>
    <div><p class="wpic-q">${n ? `<b>${n}.</b> ` : ''}<span class="kw">${words}</span></p>[[${id}]]</div></div>`;
// Ảnh A–D đặt cạnh câu hỏi Ex 3, Ex 4 (khỏi phải cuộn lên tìm ảnh)
const SIDE_AD = () => `<div class="photos side-photos">${[['sa', 'A'], ['sb', 'B'], ['sc1', 'C1'], ['sc2', 'C2'], ['sd1', 'D1'], ['sd2', 'D2']].map(([x, cap]) =>
  `<figure><img src="${P(x)}" alt="Photo ${cap}" loading="lazy"><figcaption>PHOTO ${cap}</figcaption></figure>`).join('')}</div><p class="muted small">Bấm ảnh để phóng to</p>`;
const photoBox = (list) => `<div class="photos">${list.map(([x, cap]) =>
  `<figure><img src="${P(x)}" alt="Photo ${cap}" loading="lazy"><figcaption>PHOTO ${cap}</figcaption></figure>`).join('')}</div>`;

// ---------------------------------------------------------------- từ vựng
const PREPS = [['pa', 'in', '/ɪn/', 'The ball is <b>in</b> the box.'], ['pb', 'on', '/ɒn/', 'The ball is <b>on</b> the box.'],
  ['pc', 'under', '/ˈʌndə/', 'The ball is <b>under</b> the table.'], ['pd', 'above', '/əˈbʌv/', 'The ball is <b>above</b> the box.'],
  ['pe', 'next to', '/ˈnekst tə/', 'The ball is <b>next to</b> the box.'], ['pf', 'behind', '/bɪˈhaɪnd/', 'The ball is <b>behind</b> the box.'],
  ['pg', 'in front of', '/ɪn ˈfrʌnt əv/', 'The ball is <b>in front of</b> the box.'], ['ph', 'between', '/bɪˈtwiːn/', 'The ball is <b>between</b> the boxes.'],
  ['pi', 'across from', '/əˈkrɒs frəm/', 'The bank is <b>across from</b> the café.'], ['pj', 'at', '/æt/', 'A man is standing <b>at</b> the bus stop.']];
const VA = [['coworker', '/ˈkəʊwɜːkə/'], ['document', '/ˈdɒkjumənt/'], ['folder', '/ˈfəʊldə/'],
  ['mailbox', '/ˈmeɪlbɒks/'], ['sort (mail)', '/sɔːt/'], ['cabinet', '/ˈkæbɪnət/']];
const VB = [['vendor', '/ˈvendə/'], ['groceries', '/ˈɡrəʊsəriz/'], ['scale', '/skeɪl/'],
  ['pay for', '/ˈpeɪ fə/'], ['fruit stand', '/ˈfruːt stænd/'], ['change (n.)', '/tʃeɪndʒ/']];
const VC = [['apron', '/ˈeɪprən/'], ['pan', '/pæn/'], ['stove', '/stəʊv/'], ['pour', '/pɔː/'], ['baker', '/ˈbeɪkə/'], ['tray', '/treɪ/']];
const VD = [['picnic', '/ˈpɪknɪk/'], ['grass', '/ɡrɑːs/'], ['path', '/pɑːθ/'],
  ['side by side', '/ˌsaɪd baɪ ˈsaɪd/'], ['office building', '/ˈɒfɪs ˌbɪldɪŋ/'], ['river', '/ˈrɪvə/']];
const VE = [['shelf (shelves)', '/ʃelf/ /ʃelvz/'], ['counter', '/ˈkaʊntə/'], ['wall', '/wɔːl/'], ['picture frame', '/ˈpɪktʃə freɪm/'],
  ['vase', '/vɑːz/'], ['closet', '/ˈklɒzɪt/'], ['clothes', '/kləʊðz/'], ['hang', '/hæŋ/'], ['shopping cart', '/ˈʃɒpɪŋ kɑːt/'],
  ['chef', '/ʃef/'], ['window', '/ˈwɪndəʊ/'], ['armchair', '/ˈɑːmtʃeə/'], ['whiteboard', '/ˈwaɪtbɔːd/'], ['desk', '/desk/']];
const VU = [['furniture', '/ˈfɜːnɪtʃə/'], ['equipment', '/ɪˈkwɪpmənt/'], ['information', '/ˌɪnfəˈmeɪʃn/'], ['luggage', '/ˈlʌɡɪdʒ/'],
  ['traffic', '/ˈtræfɪk/'], ['food', '/fuːd/'], ['water', '/ˈwɔːtə/'], ['money', '/ˈmʌni/']];
const VH6 = [['ball', '/bɔːl/'], ['kick', '/kɪk/'], ['plate', '/pleɪt/'], ['truck', '/trʌk/'],
  ['ramp', '/ræmp/'], ['stool', '/stuːl/'], ['bridge', '/brɪdʒ/'], ['lean', '/liːn/']];

export default {
  id: 'lesson-04',
  title: 'Lesson 4',
  skill: 'writing',
  subtitle: 'Write a sentence based on a picture (Q1–5) · Giới từ chỉ vị trí · Danh từ số nhiều · There is / There are',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc nút 🔊 để nghe phát âm. Bấm vào ảnh để phóng to.</p>
      <p><b>Hôm nay học theo thứ tự:</b> (1) giới từ chỉ vị trí → (2) từ vựng TOEIC theo khung cảnh → (3) danh từ: số ít, số nhiều, không đếm được → (4) 3 khung câu tả vị trí → (5) cách làm Q1–5 → (6) làm đề. Mỗi bước có bài luyện riêng, bước sau dùng kiến thức của bước trước.</p>` },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Câu mẫu' },
    { t: 'html', html: `
      <p>Trong đề Q1–5, rất nhiều cặp từ có <b>1 giới từ</b>. Giới từ cho biết <b>vật ở đâu so với vật khác</b>.</p>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div><p>Từ cho sẵn: <span class="kw">flowers / on</span></p>
        <p>Câu trả lời: <i>${S('Some flowers are on the table.')}</i></p>
        <p class="muted">flowers = cái gì? · on = ở đâu? · the table = so với vật nào?</p></div></div>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Giới từ chỉ vị trí' },
    { t: 'ex', id: 'vp', kind: 'vocab', title: 'Bước 1 – Học: nhìn hình, đọc giới từ theo IPA, viết nghĩa vào cột Nghĩa. Mỗi hình cho biết quả bóng ở đâu so với cái hộp (hoặc cái bàn).',
      clozeKind: 'note',
      cloze: `<table class="lt preps"><tr><th>Hình</th><th>Giới từ</th><th>IPA</th><th>Nghĩa</th><th>Ví dụ</th></tr>${PREPS.map(([ph, w, ipa, ex], i) =>
        `<tr><td><img src="${P(ph)}" alt="${w}" class="prep-img"></td><td><b>${S(w)}</b></td><td class="muted">${ipa}</td><td>[[${i + 1}]]</td><td>${ex}</td></tr>`).join('')}</table>` },
    { t: 'html', html: `
      <table class="lt"><tr><th>Dễ nhầm</th><th>Cách phân biệt</th></tr>
        <tr><td><b>on</b> hay <b>above</b>?</td><td><b>on</b> = chạm vào bề mặt (sách <b>on</b> bàn). <b>above</b> = cao hơn nhưng không chạm (đèn <b>above</b> bàn).</td></tr>
        <tr><td><b>in</b> hay <b>at</b>?</td><td><b>in</b> = bên trong một không gian (<b>in</b> the room, <b>in</b> a park). <b>at</b> = tại một điểm, một chỗ làm việc (<b>at</b> the desk, <b>at</b> the counter, <b>at</b> the door).</td></tr>
        <tr><td><b>in front of</b> hay <b>across from</b>?</td><td><b>in front of</b> = ngay phía trước, sát nhau. <b>across from</b> = đối diện, có đường hoặc bàn ở giữa.</td></tr></table>` },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Bước 2 – Kiểm tra: tranh mới. Write the preposition under each picture.',
      intro: 'Con mèo ở đâu so với đồ vật trong tranh (ghế, giỏ, sofa)? Tranh 5: khách sạn ở đâu so với cửa hàng? Tranh 7: người phụ nữ ở đâu? Tranh 9: cái đèn ở đâu so với cái bàn?',
      cloze: `<div class="pgrid">${Array.from({ length: 10 }, (_, i) =>
        `<figure><img src="${P(`q${i + 1}`)}" alt="Picture ${i + 1}" loading="lazy"><figcaption><b>${i + 1}</b> [[${i + 1}]]</figcaption></figure>`).join('')}</div>` },
    { t: 'ex', id: 'ex2', title: 'Exercise 2. Complete the sentences with prepositions from the box.',
      box: ['above', 'between', 'in', 'under', 'at', 'next to', 'on', 'behind'],
      items: blanks([
        '1. The cat is sleeping ___ the bed. Only its tail is outside.',
        '2. Put your phone ___ the table, please.',
        '3. The clock is ___ the door. It is high on the wall.',
        '4. The milk is ___ the fridge.',
        '5. The bank is ___ the post office and the café.',
        '6. A woman is sitting ___ her desk.',
        "7. The car is parked ___ the house, so you can't see it from the street.",
        '8. My office is ___ the meeting room. They share a wall.',
      ]) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Từ vựng TOEIC theo khung cảnh' },
    { t: 'html', html: '<p>Tranh Q1–5 thường lặp lại một số <b>khung cảnh</b>: văn phòng, cửa hàng, nhà hàng, ngoài trời. Học từ theo khung cảnh giúp nhìn tranh là nhớ ra từ. Đọc từ theo IPA, viết nghĩa, rồi tìm vật đó trong tranh.</p>' },
    { t: 'h2', text: 'A. Văn phòng' },
    { t: 'html', html: photoBox([['sa', 'A']]) },
    vocab('va', VA),
    { t: 'h2', text: 'B. Cửa hàng, chợ' },
    { t: 'html', html: photoBox([['sb', 'B']]) },
    vocab('vb', VB),
    { t: 'h2', text: 'C. Nhà hàng, bếp' },
    { t: 'html', html: photoBox([['sc1', 'C1'], ['sc2', 'C2']]) },
    vocab('vc', VC),
    { t: 'h2', text: 'D. Ngoài trời' },
    { t: 'html', html: photoBox([['sd1', 'D1'], ['sd2', 'D2']]) },
    vocab('vd', VD),
    { t: 'h2', text: 'E. Đồ vật trong phòng (dùng cho bài luyện và đề)' },
    vocab('ve', VE),

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Look at Photos A–D. Complete the sentences with words from the box.',
      side: SIDE_AD(),
      box: ['groceries', 'picnic', 'mailboxes', 'pan', 'document', 'path', 'vendor', 'baker'],
      items: blanks([
        '1. Photo A: Two coworkers are looking at a ___.',
        '2. Photo A: There are many ___ on the wall next to them.',
        '3. Photo B: A ___ is handing something to a customer.',
        '4. Photo B: The customer is carrying a bag of ___.',
        '5. Photo C1: The chef is cooking with a ___ on the stove.',
        '6. Photo C2: The ___ is wearing a white uniform and smiling.',
        '7. Photo D1: Some young people are having a ___ on the grass.',
        '8. Photo D2: Two people are walking along a ___.',
      ]) },
    { t: 'ex', id: 'ex4', title: 'Exercise 4. Look at Photos A–D again. True or False? Choose T or F. Sửa câu sai cho đúng.',
      intro: 'Câu nào F thì nói (hoặc ghi vào 📝 Ghi chú) câu đúng.',
      side: SIDE_AD(),
      items: [
        '1. Photo A: The two coworkers are standing next to some mailboxes.',
        '2. Photo A: The man is sitting behind a desk.',
        '3. Photo B: The fruit is in front of the vendor.',
        '4. Photo B: The customer is behind the counter.',
        '5. Photo C1: The chef is standing in front of a stove.',
        '6. Photo C2: The baker is standing behind a counter.',
        '7. Photo D1: The young people are sitting on the grass.',
        '8. Photo D2: The two people are walking between two cars.',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'select', options: ['T', 'F'] })) },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Danh từ: số ít, số nhiều, không đếm được' },
    { t: 'html', html: '<p><b>Vì sao cần học?</b> Trong Q1–5, đề thường cho danh từ ở dạng số ít (box, shelf, woman). Khi tranh có <b>nhiều</b> vật, phải đổi sang <b>số nhiều</b>, và <b>động từ phải đổi theo</b> (is → are). Viết sai số nhiều là lỗi bị trừ điểm.</p>' },
    { t: 'h2', text: '3.1 Danh từ đếm được: cách thêm -s' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Từ kết thúc bằng</th><th>Cách đổi</th><th>Ví dụ</th></tr>
        <tr><td>Hầu hết các từ</td><td>thêm <b>-s</b></td><td>chair → chairs, book → books</td></tr>
        <tr><td>-s, -x, -ch, -sh</td><td>thêm <b>-es</b></td><td>box → boxes, glass → glasses, bench → benches</td></tr>
        <tr><td>phụ âm + y</td><td>đổi y → <b>-ies</b></td><td>library → libraries, city → cities</td></tr>
        <tr><td>nguyên âm + y</td><td>thêm <b>-s</b></td><td>key → keys, toy → toys</td></tr>
        <tr><td>-f / -fe</td><td>đổi thành <b>-ves</b></td><td>shelf → shelves, leaf → leaves, knife → knives</td></tr>
        <tr><td>Bất quy tắc (học thuộc)</td><td>đổi cả từ</td><td>man → men, woman → women, child → children, person → people</td></tr></table>` },
    { t: 'h2', text: '3.2 Danh từ không đếm được' },
    { t: 'html', html: '<p>Đây là những thứ <b>không đếm từng cái</b> được. Quy tắc: <b>không thêm -s</b>, <b>không dùng a/an</b>, động từ dùng <b>is</b>. Muốn nói "một ít / nhiều" thì dùng <b>some / a lot of</b>.</p>' },
    vocab('vu', VU),
    { t: 'html', html: `
      <table class="lt"><tr><th>Sai</th><th>Đúng</th></tr>
        <tr><td class="bad-ex">two furnitures · a furniture</td><td>some furniture · two chairs</td></tr>
        <tr><td class="bad-ex">many luggages</td><td>a lot of luggage · three suitcases</td></tr>
        <tr><td class="bad-ex">The equipment are new.</td><td>The equipment <b>is</b> new.</td></tr></table>
      <p class="muted"><i>Mẹo: muốn đếm thì dùng danh từ đếm được khác: furniture → chairs, tables; luggage → suitcases, bags.</i></p>` },
    { t: 'ex', id: 'ex5', title: 'Exercise 5. Write the plural form.', cols: 4,
      items: blanks(['chair', 'box', 'glass', 'bench', 'shelf', 'leaf', 'key', 'library', 'person', 'woman', 'child', 'knife']
        .map((w, i) => `${i + 1}. ${w} → ___`)) },
    { t: 'ex', id: 'ex6', title: 'Exercise 6. Choose the correct answer.',
      items: [
        ['1. There is some ___ in the room.', ['furniture', 'furnitures']],
        ['2. She is carrying two ___.', ['luggages', 'suitcases']],
        ['3. There is a lot of ___ on the street.', ['traffic', 'traffics']],
        ['4. The man is reading some ___ on a screen.', ['informations', 'information']],
        ['5. The new equipment ___ in the lab.', ['is', 'are']],
        ['6. Two ___ are talking at the counter.', ['woman', 'women']],
      ].map(([q, options], i) => ({ id: String(i + 1), q, kind: 'select', options })) },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. Ba khung câu tả vị trí' },
    { t: 'html', html: `
      <p>Bây giờ ghép giới từ (mục 1), từ vựng (mục 2) và danh từ (mục 3) thành câu. Có <b>3 khung</b>. Chọn khung theo <b>trong tranh có gì</b>:</p>
      <table class="lt"><tr><th>Khung</th><th>Dùng khi nào?</th><th>Công thức</th><th>Ví dụ</th></tr>
        <tr><td><b>1</b></td><td>Có <b>người đang làm gì</b> (giống Bài 2)</td><td>S + is/are + V-ing + <b>giới từ + nơi chốn</b></td><td>${S('A man is sitting on a bench.')}</td></tr>
        <tr><td><b>2</b></td><td>Tả <b>đồ vật có ở đâu</b></td><td><b>There is / There are</b> + danh từ + <b>giới từ + nơi chốn</b></td><td>${S('There are two glasses on the table.')}</td></tr>
        <tr><td><b>3</b></td><td>Tả <b>vị trí của một vật cụ thể</b></td><td>Danh từ + <b>is/are</b> + <b>giới từ + nơi chốn</b></td><td>${S('The clock is on the wall.')}</td></tr></table>` },
    { t: 'h2', text: 'There is hay There are?' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Dùng</th><th>Với</th><th>Ví dụ</th></tr>
        <tr><td><b>There is</b></td><td>a/an + danh từ số ít</td><td>There is <b>a clock</b> on the wall.</td></tr>
        <tr><td><b>There is</b></td><td>danh từ không đếm được</td><td>There is <b>some furniture</b> in the room.</td></tr>
        <tr><td><b>There are</b></td><td>danh từ số nhiều</td><td>There are <b>some chairs</b> next to the table.</td></tr></table>
      <p class="muted"><i>Nhìn danh từ đứng ngay sau there is/are để chọn: số ít hoặc không đếm được → is; số nhiều → are.</i></p>` },
    { t: 'ex', id: 'ex7', title: 'Exercise 7. Write is or are.',
      items: blanks([
        '1. There ___ a vase on the table.',
        '2. There ___ some bottles next to the glasses.',
        '3. There ___ a lot of luggage at the counter.',
        '4. Two picture frames ___ on the wall.',
        '5. There ___ three people behind the desk.',
        '6. The equipment ___ in the closet.',
      ]) },
    { t: 'ex', id: 'ex8', title: 'Exercise 8. Look at the photo. Write sentences with the words given. Use the frame in brackets.',
      photos: [['M', P('m')]],
      items: [
        '1. (Khung 2) there / two picture frames / on',
        '2. (Khung 2) there / many chairs / next to',
        '3. (Khung 3) some bottles / on',
        '4. (Khung 3) the picture frames / above',
        '5. (Khung 2) there / a phone / in the middle of',
      ].map((q, i) => ({ id: String(i + 1), q, kind: 'free' })),
      reveal: `<p class="muted"><i>in the middle of /ɪn ðə ˈmɪdl əv/ = ở chính giữa.</i></p>
        <b>Gợi ý:</b> 1. There are two picture frames on the wall. · 2. There are many chairs next to the table. · 3. Some bottles are on the table. · 4. The picture frames are above the chairs. · 5. There is a phone in the middle of the table.`,
      revealLabel: '💡 Xem câu gợi ý' },

    // ---------------------------------------------------------------- 5
    { t: 'h1', text: '5. Cách làm Q1–5 khi có giới từ' },
    { t: 'html', html: `
      <p>Khi 1 trong 2 từ đề cho là giới từ, làm theo 4 bước:</p>
      <ul><li><b>Bước 1 – Tìm vật chính:</b> từ còn lại (danh từ hoặc người) là <b>cái gì / ai</b>?</li>
        <li><b>Bước 2 – Tìm vật mốc:</b> trong tranh, vật chính ở cạnh / trên / dưới <b>vật nào</b>? Đó là phần sau giới từ.</li>
        <li><b>Bước 3 – Chọn khung:</b> người đang làm gì → Khung 1. Chỉ có đồ vật → Khung 2 hoặc 3.</li>
        <li><b>Bước 4 – Kiểm tra:</b> đủ 2 từ? số ít/số nhiều đúng? is/are khớp với danh từ? có <b>the/a</b> trước vật mốc? viết hoa + dấu chấm?</li></ul>
      <table class="lt"><tr><th>Ví dụ</th><th>Bước 1</th><th>Bước 2</th><th>Câu</th></tr>
        <tr><td><b>man / on</b> (ông lão ngồi trên ghế)</td><td>a man</td><td>a bench</td><td>A man is sitting <b>on a bench</b>. (Khung 1)</td></tr>
        <tr><td><b>glasses / table</b></td><td>glasses (số nhiều)</td><td>the table</td><td>There are some glasses <b>on the table</b>. (Khung 2)</td></tr></table>
      <p class="rule">Lỗi rất hay gặp: quên vật mốc. "A man is sitting on." là câu sai, phải nói ngồi trên cái gì.</p>` },
    { t: 'ex', id: 'ex9', title: 'Exercise 9. Write ONE sentence for each picture. Use both words. Follow the 4 steps.',
      clozeKind: 'free',
      cloze: `<div class="wpics">${[['x1', 'man / in'], ['x2', 'woman / next to'], ['x3', 'man / at']]
        .map(([ph, w]) => pic(ph, ph.toUpperCase(), '', w, ph)).join('')}</div>`,
      reveal: '<b>Gợi ý:</b> X1: A man is sitting in an armchair. / A man is reading a newspaper in a chair. · X2: A woman is standing next to a whiteboard. / A woman is standing next to a chart. · X3: A man is sitting at a desk. / A man is talking on the phone at his desk.',
      revealLabel: '💡 Xem câu gợi ý' },

    // ---------------------------------------------------------------- 6
    { t: 'h1', text: '6. TOEIC Q1–5: Write a sentence based on a picture' },
    { t: 'ex', id: 'ex10', title: 'Exercise 10. Write ONE sentence for each picture. Use both words. Time: 8 minutes.',
      clozeKind: 'free', timer: 480,
      cloze: `<div class="wpics">${[['1', 'man / on'], ['2', 'woman / next to'], ['3', 'chef / in front of'], ['4', 'woman / under'], ['5', 'clothes / in']]
        .map(([n, w]) => pic(`t${n}`, n, n, w, n)).join('')}</div>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 4 — Homework',
    blocks: [
      { t: 'html', html: '<p class="muted">Đây là bài chuẩn bị. Buổi sau giáo viên kiểm tra từ vựng trên lớp. Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>' },
      vocab('hv1', [...PREPS.map(([, w, ipa]) => [w, ipa]), ...VA, ...VB, ...VC, ...VD, ...VE, ...VU],
        'HW 1. Viết nghĩa tiếng Việt cho các từ ở mục 1, mục 2 (A–E) và mục 3.2 (bấm ✓ Kiểm tra nghĩa để xem đúng chưa). Đọc to mỗi từ 3 lần theo IPA.'),
      { t: 'ex', id: 'hw2', title: 'HW 2. TOEIC vocabulary. Complete the sentences with words from the box.',
        box: ['tray', 'picnic', 'folder', 'scale', 'vendor', 'stove', 'apron', 'coworker'],
        items: blanks([
          '1. Please put these papers in the blue ___.',
          '2. The ___ is selling fresh fruit at the market.',
          '3. The chef is wearing a white ___.',
          '4. Put the pan on the ___ and turn on the heat.',
          '5. My ___ and I have lunch together every day.',
          '6. The waiter is carrying drinks on a ___.',
          "7. Let's have a ___ in the park this weekend.",
          '8. Please weigh the apples on the ___.',
        ]) },
      { t: 'ex', id: 'hw3', title: "HW 3. Read about Lan's office. Complete it with prepositions from the box.",
        box: ['across from', 'under', 'next to', 'between', 'on', 'above', 'at', 'in'],
        cloze: `<p class="ad">My office is small but nice. My desk is (1) [[1]] the window, so I have a lot of light. My laptop is (2) [[2]] the desk, and my bag is (3) [[3]] the desk, on the floor. There is a big clock (4) [[4]] the door. My chair is (5) [[5]] the desk and the bookshelf. There are some files (6) [[6]] the drawer. Behind my office, there is a small kitchen. My favorite café is (7) [[7]] our building, on the other side of the street. When I sit (8) [[8]] my desk, I can see the café through the window.</p>` },
      { t: 'ex', id: 'hw4', title: 'HW 4. Write the plural form.', cols: 4,
        intro: 'foot → feet là từ bất quy tắc mới (giống man → men).',
        items: blanks(['bus', 'watch', 'dish', 'city', 'toy', 'wife', 'leaf', 'man', 'foot', 'person'].map((w, i) => `${i + 1}. ${w} → ___`)) },
      { t: 'ex', id: 'hw5', title: 'HW 5. Write is or are. Then write the correct noun.',
        intro: 'Ô thứ nhất: is hoặc are. Ô thứ hai: chép lại danh từ đúng trong ngoặc.',
        cloze: `<ol class="pairs">${[
          ['There [[1v]] some [[1n]] in the lobby.', 'furniture / furnitures'],
          ['There [[2v]] two [[2n]] above the desk.', 'shelf / shelves'],
          ['There [[3v]] a lot of [[3n]] near the station.', 'traffic / traffics'],
          ['There [[4v]] three [[4n]] in front of the school.', 'child / children'],
          ['The [[5n]] [[5v]] on the website.', 'information / informations'],
          ['There [[6v]] some [[6n]] next to the door.', 'luggage / luggages'],
          ['There [[7v]] a [[7n]] on the counter.', 'vase / vases'],
          ['Some [[8n]] [[8v]] on the table.', 'key / keys'],
        ].map(([s, o]) => `<li>${s} <span class="muted">(${o})</span></li>`).join('')}</ol>` },
      { t: 'h2', text: 'HW 6. New pictures. Learn the new words first. Then write ONE sentence for each picture with both words.', for: ['hv6', 'hw6'] },
      vocab('hv6', VH6),
      { t: 'ex', id: 'hw6', title: 'Photos H1–H7 · write ONE sentence for each picture with both words.',
        clozeKind: 'free',
        cloze: `<div class="wpics">${[['h1', 'man / ball'], ['h2', 'plate / in front of'], ['h3', 'box / truck'], ['h4', 'person / in'],
          ['h5', 'woman / on'], ['h6', 'woman / car'], ['h7', 'people / bridge']]
          .map(([ph, w]) => pic(ph, ph.toUpperCase(), '', w, ph)).join('')}</div>` },
      { t: 'ex', id: 'hw7', title: 'HW 7. Tự kiểm tra HW 6 (chọn Có hoặc Chưa).', ungraded: true,
        options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<table class="lt selfcheck"><tr><th>Câu</th><th>Đủ 2 từ?</th><th>Có vật mốc sau giới từ?</th><th>Số ít/số nhiều + is/are đúng?</th><th>Viết hoa + dấu chấm?</th><th>Đúng tranh?</th></tr>${
          ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7'].map((h) => `<tr><td><b>${h}</b></td>${['a', 'b', 'c', 'd', 'e'].map((c) => `<td>[[${h.toLowerCase()}${c}]]</td>`).join('')}</tr>`).join('')}</table>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Bài viết HW 6 có nhiều câu đúng: câu của em không cần giống hệt, chỉ cần đủ 2 từ, đúng ngữ pháp và đúng tranh.</i></p>
        <table class="lt"><tr><th>Tranh · Từ</th><th>Câu đúng (chọn 1 cách)</th></tr>
          <tr><td><b>H1</b> · man / ball</td><td>A man is kicking a ball.<br>A soccer player is kicking the ball on the field.<br>A man is running toward a ball.</td></tr>
          <tr><td><b>H2</b> · plate / in front of</td><td>A plate of food is in front of the woman.<br>There is a plate of pasta in front of a woman.<br>A woman is eating from a plate in front of her.</td></tr>
          <tr><td><b>H3</b> · box / truck</td><td>A man is carrying a box out of a truck.<br>A man is moving a big box from a truck.<br>There is a box in front of the truck.</td></tr>
          <tr><td><b>H4</b> · person / in</td><td>A person is walking in the snow.<br>A person in a warm coat is walking in the snow.<br>Someone is walking in a snowy park.</td></tr>
          <tr><td><b>H5</b> · woman / on</td><td>A young woman is sitting on a stool.<br>A woman is sitting on a box in a store.<br>A woman is smiling and sitting on a stool.</td></tr>
          <tr><td><b>H6</b> · woman / car</td><td>A woman is sitting in a car.<br>A woman is leaning on a car and talking to her friend.<br>Two women are looking at a paper in a car.</td></tr>
          <tr><td><b>H7</b> · people / bridge</td><td>Some people are walking on a bridge.<br>Many people are crossing a bridge.<br>There are some people on the bridge.</td></tr></table>
        <p><b>Câu sai thường gặp (đừng viết như thế này):</b></p>
        <table class="lt"><tr><th>Câu sai</th><th>Vì sao sai?</th></tr>
          <tr><td class="bad-ex">A woman is sitting on.</td><td>Thiếu <b>vật mốc</b> sau giới từ: on <b>what</b>?</td></tr>
          <tr><td class="bad-ex">There is two boxes in the truck.</td><td>two boxes là số nhiều → <b>There are</b></td></tr>
          <tr><td class="bad-ex">A plate is in front of woman.</td><td>Thiếu <b>the / a</b> trước vật mốc: in front of <b>the</b> woman</td></tr>
          <tr><td class="bad-ex">There are some furnitures in the room.</td><td>furniture không đếm được → <b>There is some furniture</b></td></tr></table>` },
    ],
  },
};
