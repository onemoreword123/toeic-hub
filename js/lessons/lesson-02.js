// Lesson 2 — Writing Q1–5 Write a sentence based on a picture · S + is/are + V-ing + O  (bản v4)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-02/photo-${x}.jpg`;
const S = (w) => `<span class="say" title="Bấm để nghe">${w}</span>`;

// bảng từ: [từ, IPA] → ô ghi nghĩa, 🔊 đọc đúng từ (không đọc IPA)
const vocab = (id, words, title = 'Ghi nghĩa · bấm 🔊 để nghe phát âm') => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w, kind: 'note' })),
});
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));
const sentences = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'sentence' }));
const photos = (letters) => ({ t: 'photos', items: letters.map((x) => [x.toUpperCase(), P(x)]) });

// Ô viết câu kèm tranh (Ex 6, Ex 7, HW 4)
const pic = (photo, label, n, words, ids) => `
  <div class="wpic"><figure><img src="${P(photo)}" alt="Photo ${label}" loading="lazy">
    <figcaption>PHOTO ${label}</figcaption></figure>
    <div><p class="wpic-q">${n ? `<b>${n}.</b> ` : ''}<span class="kw">${words}</span></p>
    ${ids.map((id) => `[[${id}]]`).join('')}</div></div>`;

const V1_THINGS = [['box', '/bɒks/'], ['laptop', '/ˈlæptɒp/'], ['desk', '/desk/'], ['key', '/kiː/'], ['grill', '/ɡrɪl/'],
  ['meat', '/miːt/'], ['guitar', '/ɡɪˈtɑː/'], ['bench', '/bentʃ/'], ['snow', '/snəʊ/'], ['display', '/dɪˈspleɪ/']];
const V1_ACTIONS = [['unpack', '/ʌnˈpæk/'], ['use', '/juːz/'], ['write', '/raɪt/'], ['hand', '/hænd/'], ['cook', '/kʊk/'],
  ['play', '/pleɪ/'], ['remove', '/rɪˈmuːv/'], ['look at', '/ˈlʊk æt/'], ['hold', '/həʊld/'], ['visit', '/ˈvɪzɪt/']];
const V2 = [['cyclist', '/ˈsaɪklɪst/'], ['graduates', '/ˈɡrædʒuəts/'], ['throw', '/θrəʊ/'], ['cap', '/kæp/'],
  ['hikers', '/ˈhaɪkəz/'], ['sweep', '/swiːp/'], ['leaves', '/liːvz/'], ['shake hands', '/ʃeɪk ˈhændz/']];
const V7 = [['stroller', '/ˈstrəʊlə/'], ['swing', '/swɪŋ/'], ['bridge', '/brɪdʒ/'], ['musicians', '/mjuˈzɪʃnz/']];
const HW_NEW = [['notes', '/nəʊts/'], ['wall', '/wɔːl/'], ['point at', '/ˈpɔɪnt æt/'], ['hold up', '/həʊld ˈʌp/'],
  ['restaurant', '/ˈrestrɒnt/'], ['road', '/rəʊd/'], ['hill', '/hɪl/'], ['railway track', '/ˈreɪlweɪ træk/'],
  ['lie across', '/laɪ əˈkrɒs/'], ['doctor', '/ˈdɒktə/'], ['patient', '/ˈpeɪʃnt/'], ['type', '/taɪp/'],
  ['glasses', '/ˈɡlɑːsɪz/'], ['meeting', '/ˈmiːtɪŋ/'], ['stand', '/stænd/'], ['next to', '/ˈnekst tə/']];
const V_HW4 = [['bus stop', '/ˈbʌs stɒp/'], ['wait for', '/ˈweɪt fə/'], ['ATM', '/ˌeɪ tiː ˈem/'], ['take out', '/teɪk ˈaʊt/'],
  ['cash', '/kæʃ/'], ['bed', '/bed/'], ['taxi', '/ˈtæksi/'], ['traffic', '/ˈtræfɪk/']];

export default {
  id: 'lesson-02',
  title: 'Lesson 2',
  skill: 'writing',
  subtitle: 'Write a sentence based on a picture (Q1–5) · S + is/are + V-ing + O',
  blocks: [
    { t: 'html', html: '<p class="muted">Bấm vào chữ có gạch chấm hoặc nút 🔊 để nghe phát âm. Bấm vào ảnh để phóng to.</p>' },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Câu mẫu' },
    { t: 'html', html: `
      <div class="wpic"><figure><img src="${P('s')}" alt="Sample" loading="lazy"><figcaption>SAMPLE</figcaption></figure>
        <div><p>Từ cho sẵn: <span class="kw">students / teacher</span></p>
        <p>Câu trả lời: <i>${S('The students are listening to the teacher.')}</i></p>
        <p class="muted">S = The students · V = are listening · O = to the teacher</p></div></div>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Grammar: khung câu tả tranh' },
    { t: 'html', html: `
      <p><b>Dùng khi nào?</b> Mỗi câu Q1–5 chỉ cần <b>1 câu đơn đúng</b>. Tranh cho thấy việc <b>đang xảy ra</b>,
        nên dùng thì hiện tại tiếp diễn. Câu có 3 phần, viết theo đúng thứ tự:</p>
      <table class="lt"><tr><th>Phần</th><th>Là gì?</th><th>Ví dụ</th></tr>
        <tr><td><b>S</b> – Chủ ngữ</td><td>Ai / cái gì. Luôn đứng đầu câu.</td><td>A man · The children · Two women</td></tr>
        <tr><td><b>V</b> – Động từ</td><td>Làm gì: <b>is/are + V-ing</b>.</td><td>is reading · are playing</td></tr>
        <tr><td><b>O</b> – Tân ngữ</td><td>Cái gì, đứng sau động từ.</td><td>a book · football · water</td></tr>
        <tr><td>(+ nơi chốn)</td><td>Không bắt buộc, thêm vào cuối câu.</td><td>in a park · on a chair</td></tr></table>
      <p class="rule"><b>Công thức:</b> S + is/are + V-ing + O. → ${S('A man is reading a book.')}
        <span class="muted">(A man = S · is reading = V · a book = O)</span> Viết hoa chữ đầu, kết thúc bằng dấu chấm.</p>` },
    { t: 'h2', text: '1.1 is hay are?' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Chủ ngữ</th><th>Dùng</th><th>Ví dụ</th></tr>
        <tr><td>Số ít: a man, the woman, the family, a girl</td><td><b>is</b></td><td>A girl <b>is</b> drinking water.</td></tr>
        <tr><td>Số nhiều: two men, the children, people, students</td><td><b>are</b></td><td>The children <b>are</b> playing football.</td></tr></table>` },
    { t: 'h2', text: '1.2 Cách thêm -ing' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Quy tắc</th><th>Ví dụ</th></tr>
        <tr><td>Thường: thêm -ing</td><td>read → reading, play → playing, drink → drinking</td></tr>
        <tr><td>Từ tận cùng bằng -e câm: bỏ e rồi thêm -ing</td><td>write → writing, ride → riding, use → using</td></tr>
        <tr><td>1 nguyên âm + 1 phụ âm ở cuối (từ ngắn): gấp đôi phụ âm</td><td>sit → sitting, run → running, swim → swimming</td></tr></table>` },

    { t: 'ex', id: 'ex1', title: 'Exercise 1. Write is / are + the -ing form of the verb.',
      items: blanks([
        '1. A man ___ (read) a book.',
        '2. The children ___ (play) football.',
        '3. A girl ___ (drink) water.',
        '4. The students ___ (write) notes.',
        '5. A woman ___ (sit) on a chair.',
        '6. Two boys ___ (run) in a park.',
      ]) },
    { t: 'ex', id: 'ex2', title: 'Exercise 2. Put the words in the correct order.',
      items: sentences([
        '1. a book / is / reading / a man',
        '2. are / the children / football / playing',
        '3. a woman / coffee / is / drinking',
        '4. writing / the students / are / notes',
        '5. is / a girl / a bicycle / riding',
      ]) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Vocabulary 1: everyday activities' },
    photos('abcdefgh'.split('')),
    { t: 'h2', text: 'Things' },
    vocab('v1', V1_THINGS),
    { t: 'h2', text: 'Actions' },
    vocab('v2', V1_ACTIONS),

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Which photo shows it? Choose the letter A–H.', cols: 4, usesLessonPhotos: true,
      options: 'ABCDEFGH'.split(''),
      items: ['playing the guitar', 'unpacking boxes', 'handing a key', 'writing on paper',
        'cooking on a grill', 'removing snow', 'looking at a display', 'using a laptop']
        .map((w, i) => ({ id: String(i + 1), q: `${i + 1}. ${w}`, kind: 'select' })) },
    { t: 'ex', id: 'ex4', title: 'Exercise 4. Complete the sentences with words from the box.', usesLessonPhotos: true,
      box: ['writing', 'using', 'playing', 'removing', 'handing', 'looking', 'cooking', 'unpacking'],
      items: blanks([
        '1. Photo F: A man is ___ the guitar on a bench.',
        '2. Photo A: The family is ___ boxes.',
        '3. Photo D: The man is ___ the woman a key.',
        '4. Photo C: The woman is ___ on a piece of paper.',
        '5. Photo E: A man is ___ meat on a grill.',
        '6. Photo G: A man is ___ snow from his car.',
        '7. Photo H: The children are ___ at a display.',
        '8. Photo B: A man is ___ a laptop.',
      ]) },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Vocabulary 2: từ mới nhanh' },
    { t: 'html', html: '<p>Học nhanh 8 từ để làm bài luyện tập với tranh mới (Photos I–N).</p>' },
    photos('ijklmn'.split('')),
    vocab('v3', V2),

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. Technique: cách làm Q1–5' },
    { t: 'html', html: `
      <p><b>Đề thi:</b> 5 tranh, mỗi tranh có 2 từ cho sẵn. Viết <b>1 câu</b> về tranh, dùng <b>cả 2 từ</b>. Làm 5 câu trong <b>8 phút</b>.</p>
      <table class="lt"><tr><th>Được làm</th><th>Không được làm</th></tr>
        <tr><td>Đổi dạng từ: play → playing, box → boxes</td><td>Bỏ 1 trong 2 từ</td></tr>
        <tr><td>Đổi thứ tự 2 từ</td><td>Viết câu không đúng với tranh</td></tr>
        <tr><td>Thêm từ khác vào câu</td><td>Viết 2 câu cho 1 tranh</td></tr></table>
      <p><b>4 bước cho mỗi câu (khoảng 1,5 phút):</b></p>
      <ul><li><b>Bước 1:</b> Nhìn 2 từ. Từ nào là người/đồ vật (S hoặc O)? Từ nào là hành động (V)?</li>
        <li><b>Bước 2:</b> Nhìn tranh. Ai đang làm gì?</li>
        <li><b>Bước 3:</b> Viết theo khung <b>S + is/are + V-ing + O.</b> Câu ngắn mà đúng tốt hơn câu dài mà sai.</li>
        <li><b>Bước 4:</b> Kiểm tra 4 điểm: đủ 2 từ? có is/are? -ing đúng? viết hoa và dấu chấm?</li></ul>
      <table class="lt"><tr><th>Điểm</th><th>Như thế nào?</th></tr>
        <tr><td><b>3</b></td><td>1 câu, không lỗi ngữ pháp, dùng đúng cả 2 từ, đúng tranh</td></tr>
        <tr><td><b>2</b></td><td>Có lỗi nhỏ nhưng vẫn hiểu được, dùng cả 2 từ, đúng tranh</td></tr>
        <tr><td><b>1</b></td><td>Lỗi làm khó hiểu, hoặc thiếu từ, hoặc không đúng tranh</td></tr>
        <tr><td><b>0</b></td><td>Bỏ trống hoặc viết không liên quan</td></tr></table>` },

    { t: 'ex', id: 'ex5', title: 'Exercise 5. Choose the best sentence (a, b or c). Say why the others are wrong.',
      photos: [['I', P('i')], ['J', P('j')]],
      options: ['a', 'b', 'c'], clozeKind: 'select',
      cloze: [
        ['I', 'cyclist / street', ['A cyclist riding on the street.', 'A cyclist is riding a bicycle on the street.', 'A cyclist is riding in a park.']],
        ['J', 'graduates / throw', ['The graduates are throwing their caps into the air.', 'The graduates is throwing their caps.', 'The graduates are sitting in a classroom.']],
      ].map(([ph, w, opts], i) => `<div class="choice-q"><p><b>${i + 1}. Photo ${ph}</b> · <span class="kw">${w}</span> → [[${i + 1}]]</p>
        <ol type="a">${opts.map((o) => `<li>${o}</li>`).join('')}</ol></div>`).join('') },

    { t: 'ex', id: 'ex6', title: 'Exercise 6. Write one sentence with both words. Use the frame: ___ is/are ___ing ___.',
      clozeKind: 'free',
      cloze: `<div class="wpics">${[['k', 'hikers / mountain'], ['l', 'boy / sweep'], ['m', 'read / newspaper'], ['n', 'shake / hands']]
        .map(([ph, w], i) => pic(ph, ph.toUpperCase(), i + 1, w, [String(i + 1)])).join('')}</div>` },

    // ---------------------------------------------------------------- 5
    { t: 'h1', text: '5. TOEIC Q1–5: Write a sentence based on a picture' },
    vocab('v4', V7),
    { t: 'ex', id: 'ex7', title: 'Exercise 7. Write ONE sentence for each picture. Use both words. Time: 8 minutes.',
      clozeKind: 'free', timer: 480,
      cloze: `<div class="wpics">${[['1', 'men / play'], ['2', 'woman / push'], ['3', 'two children / swing'], ['4', 'man / backpack'], ['5', 'boys / tree']]
        .map(([n, w]) => pic(`t${n}`, n, n, w, [n])).join('')}</div>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 2 — Homework',
    blocks: [
      // ---------- A. Vocabulary
      { t: 'h1', text: 'A. Vocabulary', for: ['hv1', 'hv1b', 'hw2', 'hw3'] },
      { t: 'h2', text: 'HW 1. Viết nghĩa tiếng Việt và đọc to mỗi từ 3 lần theo IPA.', for: ['hv1', 'hv1b'] },
      vocab('hv1', [...V1_THINGS, ...V1_ACTIONS, ...V2, ...V7], 'a) Ôn 32 từ của buổi học (Vocabulary 1, Vocabulary 2, Từ gợi ý Ex 7)'),
      vocab('hv1b', HW_NEW, 'b) Từ mới cho bài về nhà'),

      { t: 'photos', items: [1, 2, 3, 4, 5].map((n) => [`V${n}`, P(`v${n}`)]), for: ['hw2', 'hw5'] },
      { t: 'ex', id: 'hw2', title: 'HW 2. Look at Photos V1–V5. Write the words from the box under the correct photo (2 words for each photo).',
        box: ['hill', 'notes', 'railway track', 'books', 'tables', 'road', 'wall', 'restaurant', 'tree', 'students'],
        cols: 2,
        items: [1, 2, 3, 4, 5].flatMap((n) => ['a', 'b'].map((x) => ({ id: `v${n}${x}`, q: `Photo V${n}: ___`, kind: 'blank' }))) },

      { t: 'ex', id: 'hw3', title: 'HW 3. Complete the sentences with words from the box.',
        box: ['patient', 'sweeping', 'hikers', 'holding', 'box', 'reading', 'visiting', 'bench'],
        items: blanks([
          '1. The ___ are walking up a mountain.',
          '2. A man is ___ a newspaper on the bus.',
          '3. She is putting some books in a ___.',
          '4. An old man is sitting on a ___ in the park.',
          '5. The children are ___ a museum.',
          '6. A woman is ___ a cup of coffee.',
          '7. The boy is ___ leaves in the garden.',
          '8. The doctor is talking to a ___.',
        ]) },

      // ---------- B. Grammar
      { t: 'h1', text: 'B. Grammar', for: ['hw4', 'hw5', 'hw6'] },
      { t: 'html', for: ['hw4', 'hw5', 'hw6'], html: '<p class="rule">Nhắc lại: <b>S + is/are + V-ing + O.</b> Số ít → <b>is</b>, số nhiều → <b>are</b>. Bỏ e câm (write → writing), gấp đôi phụ âm (sit → sitting).</p>' },
      { t: 'ex', id: 'hw4', title: 'HW 4. Write the -ing form.', cols: 4,
        intro: 'Chú ý: lie → lying (đổi ie thành y rồi thêm -ing).',
        items: blanks(['play', 'write', 'sit', 'cook', 'ride', 'use', 'throw', 'hold', 'swim', 'read', 'sweep', 'shake', 'type', 'stand', 'lie', 'run']
          .map((w, i) => `${i + 1}. ${w} → ___`)) },
      { t: 'ex', id: 'hw5', title: 'HW 5. Look at Photos V1–V5 again. Write is / are + the -ing form.',
        items: blanks([
          '1. Photo V1: A woman ___ (point) at some notes on the wall.',
          '2. Photo V1: Two people ___ (sit) on chairs.',
          '3. Photo V2: The students ___ (hold) up their books.',
          '4. Photo V3: Many people ___ (eat) in a restaurant.',
          '5. Photo V4: A cyclist ___ (ride) along a road.',
          '6. Photo V5: A big tree ___ (lie) across the railway track.',
        ]) },
      { t: 'ex', id: 'hw6', title: 'HW 6. Put the words in the correct order.',
        items: sentences([
          '1. the wall / is / a man / painting',
          '2. are / the hikers / a hill / walking up',
          '3. a menu / reading / is / a customer',
          '4. their bags / are / the passengers / carrying',
          '5. is / a waiter / food / serving',
          '6. at the board / is / pointing / the teacher',
        ]) },

      // ---------- C. Writing
      { t: 'h1', text: 'C. Writing', for: ['hv7', 'hw7', 'hw8'] },
      { t: 'h2', text: 'HW 7. Learn the new words first. Then write ONE sentence for each picture with both words.', for: ['hv7', 'hw7'] },
      vocab('hv7', V_HW4),
      { t: 'ex', id: 'hw7', title: 'Photos O–R · write ONE sentence for each picture with both words.',
        clozeKind: 'free',
        cloze: `<div class="wpics">${[['o', 'wait / bus'], ['p', 'take out / cash'], ['q', 'family / bed'], ['r', 'taxis / street']]
          .map(([ph, w]) => pic(ph, ph.toUpperCase(), '', w, [ph])).join('')}</div>` },
      { t: 'ex', id: 'hw8', title: 'HW 8. Mini test. Write ONE sentence for each picture. Use both words. Time: 8 minutes. Không xem từ điển.',
        clozeKind: 'free', timer: 480,
        cloze: `<div class="wpics">${[['1', 'doctor / paper'], ['2', 'woman / laptop'], ['3', 'woman / glasses'], ['4', 'meeting / table'], ['5', 'man / bicycle']]
          .map(([n, w]) => pic(`h${n}`, n, n, w, [n])).join('')}</div>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Bài viết (HW 7, HW 8) có nhiều câu đúng. Câu của em không cần giống hệt câu mẫu: chỉ cần đủ 2 từ, đúng ngữ pháp và đúng tranh.</i></p>
        <table class="lt"><tr><th>Tranh · Từ</th><th>Câu đúng (chọn 1 cách)</th></tr>
          <tr><td><b>O</b> · wait / bus</td><td>Some people are waiting for the bus.<br>Three women are waiting for the bus at a bus stop.<br>A woman with an umbrella is waiting for the bus.<br>People are waiting for a bus in the rain.</td></tr>
          <tr><td><b>P</b> · take out / cash</td><td>A man is taking out cash from an ATM.<br>Someone is taking out some cash at an ATM.<br>A person is taking out cash from a machine.</td></tr>
          <tr><td><b>Q</b> · family / bed</td><td>The family is sitting on a bed.<br>A family is relaxing on a bed.<br>The family is playing together on the bed.</td></tr>
          <tr><td><b>R</b> · taxis / street</td><td>Many taxis are driving on the street.<br>Some taxis are waiting at a traffic light on the street.<br>There are many taxis on a busy street.</td></tr></table>
        <p class="muted small"><i>Câu "There are many taxis..." cũng đúng: There is / There are + danh từ dùng để nói "có cái gì ở đâu". Mẫu này sẽ học kỹ ở các buổi sau.</i></p>
        <table class="lt"><tr><th>Tranh · Từ</th><th>Câu đúng (chọn 1 cách)</th></tr>
          <tr><td><b>1</b> · doctor / paper</td><td>The doctor is handing a paper to a patient.<br>A doctor is giving a piece of paper to a patient.<br>A patient is taking a paper from the doctor.</td></tr>
          <tr><td><b>2</b> · woman / laptop</td><td>A woman is using a laptop.<br>A woman is typing on her laptop.<br>A woman is working on a laptop at her desk.</td></tr>
          <tr><td><b>3</b> · woman / glasses</td><td>A woman is holding her glasses.<br>A smiling woman is holding a pair of glasses.<br>The woman is laughing and holding her glasses.</td></tr>
          <tr><td><b>4</b> · meeting / table</td><td>Some people are having a meeting at a table.<br>A group of people are sitting at a table in a meeting.<br>A woman is standing at the table during a meeting.</td></tr>
          <tr><td><b>5</b> · man / bicycle</td><td>A man is standing next to a bicycle.<br>A young man is standing near a bicycle on the street.<br>A man is waiting on the street next to a bicycle.</td></tr></table>
        <p><b>Câu sai thường gặp (đừng viết như thế này):</b></p>
        <table class="lt"><tr><th>Câu sai</th><th>Vì sao sai?</th></tr>
          <tr><td class="bad-ex">A man standing next to a bicycle.</td><td>Thiếu <b>is</b></td></tr>
          <tr><td class="bad-ex">The woman is use a laptop.</td><td>Sau is/are phải là <b>V-ing</b>: is using</td></tr>
          <tr><td class="bad-ex">Some people is having a meeting.</td><td>Chủ ngữ số nhiều → <b>are</b></td></tr>
          <tr><td class="bad-ex">The doctor is talking to a patient.</td><td>Thiếu từ <b>paper</b> → chỉ được 1 điểm</td></tr>
          <tr><td class="bad-ex">a woman is holding her glasses</td><td>Thiếu viết hoa và dấu chấm</td></tr></table>` },
    ],
  },
};
