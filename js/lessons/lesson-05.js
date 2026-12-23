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
const V3A = [['at the center', '/ət ðə ˈsentə/'], ['in the foreground', '/ɪn ðə ˈfɔːɡraʊnd/'], ['on the left side', '/ɒn ðə ˈleft saɪd/'],
  ['on the right side', '/ɒn ðə ˈraɪt saɪd/'], ['in the background', '/ɪn ðə ˈbækɡraʊnd/'], ['notice', '/ˈnəʊtɪs/']];
const V3B = [['coworkers', '/ˈkəʊwɜːkəz/'], ['tourists', '/ˈtʊərɪsts/'], ['family members', '/ˈfæməli ˌmembəz/'],
  ['classmates', '/ˈklɑːsmeɪts/'], ['calm', '/kɑːm/'], ['busy workday', '/ˈbɪzi ˈwɜːkdeɪ/']];
const V4G = [['equipment', '/ɪˈkwɪpmənt/'], ['tool', '/tuːl/'], ['machine', '/məˈʃiːn/'], ['food', '/fuːd/'], ['things', '/θɪŋz/']];
const V5 = [['cashier', '/kæˈʃɪə/'], ['checkout', '/ˈtʃekaʊt/'], ['cash register', '/ˈkæʃ ˌredʒɪstə/'], ['vest', '/vest/']];
const V6 = [['food truck', '/ˈfuːd trʌk/'], ['buy', '/baɪ/'], ['street', '/striːt/'],
  ['artist', '/ˈɑːtɪst/'], ['paint (v.)', '/peɪnt/'], ['studio', '/ˈstjuːdiəʊ/']];
const H3 = [['fix', '/fɪks/'], ['watch', '/wɒtʃ/'], ['cable', '/ˈkeɪbl/'], ['computer', '/kəmˈpjuːtə/']];
const H5 = [['café', '/ˈkæfeɪ/'], ['barista', '/bəˈrɪstə/'], ['counter', '/ˈkaʊntə/'], ['laptop', '/ˈlæptɒp/']];
const H6 = [['meeting', '/ˈmiːtɪŋ/'], ['office', '/ˈɒfɪs/'], ['chart', '/tʃɑːt/'], ['whiteboard', '/ˈwaɪtbɔːd/']];
const H7 = [['park', '/pɑːk/'], ['bench', '/bentʃ/'], ['run', '/rʌn/'], ['dog', '/dɒɡ/'],
  ['bus stop', '/ˈbʌs stɒp/'], ['wait for', '/ˈweɪt fə/'], ['bus', '/bʌs/'], ['building', '/ˈbɪldɪŋ/']];

// Khung điền 3 phần: mỗi dòng là [số phần, câu có [[id]]]
const frameFill = (rows) => `<ol class="frame-fill">${rows.map(([p, t]) => `<li class="p${p}"><span class="tag">${'①②③'[p - 1]}</span> ${t}</li>`).join('')}</ol>`;

export default {
  id: 'lesson-05',
  title: 'Lesson 5',
  skill: 'speaking',
  subtitle: 'Describe a picture (Q3–4) · Động từ hành động · Trang phục · Khung 3 phần: Mở đầu – Vị trí & chi tiết – Kết',
  blocks: [
    { t: 'html', html: `<p class="muted">Bấm vào chữ có gạch chấm hoặc 🔊 để nghe. Bấm vào ảnh để phóng to.</p>
      <div class="rule"><b>Đề thi Q3–4:</b> mỗi câu 1 tranh. <b>45 giây chuẩn bị, 30 giây nói.</b></div>
      <p><b>Hôm nay học theo thứ tự:</b> (0) giám khảo chấm gì → (1) động từ hành động → (2) trang phục, người làm việc → (3) khung 3 phần → (4) khi quên từ → (5) luyện khung với tranh mới → (6) làm đề.</p>` },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Giám khảo chấm gì? Làm sao được 3 điểm?' },
    { t: 'html', html: `<p>Đây là thang chấm chính thức của ETS cho Q3–4 (dịch sang tiếng Việt):</p>
      <table class="lt"><tr><th>Điểm</th><th>ETS mô tả</th><th>Nghĩa là</th></tr>
        <tr><td><b>3</b></td><td>Tả được những nét chính của tranh. Người nghe có thể phải cố một chút, nhưng nhìn chung hiểu được. Từ vựng và cấu trúc đủ để diễn đạt mạch lạc.</td><td>Nói đúng <b>ở đâu, ai, đang làm gì</b>. Câu đơn giản, đúng, dễ hiểu là đủ.</td></tr>
        <tr><td><b>2</b></td><td>Có liên quan đến tranh, nhưng có chỗ khó hiểu. Từ vựng và cấu trúc hạn chế.</td><td>Thiếu is/are, sai động từ, dừng lâu → người nghe không chắc mình hiểu đúng.</td></tr>
        <tr><td><b>1</b></td><td>Có thể liên quan đến tranh, nhưng rất khó nói thành câu.</td><td>Chỉ nói được từng từ rời: "student… bottle… science".</td></tr></table>
      <div class="rule"><b>Kết luận:</b> để được 3 điểm cần tả những nét chính theo thứ tự hợp lý (chung → chính → phụ → kết). Không cần từ khó hay tả mọi chi tiết. Khoảng 5–6 câu ngắn, đúng, nói rõ là đủ cho 30 giây.</div>
      <h3>So sánh 3 câu trả lời cho cùng một tranh</h3>
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div class="three">
          ${sample('✅ 3 điểm:', 'This picture shows a scene in a science class. At the center, I notice two students. They are doing an experiment. The student on the right is wearing safety glasses. There are a few bottles on the table. Overall, this feels like a busy school day.')}
          <p class="score2"><b>⚠️ 2 điểm:</b> <i>This picture… science. Two student… they do experiment. Bottle on table.</i></p>
          <p class="score1"><b>❌ 1 điểm:</b> <i>Student… school… bottle… experiment.</i></p>
        </div></div>
      <p>Câu trả lời 3 điểm có đủ 3 phần (mở đầu → vị trí & chi tiết → câu kết), câu nào cũng đủ chủ ngữ + động từ (is/are), nên người nghe hình dung được bức tranh.</p>` },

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
    { t: 'h1', text: '3. Khung 3 phần: Mở đầu – Vị trí & chi tiết – Kết' },
    { t: 'html', html: `<p>Bài nói cần đi theo thứ tự hợp lý: nói chung về bức tranh → người/vật chính → người/vật phụ và cảnh nền → câu kết. Mỗi phần có mẫu câu cố định, chỉ cần thay từ.</p>
      <h3 class="part p1">Phần 1 – Mở đầu (1 câu): tranh ở đâu, về việc gì?</h3>
      <table class="lt"><tr><th>Mẫu câu</th><th>Nghĩa</th><th>Ví dụ</th></tr>
        <tr><td><b>${S('This picture shows a scene in')}</b> / at + địa điểm.</td><td>Bức ảnh cho thấy một khung cảnh ở…</td><td>${S('This picture shows a scene in an office.')}</td></tr>
        <tr><td>${S('This photo seems to have been taken indoors')} / outdoors.</td><td>Bức ảnh có vẻ được chụp trong nhà / ngoài trời.</td><td>${S('This photo seems to have been taken outdoors.')}</td></tr>
        <tr><td>${S('It looks like this is a picture of')} + hoạt động.</td><td>Trông như đây là ảnh về…</td><td>${S('It looks like this is a picture of a meeting.')}</td></tr></table>
      <p class="muted">Chỉ cần học thuộc câu đầu tiên. Dùng <b>in</b> với không gian (in an office, in a park), <b>at</b> với một điểm (at a bus stop, at a counter) như Bài 4.</p>
      <h3 class="part p2">Phần 2 – Vị trí & chi tiết (3–4 câu): người chính → người phụ → cảnh nền</h3>` },
    vocab('v3a', V3A),
    { t: 'html', html: `
      <table class="lt"><tr><th>Thứ tự</th><th>Mẫu câu</th><th>Ví dụ</th></tr>
        <tr><td><b>① Người / vật chính</b></td><td>At the center / In the foreground, I notice + người. He / She / They <b>is / are</b> + V-ing.</td><td>${S('At the center, I notice a woman. She is pointing at a chart.')}</td></tr>
        <tr><td><b>② Người phụ</b></td><td>On the left / right side, someone is + V-ing + near + đồ vật.</td><td>${S('On the left side, a man is sitting near a window.')}</td></tr>
        <tr><td><b>③ Đồ vật</b></td><td>There are a few + đồ vật + next to / on + vị trí.</td><td>${S('There are a few cups on the table.')}</td></tr>
        <tr><td><b>④ Cảnh nền</b></td><td>In the background, I can see + cảnh nền.</td><td>${S('In the background, I can see a big window.')}</td></tr></table>
      <p class="muted"><b>foreground</b> = phần gần người xem (phía trước tranh) · <b>background</b> = phần xa (phía sau tranh). Không cần nói đủ ①②③④: ① là bắt buộc, sau đó chọn 2 phần dễ nói nhất.</p>
      <h3 class="part p3">Phần 3 – Suy luận & kết (1 câu)</h3>` },
    vocab('v3b', V3B),
    { t: 'html', html: `
      <table class="lt"><tr><th>Mẫu câu</th><th>Nghĩa</th><th>Dùng khi</th></tr>
        <tr><td>${S('They might be coworkers')} / tourists / family members / classmates.</td><td>Họ có thể là…</td><td>Tranh có nhiều người</td></tr>
        <tr><td>${S('It seems like everyone is enjoying the moment.')}</td><td>Có vẻ ai cũng đang vui.</td><td>Người trong tranh đang cười, nghỉ ngơi</td></tr>
        <tr><td><b>${S('Overall, this feels like a calm afternoon')}</b> / ${S('a busy workday')}.</td><td>Nhìn chung, khung cảnh gợi cảm giác…</td><td>Dùng được cho mọi tranh</td></tr></table>
      <p class="muted">Dùng <b>might / seems / feels like</b> vì đây là đoán, không chắc chắn. Câu "Overall, this feels like…" là câu kết an toàn nhất, học thuộc câu này.</p>
      <h3>Ghép lại: câu trả lời mẫu 30 giây</h3>
      <div class="three">
        <p>${S('🔊 Nghe cả đoạn', 'This picture shows a scene in an office. At the center, I notice a woman. She is pointing at a chart. On the left side, two men are sitting at a table. There are a few papers on the table. They might be coworkers. Overall, this feels like a busy workday.')}</p>
        <p class="p1"><b>① Mở đầu:</b> ${S('This picture shows a scene in an office.')}</p>
        <p class="p2"><b>② Vị trí & chi tiết:</b> ${S('At the center, I notice a woman.')} ${S('She is pointing at a chart.')} ${S('On the left side, two men are sitting at a table.')} ${S('There are a few papers on the table.')}</p>
        <p class="p3"><b>③ Kết:</b> ${S('They might be coworkers.')} ${S('Overall, this feels like a busy workday.')}</p></div>
      <div class="rule"><b>3 nguyên tắc:</b><ul>
        <li>Câu nào cũng có <b>is / are</b>. Không nói "She pointing…", phải nói "She <b>is</b> pointing…".</li>
        <li>Nói cái mình biết. Thấy chi tiết khó thì bỏ qua, chọn chi tiết khác dễ nói hơn.</li>
        <li>Luôn nói câu kết. Còn 5 giây thì nói ngay "Overall, this feels like…" để bài nói trọn vẹn.</li></ul></div>
      <p><b>45 giây chuẩn bị:</b> không viết câu. Nghĩ 4 từ khóa theo thứ tự: nơi chốn – người chính + hành động – 1 vị trí khác (left / right / background) – câu kết. Ví dụ: <i>office – woman, pointing – left: two men – busy workday</i>.</p>` },
    { t: 'ex', id: 'ex3a', title: 'Exercise 3 (a). Nói nhanh. Biến gợi ý thành câu hoàn chỉnh trong 5 giây. Nhớ is / are.',
      ungraded: true, revealLabel: '💡 Xem câu gợi ý (nói xong mới mở)',
      cloze: `<ol class="pairs">${['at the center / the waiter / serve / coffee', 'on the right side / two workers / stand / next to the shelves',
        'in the foreground / the dentist / point at / the screen', 'on the left side / a woman / sit / in a chair', 'in the background / the chefs / cook']
        .map((c) => `<li><span class="kw">${c}</span></li>`).join('')}</ol>`,
      reveal: `<ol class="pairs">${['At the center, the waiter is serving coffee.', 'On the right side, two workers are standing next to the shelves.',
        'In the foreground, the dentist is pointing at the screen.', 'On the left side, a woman is sitting in a chair.', 'In the background, the chefs are cooking.']
        .map((c) => `<li>${S(c)}</li>`).join('')}</ol>` },
    { t: 'ex', id: 'ex3b', title: 'Exercise 3 (b). Câu kết. Look at Photos A–D. Nói 1 câu "They might be…" và 1 câu "Overall, this feels like…" cho mỗi tranh.',
      ungraded: true, side: SIDE_AD(), revealLabel: '💡 Xem câu gợi ý (nói xong mới mở)',
      cloze: '<ol class="pairs" type="A"><li>Photo A</li><li>Photo B</li><li>Photo C</li><li>Photo D</li></ol>',
      reveal: `<ol class="pairs" type="A">${[['They might be friends or coworkers.', 'Overall, this feels like a relaxing morning.'],
        ['They might be coworkers.', 'Overall, this feels like a busy workday.'], ['They might be a dentist and a patient.', 'Overall, this feels like a normal workday.'],
        ['They might be chefs in a restaurant.', 'Overall, this feels like a busy evening.']].map(([a, b]) => `<li>${S(a)} ${S(b)}</li>`).join('')}</ol>` },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. Khi quên từ' },
    { t: 'html', html: `<p>Im lặng lâu sẽ bị trừ điểm nhiều hơn là dùng từ đơn giản. Khi quên tên một vật, dùng 1 trong 3 cách:</p>
      <table class="lt"><tr><th>Cách</th><th>Ví dụ</th></tr>
        <tr><td><b>a kind of</b> + từ chung (machine, equipment, food…)</td><td>${S('There is a kind of machine on the table.')}</td></tr>
        <tr><td><b>something for</b> + V-ing</td><td>${S('She is using something for looking at small things.')}</td></tr>
        <tr><td><b>Bỏ qua</b>, nói vật khác mình biết tên</td><td>${S('There are a few bottles on the table.')}</td></tr></table>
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
    { t: 'h1', text: '5. Luyện khung 3 phần với tranh mới' },
    { t: 'h2', text: 'Exercise 5. Look at Photo H. Học từ gợi ý, điền khung, rồi nói trong 30 giây.' },
    vocab('v5', V5),
    { t: 'ex', id: 'ex5', title: 'Điền khung (Photo H), rồi bấm 🎙 để nói như thi thật.', ungraded: true, clozeKind: 'note',
      side: side('h', 'PHOTO H'), revealLabel: '💡 Xem bài nói gợi ý',
      cloze: frameFill([
        [1, 'This picture shows a scene in / at [[1]].'],
        [2, 'At the center, I notice [[2]]. She is [[3]].'],
        [2, 'On the right side, [[4]].'],
        [2, 'There are a few [[5]] on / next to [[6]].'],
        [3, 'Overall, this feels like [[7]].']]),
      reveal: `<p>${S('This picture shows a scene in a supermarket. At the center, I notice a cashier. She is helping a customer. On the right side, a woman is paying for her things. There are a few products next to the cash register. Overall, this feels like a busy day.')}</p>`,
      speak: rec('🎙 Nói Photo H (45 giây chuẩn bị · 30 giây nói)', 'h', 'Photo H — Describe the picture.') },

    // ---------------------------------------------------------------- 6
    { t: 'h1', text: '6. TOEIC Q3–4: Describe a picture' },
    { t: 'html', html: '<p><b>Từ gợi ý</b> — đọc nhanh trước khi bấm giờ:</p>' },
    vocab('v6', V6),
    { t: 'html', html: '<p><b>Exercise 6.</b> 45 seconds to prepare, 30 seconds to speak for each picture. Dùng khung 3 phần. Bấm 🎙 để thu âm như thi thật.</p>' },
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
        Phần C đi từ dễ đến khó: viết từng câu → điền khung 3 phần rồi nói → nói như thi thật.</p>
        <p class="muted">Câu trả lời mẫu hiện ra sau khi em nộp bài.</p>` },

      { t: 'h2', text: 'A. Từ vựng', for: ['hv1', 'hw2', 'hw3a', 'hv3', 'hw3b'] },
      vocab('hv1', [...VERBS.map(([, w, ipa]) => [w, ipa]), ...V4, ...V2, ...V3A, ...V3B],
        'HW 1. Viết nghĩa tiếng Việt cho các từ ở mục 1, 2 và 3 (bấm ✓ Kiểm tra nghĩa để xem đúng chưa). Đọc to mỗi từ 3 lần theo IPA.'),
      { t: 'html', for: ['hv1'], html: `<div class="rule"><b>Học thuộc 4 mẫu câu:</b> ${S('This picture shows a scene in…')} · ${S('At the center, I notice…')} · ${S('In the background, I can see…')} · ${S('Overall, this feels like…')}</div>` },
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
          <li>At the center, I notice a barista. He is [[a]].</li>
          <li>In the foreground, a woman is [[b]].</li>
          <li>On the left side, a man is [[c]].</li>
          <li>Next to him, a woman is [[d]].</li></ol>
          <p class="muted">Viết xong, thêm câu mở đầu "This picture shows a scene in a café." và câu kết "Overall, this feels like…", rồi nói lại cả đoạn.</p>`,
        speak: rec('🎙 Nói cả đoạn Picture K1', 'k1', 'HW 5 — Picture K1. Describe the picture.') },

      { t: 'html', for: ['hv6', 'hw6'], html: '<h3>HW 6. Bước 2 – Điền khung 3 phần rồi nói</h3><p>Look at Picture K2. Write the sentences, then record 30 seconds.</p>' },
      vocab('hv6', H6),
      { t: 'ex', id: 'hw6', title: 'Picture K2 · điền khung 3 phần', ungraded: true, clozeKind: 'note',
        side: side('k2', 'PICTURE K2'),
        cloze: frameFill([
          [1, 'This picture shows a scene in [[p1]].'],
          [2, 'At the center, I notice [[p2]]. She is [[p3]].'],
          [2, 'On the left side, [[p4]].'],
          [2, 'In the background, I can see [[p5]].'],
          [3, 'They might be [[p6]]. Overall, this feels like [[p7]].']]),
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
      { t: 'html', for: ['hw8a', 'hw8b'], html: '<h3>HW 8. Làm lại Q3 và Q4 của Exercise 6 theo khung 3 phần</h3><p>Thu âm lại mỗi tranh 30 giây.</p>' },
      { t: 'ex', id: 'hw8a', title: 'Photo I (Q3)', ungraded: true,
        cloze: photoBox([['i', 'PHOTO I']], 'big'),
        speak: rec('🎙 Thu âm lại Photo I', 'i', 'HW 8 — Photo I (Q3). Describe the picture.') },
      { t: 'ex', id: 'hw8b', title: 'Photo G (Q4)', ungraded: true,
        cloze: photoBox([['g', 'PHOTO G']], 'big tall'),
        speak: rec('🎙 Thu âm lại Photo G', 'g', 'HW 8 — Photo G (Q4). Describe the picture.') },
      { t: 'ex', id: 'hw9', title: 'HW 9. Nghe lại các bản thu và tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true,
        options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<div class="table-wrap"><table class="lt selfcheck"><tr><th></th><th>K2</th><th>K3</th><th>K4</th><th>I</th><th>G</th></tr>${[
          '① Có câu mở đầu This picture shows a scene in…', '② Có At the center, I notice… + is/are + V-ing',
          '② Có thêm 1 vị trí: left / right side / background', '③ Có câu kết Overall, this feels like…', 'Không im lặng lâu, nói gần đủ 30 giây',
        ].map((r, i) => `<tr><td>${r}</td>${['k2', 'k3', 'k4', 'i', 'g'].map((c) => `<td>[[${c}${i + 1}]]</td>`).join('')}</tr>`).join('')}</table></div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Câu của em không cần giống hệt mẫu: chỉ cần đúng tranh, đúng is/are + V-ing và đủ 4 câu. Mỗi tranh có 2 cách, cả hai đều theo khung 3 phần (đủ 3 điểm). Bấm vào câu để nghe.</i></p>
        <h3>HW 4 · Khi quên từ</h3>
        <table class="lt"><tr><th>Vật</th><th>Câu mẫu</th><th>Tên đúng</th></tr>
          <tr><td>1</td><td>${S("It's a small tool for putting papers together.")}</td><td>${S('stapler')}</td></tr>
          <tr><td>2</td><td>${S("It's a kind of machine for buying drinks.")}</td><td>${S('vending machine')}</td></tr>
          <tr><td>3</td><td>${S("It's something for climbing up.")}</td><td>${S('ladder')}</td></tr>
          <tr><td>4</td><td>${S("It's a kind of machine for showing pictures on a wall.")}</td><td>${S('projector')}</td></tr></table>
        <h3>HW 5 · Picture K1</h3>
        <table class="lt"><tr><th>Người</th><th>Câu mẫu (chọn 1)</th></tr>
          <tr><td>A</td><td>${S('He is giving a cup of coffee to a customer.')} / ${S('He is working behind the counter.')}</td></tr>
          <tr><td>B</td><td>…a woman is ${S('taking her coffee', 'a woman is taking her coffee')}. / …a woman is ${S('standing at the counter', 'a woman is standing at the counter')}.</td></tr>
          <tr><td>C</td><td>…a man is ${S('typing on a laptop', 'a man is typing on a laptop')}. / …a man is ${S('using a laptop', 'a man is using a laptop')}.</td></tr>
          <tr><td>D</td><td>…a woman is ${S('holding a cup', 'a woman is holding a cup')}. / …a woman is ${S('drinking coffee', 'a woman is drinking coffee')}.</td></tr></table>
        ${sample('Cả đoạn (mẫu):', 'This picture shows a scene in a café. At the center, I notice a barista. He is giving a cup of coffee to a customer. On the left side, a man is typing on a laptop. In the background, I can see a big menu. Overall, this feels like a calm afternoon.')}
        <h3>HW 6 · Picture K2</h3>
        ${sample('Cách 1:', 'This picture shows a scene in an office. At the center, I notice a woman. She is pointing at a chart. On the left side, two men are sitting at a table. They might be coworkers. Overall, this feels like a busy workday.')}
        ${sample('Cách 2:', 'It looks like this is a picture of a meeting. At the center, I notice a woman in a red top. She is giving a presentation. On the left side, two men are listening to her. In the background, I can see a clock on the wall. Overall, this feels like a busy workday.')}
        <h3>HW 7 · Picture K3 và K4</h3>
        ${sample('K3 · Cách 1:', 'This picture shows a scene in a park. At the center, I notice a woman. She is running on the path. On the left side, an old man is sitting on a bench. On the right side, a man is walking with a dog. Overall, this feels like a calm afternoon.')}
        ${sample('K3 · Cách 2:', 'This photo seems to have been taken outdoors. In the foreground, I notice a woman in a red cap. She is jogging. On the left side, an old man is reading a newspaper. In the background, I can see some big trees. It seems like everyone is enjoying the moment.')}
        ${sample('K4 · Cách 1:', 'This picture shows a scene at a bus stop. At the center, I notice three people. They are waiting for the bus. On the left side, a yellow bus is coming. In the background, I can see some tall buildings. Overall, this feels like a busy workday.')}
        ${sample('K4 · Cách 2:', 'This photo seems to have been taken outdoors, on a city street. At the center, I notice a woman. She is looking at her phone. On the right side, a young man is wearing a backpack. They might be office workers or students. Overall, this feels like a busy morning.')}
        <h3>HW 8 · Photo I và Photo G</h3>
        ${sample('I · Cách 1:', 'This picture shows a scene on a street. At the center, I notice a food truck. A woman is buying food. On the left side, a man is walking on the street. Overall, this feels like a calm afternoon.')}
        ${sample('I · Cách 2:', 'It looks like this is a picture of a food truck. At the center, I notice a woman in a yellow sweater. She is talking to a man in the truck. On the left side, a man is walking near the truck. They might be customers. Overall, this feels like a relaxing weekend.')}
        ${sample('G · Cách 1:', 'This photo seems to have been taken indoors. At the center, I notice a woman. She is painting a picture. She is holding a brush. Overall, this feels like a quiet evening.')}
        ${sample('G · Cách 2:', 'It looks like this is a picture of an artist at work. In the foreground, I notice a woman. She is painting on a big board. In the background, I can see a lamp. Overall, this feels like a calm evening.')}` },
    ],
  },
};
