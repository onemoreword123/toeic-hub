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
      vocab('hv1', [...V1_THINGS, ...V1_ACTIONS, ...V2, ...V7],
        'HW 1. Viết nghĩa tiếng Việt cho các từ ở Vocabulary 1, Vocabulary 2 và Từ gợi ý của Ex 7. Đọc to mỗi từ 3 lần theo IPA.'),
      { t: 'ex', id: 'hw2', title: 'HW 2. Complete the sentences with words from the box.',
        box: ['bench', 'sweeping', 'hikers', 'holding', 'box', 'reading', 'visiting'],
        items: blanks([
          '1. The ___ are walking up a mountain.',
          '2. A man is ___ a newspaper on the bus.',
          '3. She is putting some books in a ___.',
          '4. An old man is sitting on a ___ in the park.',
          '5. The children are ___ a museum.',
          '6. A woman is ___ a cup of coffee.',
          '7. The boy is ___ leaves in the garden.',
        ]) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Write the -ing form.', cols: 3,
        items: blanks(['play', 'write', 'sit', 'cook', 'ride', 'use', 'throw', 'hold', 'swim', 'read', 'sweep', 'shake']
          .map((w, i) => `${i + 1}. ${w} → ___`)) },
      { t: 'h2', text: 'HW 4. New pictures. Learn the new words first. Then write ONE sentence for each picture with both words.' },
      vocab('hv4', V_HW4),
      { t: 'ex', id: 'hw4', title: 'HW 4. Write ONE sentence for each picture with both words.',
        clozeKind: 'free',
        cloze: `<div class="wpics">${[['o', 'wait / bus'], ['p', 'take out / cash'], ['q', 'family / bed'], ['r', 'taxis / street']]
          .map(([ph, w]) => pic(ph, ph.toUpperCase(), '', w, [ph])).join('')}</div>
          <p class="muted"><i>Tự kiểm tra mỗi câu bằng 4 điểm ở Bước 4 trước khi nộp.</i></p>` },
      { t: 'html', html: '<p class="muted small">Tài liệu thêm: Collins, Writing Q1–5, pp. 96–101 (sentence basics, capitalization and punctuation).</p>' },
    ],
  },
};
