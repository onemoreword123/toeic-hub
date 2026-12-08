// Lesson 2 — Writing Q1–5 Write a sentence based on a picture · Câu đơn S + V + O
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const P = (x) => `img/lesson-02/photo-${x}.jpg`;
const S = (w) => `<span class="say" title="Bấm để nghe">${w}</span>`;

const vocab = (id, words) => ({
  t: 'ex', id, title: 'Ghi nghĩa · bấm 🔊 để nghe phát âm', kind: 'vocab', cols: 2, say: true,
  items: words.map((w, i) => ({ id: String(i + 1), q: w, kind: 'note' })),
});
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));
const sentences = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'sentence' }));

// Ô viết câu kèm tranh (dùng cho Ex 7, Ex 8, HW 4)
const pic = (photo, n, words, ids) => `
  <div class="wpic"><figure><img src="${P(photo)}" alt="Photo ${photo.toUpperCase()}" loading="lazy">
    <figcaption>PHOTO ${photo.toUpperCase()}</figcaption></figure>
    <div><p class="wpic-q"><b>${n}.</b> <span class="kw">${words}</span></p>
    ${ids.map((id, i) => `${ids.length > 1 ? `<span class="muted small">${'ab'[i]})</span>` : ''}[[${id}]]`).join('')}</div></div>`;

const EX8 = [['1', 'men / play'], ['2', 'woman / push'], ['3', 'two children / swing'], ['4', 'man / backpack'], ['5', 'boys / tree']];
const CHECK4 = '<p class="rule"><b>Tự kiểm tra 4 điểm:</b> đủ 2 từ? · có is/are? · -ing đúng? · viết hoa đầu câu và có dấu chấm?</p>';

export default {
  id: 'lesson-02',
  title: 'Lesson 2',
  skill: 'writing',
  subtitle: 'Write a sentence based on a picture (Q1–5) · Câu đơn S + V + O',
  blocks: [
    { t: 'html', html: '<p class="muted">Bấm vào chữ có gạch chấm hoặc nút 🔊 để nghe phát âm. Bấm vào ảnh để phóng to.</p>' },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Vocabulary: everyday activities' },
    { t: 'photos', items: 'abcdefgh'.split('').map((x) => [x.toUpperCase(), P(x)]) },
    { t: 'h2', text: '1.1 Things' },
    vocab('v11', ['box', 'laptop', 'bicycle', 'desk', 'key', 'grill', 'guitar', 'bench', 'snow', 'museum']),
    { t: 'h2', text: '1.2 Actions' },
    vocab('v12', ['unpack', 'use', 'write', 'hand (someone something)', 'cook', 'play', 'remove', 'look at', 'carry', 'visit']),

    { t: 'ex', id: 'ex1', title: 'Exercise 1. Which photo shows it? Choose the letter A–H.', cols: 4, usesLessonPhotos: true,
      options: 'ABCDEFGH'.split(''),
      items: ['playing the guitar', 'unpacking boxes', 'handing a key', 'writing on paper',
        'cooking on a grill', 'removing snow', 'looking at a display', 'using a laptop']
        .map((w, i) => ({ id: String(i + 1), q: `${i + 1}. ${w}`, kind: 'select' })) },

    { t: 'ex', id: 'ex2', title: 'Exercise 2. Complete the sentences with words from the box.', usesLessonPhotos: true,
      box: ['writing', 'using', 'playing', 'removing', 'handing', 'looking', 'cooking', 'unpacking'],
      items: blanks([
        '1. Photo F: A man is ___ the guitar.',
        '2. Photo A: The family is ___ boxes.',
        '3. Photo D: The man is ___ the woman a key.',
        '4. Photo C: The woman is ___ on a piece of paper.',
        '5. Photo E: A man is ___ meat on a grill.',
        '6. Photo G: A man is ___ snow from his car.',
        '7. Photo H: The children are ___ at a display.',
        '8. Photo B: A man is ___ a laptop.',
      ]) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Grammar: câu đơn S + V + O' },
    { t: 'html', html: `
      <p><b>Dùng khi nào?</b> Mỗi câu Q1–5 chỉ cần <b>1 câu đơn đúng</b>. Câu đơn có 3 phần, viết theo đúng thứ tự:</p>
      <table class="lt"><tr><th>Phần</th><th>Là gì?</th><th>Ví dụ</th></tr>
        <tr><td><b>S</b> – Chủ ngữ</td><td>Ai / cái gì. Luôn đứng đầu câu.</td><td>A man · The children · Two women</td></tr>
        <tr><td><b>V</b> – Động từ</td><td>Làm gì. Tranh đang diễn ra → dùng <b>is/are + V-ing</b>.</td><td>is playing · are looking</td></tr>
        <tr><td><b>O</b> – Tân ngữ</td><td>Cái gì (đứng sau động từ).</td><td>the guitar · a laptop · boxes</td></tr>
        <tr><td>(+ nơi chốn)</td><td>Không bắt buộc, thêm vào cuối câu.</td><td>on a bench · in a park</td></tr></table>
      <p class="rule"><b>Công thức:</b> S + is/are + V-ing + O. → ${S('A man is playing the guitar.')}
        <span class="muted">(A man = S · is playing = V · the guitar = O)</span></p>` },
    { t: 'h2', text: '2.1 is hay are?' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Chủ ngữ</th><th>Dùng</th><th>Ví dụ</th></tr>
        <tr><td>Số ít: a man, the woman, the family, everyone</td><td><b>is</b></td><td>The family <b>is</b> unpacking boxes.</td></tr>
        <tr><td>Số nhiều: two men, the children, people</td><td><b>are</b></td><td>The children <b>are</b> looking at a display.</td></tr></table>` },
    { t: 'h2', text: '2.2 Cách thêm -ing' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Quy tắc</th><th>Ví dụ</th></tr>
        <tr><td>Thường: thêm -ing</td><td>play → playing, cook → cooking, carry → carrying</td></tr>
        <tr><td>Từ tận cùng bằng -e câm: bỏ e rồi thêm -ing</td><td>write → writing, remove → removing, use → using</td></tr>
        <tr><td>1 nguyên âm + 1 phụ âm ở cuối (từ ngắn): gấp đôi phụ âm</td><td>sit → sitting, run → running, shop → shopping</td></tr></table>` },
    { t: 'h2', text: '2.3 Lỗi hay gặp' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Sai</th><th>Đúng</th><th>Vì sao?</th></tr>
        <tr><td class="bad-ex">The man playing the guitar.</td><td>The man <b>is</b> playing the guitar.</td><td>Thiếu is/are</td></tr>
        <tr><td class="bad-ex">Is cooking on a grill.</td><td><b>A man</b> is cooking on a grill.</td><td>Thiếu chủ ngữ</td></tr>
        <tr><td class="bad-ex">The woman is a key.</td><td>The woman is <b>holding</b> a key.</td><td>Thiếu động từ chính</td></tr>
        <tr><td class="bad-ex">The children is looking at a map.</td><td>The children <b>are</b> looking at a map.</td><td>Chủ ngữ số nhiều → are</td></tr>
        <tr><td class="bad-ex">man is using laptop</td><td><b>A</b> man is using <b>a</b> laptop<b>.</b></td><td>Viết hoa, thiếu a, thiếu dấu chấm</td></tr></table>` },

    { t: 'ex', id: 'ex3', title: 'Exercise 3. Write the S, V and O of each sentence in the table.',
      cloze: `<table class="lt svo"><tr><th>Câu</th><th>S</th><th>V</th><th>O</th></tr>${[
        'A woman is pushing a stroller.', 'Two boys are climbing a tree.', 'The chef is cutting vegetables.',
        'People are watching the musicians.', 'The man is holding an umbrella.',
      ].map((s, i) => `<tr><td>${i + 1}. ${s}</td><td>[[${i + 1}s]]</td><td>[[${i + 1}v]]</td><td>[[${i + 1}o]]</td></tr>`).join('')}</table>` },

    { t: 'ex', id: 'ex4', title: 'Exercise 4. Each sentence has ONE mistake. Write the correct sentence.',
      intro: 'Viết lại cả câu, nhớ viết hoa chữ đầu và có dấu chấm.',
      items: sentences([
        '1. The man playing the guitar.',
        '2. The children is looking at a display.',
        '3. is cooking meat on a grill.',
        '4. A woman is write on a piece of paper.',
        '5. the family is unpacking boxes.',
        '6. A man is removeing snow from his car.',
        '7. Two people is using laptops.',
        '8. The woman is siting at a desk.',
      ]) },

    { t: 'ex', id: 'ex5', title: 'Exercise 5. Put the words in the correct order.',
      items: sentences([
        '1. is / the guitar / a man / playing',
        '2. boxes / are / carrying / two people',
        '3. a key / is / holding / the woman',
        '4. a laptop / is / a man / using',
        '5. are / the children / a museum / visiting',
        '6. snow / is / from his car / removing / a man',
      ]) },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Technique: cách làm Q1–5' },
    { t: 'html', html: `
      <p><b>Đề thi:</b> 5 tranh, mỗi tranh có 2 từ cho sẵn. Viết <b>1 câu</b> về tranh, dùng <b>cả 2 từ</b>. Làm 5 câu trong <b>8 phút</b>.</p>
      <table class="lt"><tr><th>Được làm</th><th>Không được làm</th></tr>
        <tr><td>Đổi dạng từ: play → playing, box → boxes</td><td>Bỏ 1 trong 2 từ</td></tr>
        <tr><td>Đổi thứ tự 2 từ</td><td>Viết câu không đúng với tranh</td></tr>
        <tr><td>Thêm từ khác vào câu</td><td>Viết 2 câu cho 1 tranh</td></tr></table>
      <p><b>4 bước cho mỗi câu (khoảng 1,5 phút):</b></p>
      <ul><li><b>Bước 1:</b> Nhìn 2 từ. Từ nào là danh từ (S hoặc O)? Từ nào là động từ (V)?</li>
        <li><b>Bước 2:</b> Nhìn tranh. Ai đang làm gì?</li>
        <li><b>Bước 3:</b> Viết theo khung <b>S + is/are + V-ing + O.</b> Câu ngắn mà đúng tốt hơn câu dài mà sai.</li>
        <li><b>Bước 4:</b> Kiểm tra 4 điểm: đủ 2 từ? có is/are? -ing đúng? viết hoa và dấu chấm?</li></ul>
      <table class="lt"><tr><th>Điểm</th><th>Như thế nào?</th></tr>
        <tr><td><b>3</b></td><td>1 câu, không lỗi ngữ pháp, dùng đúng cả 2 từ, đúng tranh</td></tr>
        <tr><td><b>2</b></td><td>Có lỗi nhỏ nhưng vẫn hiểu được, dùng cả 2 từ, đúng tranh</td></tr>
        <tr><td><b>1</b></td><td>Lỗi làm khó hiểu, hoặc thiếu từ, hoặc không đúng tranh</td></tr>
        <tr><td><b>0</b></td><td>Bỏ trống hoặc viết không liên quan</td></tr></table>` },

    { t: 'ex', id: 'ex6', title: 'Exercise 6. Choose the best sentence (a, b or c). Say why the others are wrong.',
      intro: 'Chọn đáp án, rồi giải thích miệng với giáo viên vì sao 2 câu kia sai.',
      options: ['a', 'b', 'c'], clozeKind: 'select',
      cloze: [
        ['F', 'man / guitar', ['The man guitar on a bench.', 'A man is playing the guitar.', 'A man is playing the guitar in a kitchen.']],
        ['E', 'cook / grill', ['A man is cooking food on a grill.', 'A man cooking on a grill.', 'A man is cooking in the kitchen.']],
        ['G', 'snow / car', ['Snow is car.', 'A man is washing his car in the sun.', 'A man is removing snow from his car.']],
        ['D', 'key / hand', ['The man is handing the woman a key.', 'The man hand key.', 'The woman is handing the man a phone.']],
      ].map(([ph, w, opts], i) => `<div class="choice-q"><p><b>${i + 1}. Photo ${ph}</b> · <span class="kw">${w}</span> → [[${i + 1}]]</p>
        <ol type="a">${opts.map((o) => `<li>${o}</li>`).join('')}</ol></div>`).join(''),
      usesLessonPhotos: true },

    { t: 'ex', id: 'ex7', title: 'Exercise 7. Write one sentence with both words. Use the frame: ___ is/are ___ing ___.',
      intro: 'Không chấm tự động — giáo viên xem câu của em trực tiếp trên màn hình.', clozeKind: 'free',
      cloze: `<div class="wpics">${[['a', 'family / box'], ['b', 'laptop / use'], ['c', 'woman / write'], ['h', 'children / look at']]
        .map(([ph, w], i) => pic(ph, i + 1, w, [String(i + 1)])).join('')}</div>${CHECK4}`,
      reveal: '<b>Gợi ý:</b> 1. The family is unpacking boxes. · 2. A man is using a laptop. · 3. The woman is writing on a piece of paper. · 4. The children are looking at a display.',
      revealLabel: '💡 Xem câu gợi ý' },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. TOEIC Q1–5: Write a sentence based on a picture' },
    { t: 'ex', id: 'ex8', title: 'Exercise 8. Write ONE sentence for each picture. Use both words. Time: 8 minutes.',
      intro: 'Bấm ⏱ để bắt đầu tính giờ như thi thật.', clozeKind: 'free', timer: 480,
      cloze: `<div class="wpics">${EX8.map(([ph, w]) => pic(ph, ph, w, [ph])).join('')}</div>${CHECK4}` },
    { t: 'html', html: `<p class="rule"><b>Giáo viên chấm (0–3 mỗi câu, tổng /15)</b> theo bảng điểm ở mục 3.
      <b>Lỗi hôm nay:</b> ghi vào ô 📝 Ghi chú kiến thức để lưu vào Sổ tay.</p>` },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 2 — Homework',
    blocks: [
      vocab('hv1', ['box', 'laptop', 'bicycle', 'desk', 'key', 'grill', 'guitar', 'bench', 'snow', 'museum',
        'unpack', 'use', 'write', 'hand (someone something)', 'cook', 'play', 'remove', 'look at', 'carry', 'visit']),
      { t: 'ex', id: 'hw1', title: 'HW 1. Complete the sentences with words from the box.',
        box: ['museum', 'desks', 'snow', 'bicycle', 'box', 'bench'],
        items: blanks([
          '1. She is putting some books in a ___.',
          '2. He is riding a ___ to work.',
          '3. The students are sitting at their ___.',
          '4. An old man is sitting on a ___ in the park.',
          '5. There is a lot of ___ on the road.',
          '6. The children are visiting a ___ today.',
        ]) },
      { t: 'ex', id: 'hw2', title: 'HW 2. Write the -ing form.', cols: 3,
        items: blanks(['play', 'write', 'sit', 'cook', 'run', 'use', 'carry', 'take', 'swim', 'read', 'give', 'shop']
          .map((w, i) => `${i + 1}. ${w} → ___`)) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Write is or are. Then say the S, V and O of each sentence.',
        items: blanks([
          '1. A woman ___ reading a newspaper.',
          '2. Two men ___ carrying a table.',
          '3. The family ___ eating dinner.',
          '4. People ___ waiting for the bus.',
          '5. The children ___ playing football.',
          '6. Everyone ___ wearing a jacket.',
        ]) },
      { t: 'ex', id: 'hw4', title: 'HW 4. Write TWO different sentences for each picture. Use both words in every sentence.',
        clozeKind: 'free',
        cloze: `<div class="wpics">${EX8.map(([ph, w]) => pic(ph, ph, w, [`${ph}a`, `${ph}b`])).join('')}</div>${CHECK4}` },
      { t: 'html', html: `<p class="muted small">Gợi ý thời gian: Ngày 1 — HW 1 + HW 2 · Ngày 2 — HW 3 + HW 4 câu 1–3 · Ngày 3 — HW 4 câu 4–5, ôn 20 từ và bảng Lỗi hay gặp (mục 2.3).
        Tài liệu thêm: Collins, Writing Q1–5, pp. 96–101.</p>` },
    ],
  },
};
