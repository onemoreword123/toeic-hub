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
// Câu mẫu bấm được để nghe, đánh dấu 3 phần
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
const V4G = [['equipment', '/ɪˈkwɪpmənt/'], ['tool', '/tuːl/'], ['machine', '/məˈʃiːn/'], ['device', '/dɪˈvaɪs/'], ['container', '/kənˈteɪnə/']];
const V4N = [['microscope', '/ˈmaɪkrəskəʊp/'], ['hairnet', '/ˈheənet/'], ['petri dish', '/ˈpetri dɪʃ/'], ['lab coat', '/ˈlæb kəʊt/']];
const V5 = [['cashier', '/kæˈʃɪə/'], ['checkout', '/ˈtʃekaʊt/'], ['cash register', '/ˈkæʃ ˌredʒɪstə/'], ['vest', '/vest/']];
const V6 = [['food truck', '/ˈfuːd trʌk/'], ['menu board', '/ˈmenjuː bɔːd/'], ['order (v.)', '/ˈɔːdə/'],
  ['canvas', '/ˈkænvəs/'], ['paint (v.)', '/peɪnt/'], ['studio', '/ˈstjuːdiəʊ/']];
const H3 = [['leaning over', '/ˈliːnɪŋ ˈəʊvə/'], ['connecting', '/kəˈnektɪŋ/'], ['watching', '/ˈwɒtʃɪŋ/'], ['cable', '/ˈkeɪbl/']];
const H5 = [['barista', '/bəˈrɪstə/'], ['café', '/ˈkæfeɪ/'], ['counter', '/ˈkaʊntə/'], ['hand (v.)', '/hænd/'], ['laptop', '/ˈlæptɒp/'], ['menu board', '/ˈmenjuː bɔːd/']];
const H6 = [['meeting room', '/ˈmiːtɪŋ ruːm/'], ['whiteboard', '/ˈwaɪtbɔːd/'], ['chart', '/tʃɑːt/'], ['take notes', '/teɪk ˈnəʊts/']];
const H7 = [['jog', '/dʒɒɡ/'], ['walk a dog', '/ˌwɔːk ə ˈdɒɡ/'], ['path', '/pɑːθ/'], ['cap', '/kæp/'],
  ['briefcase', '/ˈbriːfkeɪs/'], ['backpack', '/ˈbækpæk/'], ['look at a phone', '/lʊk ət ə ˈfəʊn/'], ['city street', '/ˈsɪti striːt/']];

const FRAME = `<table class="lt frame"><tr><th>Phần</th><th>Nói gì?</th><th>Mẫu câu</th><th>Số câu</th></tr>
  <tr class="p1"><td><b>① Mở đầu</b></td><td>Tranh chụp ở đâu?</td><td>${S('This is a picture of')} + nơi chốn.<br>${S('This picture was taken in')} / at…</td><td>1</td></tr>
  <tr class="p2"><td><b>② Người + hành động</b></td><td>Ai? Đang làm gì? Mặc gì?</td><td>A woman <b>is</b> + V-ing… / ${S("She's wearing")}…</td><td>2–3</td></tr>
  <tr class="p3"><td><b>③ Đồ vật xung quanh</b></td><td>Có gì nữa trong tranh?</td><td>There is / There are + vật + giới từ + nơi chốn (Bài 4)</td><td>1</td></tr></table>`;

export default {
  id: 'lesson-05',
  title: 'Lesson 5',
  skill: 'speaking',
  subtitle: 'Describe a picture (Q3–4) · Tả người + hành động · Trang phục · Câu cứu hộ khi quên từ',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <div class="rule"><b>Đề thi Q3–4:</b> mỗi câu 1 tranh. <b>45 giây chuẩn bị, 30 giây nói.</b> Giám khảo chấm phát âm, ngữ pháp, từ vựng và sự mạch lạc.</div>
      <p><b>Hôm nay học theo thứ tự:</b> (0) nghe câu mẫu → (1) động từ hành động → (2) trang phục, người làm việc → (3) nói câu tả người cho đúng → (4) câu cứu hộ khi quên từ → (5) khung nói 30 giây → (6) thi thử Q3–4.</p>` },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Câu trả lời mẫu' },
    { t: 'html', html: `<p>Nghe câu trả lời mẫu (khoảng 30 giây). Để ý câu trả lời có <b>3 phần</b>.</p>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div class="three">
          <p>${S('🔊 Nghe cả đoạn', "This is a picture of a science class. Two students are doing an experiment at a table. The young man is wearing safety glasses, and he's holding a small bottle. The woman next to him is looking at the experiment. There are some bottles and glasses on the table.")}</p>
          <p class="p1"><b>① Mở đầu (nơi chốn):</b> ${S('This is a picture of a science class.')}</p>
          <p class="p2"><b>② Người + hành động:</b> ${S('Two students are doing an experiment at a table.')} ${S("The young man is wearing safety glasses, and he's holding a small bottle.")} ${S('The woman next to him is looking at the experiment.')}</p>
          <p class="p3"><b>③ Đồ vật xung quanh:</b> ${S('There are some bottles and glasses on the table.')}</p>
        </div></div>
      <p><i>Phần ② là phần dài nhất và quan trọng nhất. Hôm nay tập trung luyện phần này.</i></p>` },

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
    vocab('v2', V2),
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
    { t: 'h1', text: '3. Nói câu tả người cho đúng' },
    { t: 'html', html: `<p>Ở Bài 2 đã học viết câu <b>S + is/are + V-ing</b>. Khi <b>nói</b>, có 3 điểm cần chú ý:</p>
      <table class="lt"><tr><th>Điểm cần chú ý</th><th>Giải thích</th><th>Ví dụ</th></tr>
        <tr><td><b>1. Không bỏ is / are</b></td><td>Người Việt hay nói "The man holding…" vì tiếng Việt không có từ tương ứng. Thiếu is/are là lỗi ngữ pháp, bị trừ điểm.</td><td>${S('The man <b>is</b> holding a tray.', 'The man is holding a tray.')}</td></tr>
        <tr><td><b>2. Nói rút gọn cho tự nhiên</b></td><td>he is → <b>he's</b> /hiːz/ · she is → <b>she's</b> /ʃiːz/ · they are → <b>they're</b> /ðeə/ · there is → <b>there's</b> /ðeəz/. Không bắt buộc, nhưng giúp nói nhanh và tự nhiên hơn.</td><td>${S("<b>She's</b> typing on a laptop.", "She's typing on a laptop.")}</td></tr>
        <tr><td><b>3. Đọc rõ đuôi -ing</b></td><td>Đọc <b>/ɪŋ/</b> (âm "ng" ở cuối, như "inh" nhẹ), không đọc thành "in".</td><td>${S('holding')} /ˈhəʊldɪŋ/, not "hol-din"</td></tr></table>
      <div class="rule"><b>Gọi người không biết tên:</b> a man · a woman · a young man · an old woman · two people · a group of people · a worker · a customer. Người thứ hai: <b>another man</b> / <b>the other woman</b>.</div>` },
    { t: 'ex', id: 'ex3', title: 'Exercise 3. Nói nhanh. Biến gợi ý thành câu nói hoàn chỉnh trong 5 giây. Dùng dạng rút gọn khi có thể.',
      ungraded: true, revealLabel: '💡 Xem câu gợi ý (nói xong mới mở)',
      cloze: `<ol class="pairs">${['the waiter / serve / coffee', 'two workers / stand / next to the shelves', 'the dentist / point at / the screen',
        'a woman / sit / in a chair', 'the chefs / wear / white uniforms', 'a customer / talk to / the cashier']
        .map((c) => `<li><span class="kw">${c}</span></li>`).join('')}</ol>`,
      reveal: `<ol class="pairs">${["The waiter's serving coffee.", 'Two workers are standing next to the shelves.', "The dentist's pointing at the screen.",
        "A woman's sitting in a chair.", 'The chefs are wearing white uniforms.', "A customer's talking to the cashier."]
        .map((c) => `<li>${S(c)}</li>`).join('')}</ol>` },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. Khi quên từ: câu cứu hộ' },
    { t: 'html', html: `<p><b>Vấn đề:</b> đang nói thì quên một từ, và dừng lại rất lâu. Im lặng trong lúc nói sẽ bị trừ điểm nhiều hơn là dùng một từ đơn giản.
      <b>Cách giải quyết:</b> không cần đúng tên của vật, hãy <b>tả vật đó</b> bằng từ dễ.</p>
      <table class="lt"><tr><th>Cách nói</th><th>Dùng khi</th><th>Ví dụ</th></tr>
        <tr><td><b>a kind of</b> + từ chung</td><td>Biết vật đó thuộc loại gì</td><td>${S('a kind of machine')} · ${S('some kind of equipment')}</td></tr>
        <tr><td><b>something for</b> + V-ing</td><td>Biết vật đó dùng để làm gì</td><td>${S('something for looking at very small things')}</td></tr>
        <tr><td><b>it looks like</b> + a/an…</td><td>Vật đó giống một thứ khác</td><td>${S('It looks like a small hat.')}</td></tr>
        <tr><td><b>từ chung</b></td><td>Không nhớ tên cụ thể</td><td>equipment, tool, machine, device, container, food, drink</td></tr>
        <tr><td><b>I think</b> / <b>maybe</b></td><td>Không chắc chắn</td><td>${S("I think she's a scientist.")} ${S("Maybe they're in a lab.")}</td></tr></table>
      <p><b>Học thuộc 5 từ chung:</b></p>` },
    vocab('v4', V4G),
    { t: 'ex', id: 'ex4', title: 'Exercise 4. Look at Photo E. Nói về 4 thứ dưới đây mà KHÔNG dùng tên chính xác. Dùng câu cứu hộ.',
      ungraded: true, side: side('e', 'PHOTO E'), revealLabel: '💡 Xem câu gợi ý và tên chính xác (nói xong mới mở)',
      cloze: `<ol class="pairs"><li>cái máy trên bàn, bên phải (người đàn ông đang nhìn vào)</li><li>thứ hai người đội trên đầu</li>
        <li>những chiếc đĩa nhỏ màu xanh trên bàn</li><li>áo khoác trắng hai người đang mặc</li></ol>`,
      reveal: `<ol class="pairs">
        <li>${S("It's a kind of machine for looking at very small things.")} → <b>${S('microscope')}</b> /ˈmaɪkrəskəʊp/</li>
        <li>${S("They're wearing something on their heads. It looks like a thin hat.")} → <b>${S('hairnet')}</b> /ˈheənet/</li>
        <li>${S('There are some small blue containers on the table.')} → <b>${S('petri dish')}</b> /ˈpetri dɪʃ/</li>
        <li>${S("They're wearing long white coats.")} → <b>${S('lab coat')}</b> /ˈlæb kəʊt/</li></ol>` },

    // ---------------------------------------------------------------- 5
    { t: 'h1', text: '5. Khung nói 30 giây' },
    { t: 'html', html: `${FRAME}
      <div class="rule"><b>45 giây chuẩn bị:</b> không viết câu. Nhìn tranh và nói thầm <b>5 từ khóa</b>: 1 nơi chốn · 2 người + hành động · 1 trang phục · 1 đồ vật.
        Ví dụ với tranh Sample: <i>science class · students – experiment · man – holding bottle · safety glasses · bottles on table</i>.</div>
      <p><b>Còn thời gian?</b> Thêm 1 chi tiết (màu sắc, số người). <b>Hết ý trước 30 giây?</b> Nói lại câu ③ với một vật khác. Không im lặng.</p>` },
    { t: 'h2', text: 'Exercise 5. Look at Photo H. Học từ gợi ý, điền khung, rồi nói trong 30 giây.' },
    vocab('v5', V5),
    { t: 'ex', id: 'ex5', title: 'Điền khung (Photo H), rồi bấm 🎙 để nói như thi thật.', ungraded: true, clozeKind: 'note',
      side: side('h', 'PHOTO H'), revealLabel: '💡 Xem bài nói gợi ý',
      cloze: `<ol class="frame-fill">
        <li><span class="tag">①</span> This is a picture of [[1]].</li>
        <li><span class="tag">②</span> A cashier is [[2]].</li>
        <li><span class="tag">②</span> She's wearing [[3]].</li>
        <li><span class="tag">②</span> The customer is [[4]].</li>
        <li><span class="tag">③</span> There is / There are [[5]].</li></ol>`,
      reveal: `<p>${S('This is a picture of a checkout in a supermarket. A cashier is helping a customer. She\'s wearing a green vest. The customer is talking to her and paying for her things. There is a cash register on the counter.')}</p>`,
      speak: rec('🎙 Nói Photo H (45 giây chuẩn bị · 30 giây nói)', 'h', 'Photo H — Describe the picture.') },

    // ---------------------------------------------------------------- 6
    { t: 'h1', text: '6. TOEIC Q3–4: Describe a picture' },
    { t: 'html', html: '<p><b>Từ gợi ý</b> — đọc nhanh trước khi bấm giờ:</p>' },
    vocab('v6', V6),
    { t: 'html', html: '<p><b>Exercise 6.</b> 45 seconds to prepare, 30 seconds to speak for each picture. Bấm 🎙 để thu âm như thi thật.</p>' },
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
      { t: 'html', html: `<p>Bài về nhà có 4 phần, làm theo thứ tự: <b>A. Từ vựng → B. Câu cứu hộ → C. Tả tranh mới → D. Làm lại và tự kiểm tra</b>.
        Phần C đi từ dễ đến khó: viết từng câu → chuẩn bị từ khóa rồi nói → nói như thi thật.</p>
        <p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>` },

      { t: 'h2', text: 'A. Từ vựng', for: ['hv1', 'hw2', 'hw3a', 'hv3', 'hw3b'] },
      vocab('hv1', [...VERBS.map(([, w, ipa]) => [w, ipa]), ...V4, ...V2, ...V4G, ...V4N],
        'HW 1. Viết nghĩa tiếng Việt cho các từ ở mục 1, 2 và 4 (bấm ✓ Kiểm tra nghĩa để xem đúng chưa). Đọc to mỗi từ 3 lần theo IPA.'),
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
        box: ['watching', 'connecting', 'sitting', 'leaning', 'wearing'],
        items: blanks([
          '1. The younger man is ___ over the desk.',
          '2. He is ___ a white shirt.',
          '3. He is ___ the computer cables.',
          '4. The older man is ___ behind the desk.',
          '5. He is ___ the younger man.',
        ]) },

      { t: 'h2', text: 'B. Câu cứu hộ', for: ['hw4'] },
      { t: 'ex', id: 'hw4', title: 'HW 4. Nói 1 câu tiếng Anh để tả mỗi vật, KHÔNG dùng tên của nó. Viết câu vào ô, rồi thu âm cả 5 câu.',
        ungraded: true, intro: "Gợi ý: It's a kind of… / It's something for + V-ing… / It looks like…",
        items: ['1. cái dập ghim', '2. máy bán hàng tự động', '3. xe nâng hàng trong kho', '4. cái thang', '5. máy chiếu']
          .map((q, i) => ({ id: String(i + 1), q, kind: 'note' })),
        speak: { task_type: 'respond_questions', label: '🎙 Thu âm HW 4 (5 câu)', prompt: 'HW 4 — Describe each thing without its name: 1. stapler · 2. vending machine · 3. forklift · 4. ladder · 5. projector' } },

      { t: 'h2', text: 'C. Tả tranh mới', for: ['hv5', 'hw5', 'hv6', 'hw6', 'hv7', 'hw7a', 'hw7b'] },
      { t: 'html', for: ['hv5', 'hw5'], html: '<h3>HW 5. Bước 1 – Viết từng câu</h3><p>Look at Picture K1. For each person (A–D), write what he/she is doing and wearing.</p>' },
      vocab('hv5', H5),
      { t: 'ex', id: 'hw5', title: 'Picture K1 · Người A–D đang làm gì? Đang mặc gì?', ungraded: true, clozeKind: 'note',
        side: side('k1', 'PICTURE K1'),
        cloze: `<table class="lt parts"><tr><th>Người</th><th>Đang làm gì? (is + V-ing)</th><th>Đang mặc gì? (wearing…)</th></tr>${
          ['A', 'B', 'C', 'D'].map((p) => `<tr><td><b>${p}</b></td><td>[[${p.toLowerCase()}1]]</td><td>[[${p.toLowerCase()}2]]</td></tr>`).join('')}</table>
          <p class="muted">Viết xong, đọc to 4 câu, rồi thêm câu mở đầu "This is a picture of…" và nói lại cả đoạn.</p>`,
        speak: rec('🎙 Nói cả đoạn Picture K1', 'k1', 'HW 5 — Picture K1. Describe the picture.') },

      { t: 'html', for: ['hv6', 'hw6'], html: '<h3>HW 6. Bước 2 – Chuẩn bị từ khóa rồi nói</h3><p>Look at Picture K2. Write ONE or TWO words in each box (không viết câu). Then record 30 seconds.</p>' },
      vocab('hv6', H6),
      { t: 'ex', id: 'hw6', title: 'Picture K2 · từ khóa (1–2 từ mỗi ô)', ungraded: true, clozeKind: 'note',
        side: side('k2', 'PICTURE K2'),
        cloze: `<table class="lt parts kwtable">
          <tr><td><b>① Nơi chốn</b></td><td>[[p1]]</td></tr>
          <tr><td><b>② Người 1 + hành động</b></td><td>[[p2]]</td></tr>
          <tr><td><b>② Người 2, 3 + hành động</b></td><td>[[p3]]</td></tr>
          <tr><td><b>② Trang phục / chi tiết</b></td><td>[[p4]]</td></tr>
          <tr><td><b>③ Đồ vật</b></td><td>[[p5]]</td></tr></table>`,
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
      { t: 'html', for: ['hw8a', 'hw8b'], html: '<h3>HW 8. Làm lại Q3 và Q4 của Exercise 6</h3><p>Sửa theo nhận xét của giáo viên, rồi thu âm lại mỗi tranh 30 giây.</p>' },
      { t: 'ex', id: 'hw8a', title: 'Photo I (Q3)', ungraded: true,
        cloze: photoBox([['i', 'PHOTO I']], 'big'),
        speak: rec('🎙 Thu âm lại Photo I', 'i', 'HW 8 — Photo I (Q3). Describe the picture.') },
      { t: 'ex', id: 'hw8b', title: 'Photo G (Q4)', ungraded: true,
        cloze: photoBox([['g', 'PHOTO G']], 'big tall'),
        speak: rec('🎙 Thu âm lại Photo G', 'g', 'HW 8 — Photo G (Q4). Describe the picture.') },
      { t: 'ex', id: 'hw9', title: 'HW 9. Nghe lại các bản thu và tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true,
        options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th></th><th>K2</th><th>K3</th><th>K4</th><th>I</th><th>G</th></tr>${[
          'Có câu mở đầu "This is a picture of…"', 'Mỗi câu về người đều có is/are + V-ing', 'Có ít nhất 1 câu "wearing…"',
          'Có 1 câu There is / There are', 'Quên từ thì dùng câu cứu hộ, không im lặng', 'Nói gần đủ 30 giây',
        ].map((r, i) => `<tr><td>${r}</td>${['k2', 'k3', 'k4', 'i', 'g'].map((c) => `<td>[[${c}${i + 1}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Bài nói có nhiều cách trả lời đúng. Câu của em không cần giống hệt mẫu: chỉ cần đúng tranh, đúng is/are + V-ing và nói đủ thời gian. Bấm vào câu để nghe.</i></p>
        <h3>HW 4 · Câu cứu hộ</h3>
        <table class="lt"><tr><th>Vật</th><th>Câu cứu hộ</th><th>Tên đúng</th></tr>
          <tr><td>1</td><td>${S("It's a small tool for putting papers together.")}</td><td>${S('stapler')} /ˈsteɪplə/</td></tr>
          <tr><td>2</td><td>${S("It's a kind of machine. You put money in it and get drinks or snacks.")}</td><td>${S('vending machine')} /ˈvendɪŋ məˌʃiːn/</td></tr>
          <tr><td>3</td><td>${S("It's a kind of vehicle for lifting heavy boxes in a warehouse.")}</td><td>${S('forklift')} /ˈfɔːklɪft/</td></tr>
          <tr><td>4</td><td>${S("It's something for climbing up to high places.")}</td><td>${S('ladder')} /ˈlædə/</td></tr>
          <tr><td>5</td><td>${S("It's a machine that shows pictures on a wall or a screen.")}</td><td>${S('projector')} /prəˈdʒektə/</td></tr></table>
        <h3>HW 5 · Picture K1</h3>
        <table class="lt"><tr><th>Người</th><th>Đang làm gì?</th><th>Đang mặc gì?</th></tr>
          <tr><td>A</td><td>${S('The barista is handing a cup of coffee to a customer.')} / ${S("He's working behind the counter.")}</td><td>${S("He's wearing a white shirt and a green apron.")}</td></tr>
          <tr><td>B</td><td>${S("A woman is taking her coffee from the barista.")} / ${S("She's standing at the counter.")}</td><td>${S("She's wearing a red top and blue jeans.")}</td></tr>
          <tr><td>C</td><td>${S('A man is typing on his laptop.')} / ${S("He's sitting at a table.")}</td><td>${S("He's wearing glasses and a blue shirt.")}</td></tr>
          <tr><td>D</td><td>${S('A woman is holding a cup.')} / ${S("She's drinking something.")}</td><td>${S("She's wearing a yellow top.")}</td></tr></table>
        ${sample('Cả đoạn (mẫu):', "This is a picture of a café. A barista is handing a cup of coffee to a customer. He's wearing a green apron. The customer is standing at the counter. On the left, a man is typing on his laptop, and a woman is holding a cup. There's a big menu board on the wall.")}
        <h3>HW 6 · Picture K2</h3>
        <table class="lt"><tr><th>① Nơi chốn</th><th>② Người 1</th><th>② Người 2, 3</th><th>② Chi tiết</th><th>③ Đồ vật</th></tr>
          <tr><td>meeting room</td><td>woman – pointing – chart</td><td>two men – sitting – table</td><td>woman – red top</td><td>clock – wall</td></tr></table>
        ${sample('Cách 1:', "This is a picture of a meeting in an office. A woman is standing in front of a whiteboard, and she's pointing at a chart. Two men are sitting at a table. One man is taking notes, and the other man is holding a cup. There's a clock on the wall.")}
        ${sample('Cách 2:', "This picture was taken in a meeting room. A woman in a red top is giving a presentation. She's pointing at a chart on the whiteboard. Two coworkers are listening to her. There's a laptop on the table.")}
        <h3>HW 7 · Picture K3 và K4</h3>
        ${sample('K3 · Cách 1:', "This picture was taken in a park. An old man is sitting on a bench, and he's reading a newspaper. A woman in an orange shirt and a red cap is jogging on the path. Behind her, a man is walking his dog. There are some big trees in the park.")}
        ${sample('K3 · Cách 2:', 'This is a picture of a sunny day in a park. Three people are enjoying the weather. A woman is running, and a man is walking with his dog. On the left, an old man with glasses is reading on a bench.')}
        ${sample('K4 · Cách 1:', 'This is a picture of a city street. Three people are standing near a bus stop. The man on the left is holding a briefcase. The woman is looking at her phone, and the young man is wearing a backpack. A yellow bus is coming.')}
        ${sample('K4 · Cách 2:', "This picture was taken at a bus stop in a city. Some people are waiting for the bus. I think they're going to work or school. There are some tall buildings behind them, and there's a yellow bus on the street.")}
        <h3>HW 8 · Photo I và Photo G</h3>
        ${sample('I · Cách 1:', "This is a picture of a food truck on a street. A woman in a yellow sweater is standing at the window of the truck. She's ordering something from a man inside. On the left, a man is walking and looking at the truck. There's a menu board on the side of the truck.")}
        ${sample('I · Cách 2:', 'This picture was taken on a city street. There\'s a blue food truck with the words "Snacks and Drinks". A woman is buying food, and the man in the truck is talking to her. Another man is walking toward the truck.')}
        ${sample('G · Cách 1:', "This picture was taken in an art studio. A woman is painting a picture. She's standing in front of a big canvas, and she's holding a brush in her hand. The room is quite dark.")}
        ${sample('G · Cách 2:', "This is a picture of an artist at work. She's wearing a light shirt, and she's painting on a canvas. I think she's working on a new painting. There are some lamps above her.")}` },
    ],
  },
};
