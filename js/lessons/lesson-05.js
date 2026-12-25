// Lesson 5 — Speaking Q3–4 Describe a picture · Tả người và hành động (bản v2)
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
// Ảnh A–D đặt cạnh câu hỏi (khỏi phải cuộn lên tìm ảnh)
const SIDE_AD = () => `<div class="photos side-photos">${[['a', 'A'], ['b', 'B'], ['c', 'C'], ['d', 'D']].map(([x, cap]) =>
  `<figure><img src="${P(x)}" alt="Photo ${cap}" loading="lazy"><figcaption>PHOTO ${cap}</figcaption></figure>`).join('')}</div><p class="muted small">Bấm ảnh để phóng to</p>`;
const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
// Câu mẫu bấm được để nghe
const say = (t) => S(t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), t.replace(/\*\*/g, ''));
const sample = (title, text) => `<div class="sample"><b>${title}</b> ${S('🔊', text.replace(/\*\*/g, ''))}<br>${say(text)}</div>`;
// Nút ghi âm dạng thi thật Q3–4
const rec = (label, x, prompt) => ({ task_type: 'describe_picture', label, prompt, image: P(x) });

// ---------------------------------------------------------------- từ vựng
const VERBS = [['v1', 'holding', '/ˈhəʊldɪŋ/', "He's <b>holding</b> a box."], ['v2', 'carrying', '/ˈkæriɪŋ/', "He's <b>carrying</b> a bag."],
  ['v3', 'pointing at', '/ˈpɔɪntɪŋ æt/', "He's <b>pointing at</b> a chart."], ['v4', 'typing', '/ˈtaɪpɪŋ/', "She's <b>typing</b> on a laptop."],
  ['v5', 'serving', '/ˈsɜːvɪŋ/', 'The waiter is <b>serving</b> a drink.'], ['v6', 'looking at', '/ˈlʊkɪŋ æt/', "He's <b>looking at</b> a painting."],
  ['v7', 'talking to', '/ˈtɔːkɪŋ tə/', 'Two people are <b>talking to</b> each other.'], ['v8', 'standing', '/ˈstændɪŋ/', 'Two people are <b>standing</b> in line.'],
  ['v9', 'sitting', '/ˈsɪtɪŋ/', 'A man is <b>sitting</b> on a bench.'], ['v10', 'wearing', '/ˈweərɪŋ/', "He's <b>wearing</b> a hat and glasses."]];
const V4 = [['pulling', '/ˈpʊlɪŋ/'], ['pushing', '/ˈpʊʃɪŋ/'], ['cooking', '/ˈkʊkɪŋ/'], ['paying', '/ˈpeɪɪŋ/']];
const V2 = [['waiter', '/ˈweɪtə/'], ['worker', '/ˈwɜːkə/'], ['dentist', '/ˈdentɪst/'], ['patient', '/ˈpeɪʃnt/'], ['chef', '/ʃef/'],
  ['customer', '/ˈkʌstəmə/'], ['shelves', '/ʃelvz/'], ['uniform', '/ˈjuːnɪfɔːm/'], ['apron', '/ˈeɪprən/'], ['face mask', '/ˈfeɪs mɑːsk/'],
  ['hard hat', '/ˈhɑːd hæt/'], ['safety vest', '/ˈseɪfti vest/'], ['X-ray', '/ˈeks reɪ/'], ['screen', '/skriːn/']];
const V3 = [['picture', '/ˈpɪktʃə/'], ['wearing', '/ˈweərɪŋ/'], ['background', '/ˈbækɡraʊnd/'], ['classroom', '/ˈklɑːsruːm/']];
const V4G = [['equipment', '/ɪˈkwɪpmənt/'], ['tool', '/tuːl/'], ['machine', '/məˈʃiːn/'], ['food', '/fuːd/'], ['things', '/θɪŋz/']];
const V5 = [['cashier', '/kæˈʃɪə/'], ['supermarket', '/ˈsuːpəmɑːkɪt/'], ['cash register', '/ˈkæʃ ˌredʒɪstə/'], ['vest', '/vest/']];
const V6 = [['food truck', '/ˈfuːd trʌk/'], ['buy', '/baɪ/'], ['street', '/striːt/'],
  ['artist', '/ˈɑːtɪst/'], ['paint (v.)', '/peɪnt/'], ['studio', '/ˈstjuːdiəʊ/']];
const H3 = [['fix', '/fɪks/'], ['watch', '/wɒtʃ/'], ['cable', '/ˈkeɪbl/'], ['computer', '/kəmˈpjuːtə/']];
const H5 = [['café', '/ˈkæfeɪ/'], ['barista', '/bəˈrɪstə/'], ['counter', '/ˈkaʊntə/'], ['laptop', '/ˈlæptɒp/']];
const H6 = [['meeting', '/ˈmiːtɪŋ/'], ['office', '/ˈɒfɪs/'], ['chart', '/tʃɑːt/'], ['whiteboard', '/ˈwaɪtbɔːd/']];
const H7 = [['park', '/pɑːk/'], ['bench', '/bentʃ/'], ['run', '/rʌn/'], ['dog', '/dɒɡ/'],
  ['bus stop', '/ˈbʌs stɒp/'], ['wait for', '/ˈweɪt fə/'], ['bus', '/bʌs/'], ['building', '/ˈbɪldɪŋ/']];

// Khung điền 4 bước: mỗi dòng là [số bước, câu có [[id]]]
const frameFill = (rows) => `<ol class="frame-fill">${rows.map(([p, t]) => `<li class="p${p}"><span class="tag">${p}</span> ${t}</li>`).join('')}</ol>`;

export default {
  id: 'lesson-05',
  title: 'Lesson 5',
  skill: 'speaking',
  subtitle: 'Describe a picture (Q3–4) · Động từ hành động · Trang phục · Công thức 4 bước',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <div class="rule"><b>Đề thi Q3–4:</b> mỗi câu 1 tranh. <b>45 giây chuẩn bị, 30 giây nói.</b></div>
      <p><b>Hôm nay học theo thứ tự:</b> (0) giám khảo chấm gì → (1) động từ hành động → (2) trang phục, người làm việc → (3) công thức 4 bước → (4) khi quên từ → (5) luyện công thức với tranh mới → (6) làm đề.</p>` },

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
          <p class="score1"><b>❌ 1 điểm:</b> <i>Student… school… bottle… experiment.</i></p>
        </div></div>
      <p>Câu trả lời 3 điểm chỉ dùng 4 mẫu câu quen thuộc, từ dễ. Điểm khác biệt với câu 2 điểm: câu nào cũng đủ chủ ngữ + động từ (is/are), nên người nghe hình dung được bức tranh.</p>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Động từ hành động' },
    { t: 'html', html: '<p>Nhìn hình, đọc từ theo IPA, viết nghĩa. Khi tả tranh, động từ luôn ở dạng <b>V-ing</b> (đang làm gì).</p>' },
    { t: 'ex', id: 'vp', kind: 'vocab', title: VTITLE, clozeKind: 'note',
      cloze: `<table class="lt preps"><tr><th>Hình</th><th>Động từ</th><th>IPA</th><th>Nghĩa</th><th>Ví dụ</th></tr>${VERBS.map(([ph, w, ipa, ex], i) =>
        `<tr><td><img src="${P(ph)}" alt="${w}" class="prep-img"></td><td><b>${S(w)}</b></td><td class="muted">${ipa}</td><td>[[${i + 1}]]</td><td>${ex}</td></tr>`).join('')}</table>` },
    { t: 'h2', text: 'Thêm 4 động từ hay gặp' },
    vocab('v1b', V4),
    { t: 'html', html: '<div class="rule"><b>Phân biệt:</b> holding = cầm, giữ (đứng yên) · carrying = mang theo (đang di chuyển) · pulling = kéo về phía mình · pushing = đẩy ra trước.</div>' },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Trang phục và người làm việc' },
    { t: 'html', html: `<p>Tranh Q3–4 thường có <b>người đang làm việc</b>. Để nói thêm câu, hãy nói <b>người đó là ai</b> và <b>đang mặc gì</b> (wearing…).</p>
      <p><b>Học từ:</b> nhìn Photos A–D, tìm người / vật trong tranh.</p>${photoBox([['a', 'PHOTO A'], ['b', 'PHOTO B'], ['c', 'PHOTO C'], ['d', 'PHOTO D']])}` },
    { ...vocab('v2', V2), side: SIDE_AD() },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Look at Photos A–D. Complete the sentences with words from the box.',
      side: SIDE_AD(),
      box: ['standing', 'cooking', 'pointing', 'holding', 'looking', 'pulling', 'serving', 'sitting'],
      items: blanks([
        '1. Photo A: The waiter is ___ a tray of coffee cups.',
        '2. Photo A: He is ___ drinks to the customers.',
        '3. Photo A: A man in a green shirt is ___ at the table.',
        '4. Photo B: A worker is ___ a cart with boxes.',
        '5. Photo B: Two other workers are ___ near the shelves.',
        '6. Photo C: The dentist is ___ at an X-ray on the screen.',
        '7. Photo C: The patient is ___ at the screen.',
        '8. Photo D: The chef is ___ food in a pan.',
      ]) },
    { t: 'ex', id: 'ex2', title: 'Exercise 2. What are they wearing? Complete with words from the box.',
      side: SIDE_AD(),
      box: ['uniform', 'face mask', 'hard hats', 'apron'],
      items: blanks([
        '1. Photo A: The waiter is wearing an ___ and a face mask.',
        '2. Photo B: The workers are wearing ___ and safety vests.',
        '3. Photo C: The dentist is wearing an orange ___.',
        "4. Photo D: The chef is wearing a white ___ and a chef's hat.",
      ]) },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Công thức 4 bước' },
    { t: 'html', html: `<p>Dùng công thức này cho mọi tranh. Mỗi bước có mẫu câu cố định, chỉ cần thay từ. Mỗi câu ngắn (5–8 từ), nói chậm, rõ.</p>
      <div class="ex-split"><aside class="ex-side">${side('s', 'SAMPLE')}</aside><div class="ex-main">
      <table class="lt frame4"><tr><th>Bước</th><th>Mẫu câu</th><th>Ví dụ (tranh Sample)</th></tr>
        <tr class="p1"><td><b>1. Opening</b><br><span class="muted">Ở đâu?</span></td><td>Cách A: ${S('This is a picture of')} a / an + nơi chốn.<br>Cách B (ngắn hơn): ${S('This is')} a / an + nơi chốn.</td><td>${S('This is a picture of a classroom.')} / ${S('This is a classroom.')}</td></tr>
        <tr class="p2"><td><b>2. Main action</b><br><span class="muted">Ai? Đang làm gì?</span></td><td>${S('I can see')} + người. They are / He is / She is + V-ing.<br>(Hoặc nói thẳng: người + is / are + V-ing.)</td><td>${S('I can see two students. They are doing an experiment.')} / ${S('Two students are doing an experiment.')}</td></tr>
        <tr class="p3"><td><b>3. Details</b><br><span class="muted">Đồ vật, trang phục</span></td><td>${S('There is')} / ${S('There are')} + đồ vật + giới từ.<br>He / She ${S('is wearing')} + trang phục.</td><td>${S('There are some bottles on the table.')} ${S('One student is wearing safety glasses.')}</td></tr>
        <tr class="p4"><td><b>4. Location</b><br><span class="muted">Phía sau có gì?</span></td><td>${S('In the background, there is')} + a / an + 1 người / vật.<br>${S('In the background, there are')} + some / two… + nhiều người / vật.</td><td>${S('In the background, there are some other students.')}</td></tr></table>
      </div></div>` },
    vocab('v3', V3),
    { t: 'html', html: `
      <p class="muted"><b>Bước 1:</b> chọn 1 trong 2 cách, cả hai đều đúng và đủ điểm. Nhớ <b>a / an</b>: a classroom, a park, an office.
        <b>Bước 2:</b> "I can see" không bắt buộc. Nói thẳng "Two students are…" cũng đúng. "I can see" giúp có thêm 1–2 giây để nghĩ.</p>
      <div class="rule"><b>3 nguyên tắc:</b><ul>
        <li>Câu nào cũng có <b>is / are</b>. Không nói "They doing…", phải nói "They <b>are</b> doing…".</li>
        <li>Nói cái mình biết. Thấy chi tiết khó thì bỏ qua, chọn chi tiết khác dễ nói hơn. Không cần nói đủ mọi thứ trong tranh.</li>
        <li>Không im lặng. Hết ý thì nói thêm 1 câu There is / There are về một đồ vật bất kỳ.</li></ul></div>
      <p><b>45 giây chuẩn bị:</b> không viết câu. Nghĩ 4 từ khóa theo 4 bước: nơi chốn – ai + làm gì – 1 đồ vật – phía sau. Ví dụ: <i>classroom – two students, experiment – bottles – other students</i>.</p>` },
    { t: 'ex', id: 'ex3a', title: 'Exercise 3 (a). Nói nhanh (Bước 2). Biến gợi ý thành câu hoàn chỉnh trong 5 giây. Nhớ is / are.',
      ungraded: true, side: SIDE_AD(), revealLabel: '💡 Xem câu gợi ý (nói xong mới mở)',
      cloze: `<ol class="pairs">${['the waiter / serve / coffee', 'two workers / stand / next to the shelves',
        'the dentist / point at / the screen', 'a woman / sit / in a chair', 'the chef / wear / a white uniform']
        .map((c) => `<li><span class="kw">${c}</span></li>`).join('')}</ol>`,
      reveal: `<ol class="pairs">${['The waiter is serving coffee.', 'Two workers are standing next to the shelves.',
        'The dentist is pointing at the screen.', 'A woman is sitting in a chair.', 'The chef is wearing a white uniform.']
        .map((c) => `<li>${S(c)}</li>`).join('')}</ol>` },
    { t: 'ex', id: 'ex3b', title: 'Exercise 3 (b). Bước 1 và Bước 4. Look at Photos A–D. Với mỗi tranh, nói 1 câu "This is a picture of…" và 1 câu "In the background, there is / there are…".',
      ungraded: true, side: SIDE_AD(), revealLabel: '💡 Xem câu gợi ý (nói xong mới mở)',
      cloze: '<ol class="pairs" type="A"><li>Photo A</li><li>Photo B</li><li>Photo C</li><li>Photo D</li></ol>',
      reveal: `<ol class="pairs" type="A">${[['This is a picture of a café.', 'In the background, there are some people.'],
        ['This is a picture of a warehouse.', 'In the background, there are some shelves.'], ['This is a picture of a dental office.', 'In the background, there is some equipment.'],
        ['This is a picture of a kitchen.', 'In the background, there are some other chefs.']].map(([a, b]) => `<li>${S(a)} ${S(b)}</li>`).join('')}</ol>` },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. Khi quên từ' },
    { t: 'html', html: `<p>Im lặng lâu sẽ bị trừ điểm nhiều hơn là dùng từ đơn giản. Khi quên tên một vật, dùng 1 trong 3 cách:</p>
      <table class="lt"><tr><th>Cách</th><th>Ví dụ</th></tr>
        <tr><td><b>a kind of</b> + từ chung (machine, equipment, food…)</td><td>${S('There is a kind of machine on the table.')}</td></tr>
        <tr><td><b>something for</b> + V-ing</td><td>${S('She is using something for looking at small things.')}</td></tr>
        <tr><td><b>Bỏ qua</b>, nói vật khác mình biết tên</td><td>${S('There are some bottles on the table.')}</td></tr></table>
      <p><b>5 từ chung nên thuộc:</b></p>` },
    vocab('v4', V4G),
    { t: 'ex', id: 'ex4', title: 'Exercise 4. Look at Photo E. Nói 1 câu cho mỗi vật dưới đây mà KHÔNG dùng tên chính xác.',
      ungraded: true, side: side('e', 'PHOTO E'), revealLabel: '💡 Xem câu gợi ý và tên chính xác (nói xong mới mở)',
      cloze: `<ol class="pairs"><li>cái máy trên bàn, bên phải (người bên phải đang nhìn vào)</li><li>thứ hai người đội trên đầu</li>
        <li>những chiếc đĩa nhỏ màu xanh trên bàn</li></ol>`,
      reveal: `<ol class="pairs">
        <li>${S('There is a kind of machine on the table.')} / ${S('He is using something for looking at small things.')} → <b>${S('microscope')}</b> /ˈmaɪkrəskəʊp/</li>
        <li>${S('They are wearing something on their heads.')} → <b>${S('hairnet')}</b> /ˈheənet/</li>
        <li>${S('There are some small blue things on the table.')} → <b>${S('petri dish')}</b> /ˈpetri dɪʃ/</li></ol>` },

    // ---------------------------------------------------------------- 5
    { t: 'h1', text: '5. Luyện công thức 4 bước với tranh mới' },
    { t: 'h2', text: 'Exercise 5. Look at Photo H. Học từ gợi ý, điền 4 bước, rồi nói trong 30 giây.' },
    vocab('v5', V5),
    { t: 'ex', id: 'ex5', title: 'Điền 4 bước (Photo H), rồi bấm 🎙 để nói như thi thật.', ungraded: true, clozeKind: 'note',
      side: side('h', 'PHOTO H'), revealLabel: '💡 Xem bài nói gợi ý',
      cloze: frameFill([
        [1, 'This is a picture of [[1]].'],
        [2, 'I can see [[2]]. They are / She is [[3]].'],
        [3, 'There is / There are [[4]].'],
        [3, 'The cashier is wearing [[5]].'],
        [4, 'In the background, there is / there are [[6]].']]),
      reveal: `<p>${S('This is a picture of a supermarket. I can see two women. The cashier is helping a customer. There is a cash register on the counter. The cashier is wearing a green vest. In the background, there are some shelves.')}</p>`,
      speak: rec('🎙 Nói Photo H (45 giây chuẩn bị · 30 giây nói)', 'h', 'Photo H — Describe the picture.') },

    // ---------------------------------------------------------------- 6
    { t: 'h1', text: '6. TOEIC Q3–4: Describe a picture' },
    { t: 'html', html: '<p><b>Từ gợi ý</b> — đọc nhanh trước khi bấm giờ:</p>' },
    vocab('v6', V6),
    { t: 'html', html: '<p><b>Exercise 6.</b> 45 seconds to prepare, 30 seconds to speak for each picture. Dùng công thức 4 bước. Bấm 🎙 để thu âm như thi thật.</p>' },
    { t: 'ex', id: 'ex6a', title: 'Question 3 · Photo I', ungraded: true,
      cloze: photoBox([['i', 'QUESTION 3 · PHOTO I']], 'big'),
      speak: rec('🎙 Thi thử Q3 (45 giây chuẩn bị · 30 giây nói)', 'i', 'Question 3 — Photo I. Describe the picture.') },
    { t: 'ex', id: 'ex6b', title: 'Question 4 · Photo G', ungraded: true,
      cloze: photoBox([['g', 'QUESTION 4 · PHOTO G']], 'big tall'),
      speak: rec('🎙 Thi thử Q4 (45 giây chuẩn bị · 30 giây nói)', 'g', 'Question 4 — Photo G. Describe the picture.') },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 5 — Homework',
    blocks: [
      { t: 'html', html: `<p>Bài về nhà có 4 phần, làm theo thứ tự: <b>A. Từ vựng → B. Khi quên từ → C. Tả tranh mới → D. Làm lại và tự kiểm tra</b>.
        Phần C đi từ dễ đến khó: viết từng câu → điền công thức 4 bước rồi nói → nói như thi thật.</p>
        <p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>` },

      { t: 'h2', text: 'A. Từ vựng', for: ['hv1', 'hw2', 'hw3a', 'hv3', 'hw3b'] },
      vocab('hv1', [...VERBS.map(([, w, ipa]) => [w, ipa]), ...V4, ...V2, ...V3],
        'HW 1. Viết nghĩa tiếng Việt cho các từ ở mục 1, 2 và 3 (bấm ✓ Kiểm tra nghĩa để xem đúng chưa). Đọc to mỗi từ 3 lần theo IPA.'),
      { t: 'html', for: ['hv1'], html: `<div class="rule"><b>Học thuộc 4 mẫu câu:</b> ${S('This is a picture of…')} · ${S('I can see… They are…')} · ${S('There is / There are…')} · ${S('In the background, there is / there are…')}</div>` },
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
