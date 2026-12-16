// Lesson 3 — Speaking Q1–2 Read a text aloud · Đọc tự nhiên: ngắt giữa các phần câu, xuống giọng, đọc đúng số (bản v4)
// Nội dung bài học (không chứa đáp án chấm điểm — đáp án nằm trong database).
const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say}"` : ''}>${w}</span>`;
const blanks = (list) => list.map((q, i) => ({ id: String(i + 1), q, kind: 'blank' }));

const vocab = (id, words, title = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa') => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w, kind: 'note' })),
});
const VOCAB = [['discount', '/ˈdɪskaʊnt/'], ['offer', '/ˈɒfə/'], ['product', '/ˈprɒdʌkt/'], ['quality', '/ˈkwɒləti/'],
  ['service', '/ˈsɜːvɪs/'], ['purchase', '/ˈpɜːtʃəs/'], ['store hours', '/ˈstɔːr aʊəz/'], ['location', '/ləʊˈkeɪʃn/'],
  ['guarantee', '/ˌɡærənˈtiː/'], ['selection', '/sɪˈlekʃn/'], ['receive', '/rɪˈsiːv/'], ['membership card', '/ˈmembəʃɪp kɑːd/']];

// Đoạn văn đã chia cụm: "/" ngắt ngắn, "//" ngắt hết câu. Mỗi cụm bấm được để nghe.
const chunked = (text) => `<p class="chunks">${text.split(/\s*\/\/\s*/).map((sent) =>
  sent.split(/\s*\/\s*/).map((c) => {
    const html = c.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const say = c.replace(/\*\*/g, '').replace(/[➘➚]/g, '').trim();
    return `<span class="say chunk" data-say="${say}" title="Bấm để nghe cụm này">${html}</span>`;
  }).join(' <span class="cut">/</span> ')).join(' <span class="cut">//</span> ')}</p>`;
// nhiều câu đã chia cụm, đánh số
const chunkedList = (list) => `<ol class="pairs">${list.map((t) => `<li>${chunked(t)}</li>`).join('')}</ol>`;

// Bảng "Ai / Làm gì / Ở đâu / Khi nào": ô nhập (prefix = mã ô) hoặc đáp án (rows)
const PART_HEAD = '<tr><th>Câu</th><th>Ai / Cái gì?</th><th>Làm gì?</th><th>Ở đâu?</th><th>Khi nào?</th></tr>';
const partsInput = (n) => `<table class="lt parts">${PART_HEAD}${Array.from({ length: n }, (_, i) =>
  `<tr><td>${i + 1}</td>${['s', 'v', 'p', 't'].map((c) => `<td>[[${i + 1}${c}]]</td>`).join('')}</tr>`).join('')}</table>`;
const partsAnswer = (rows) => `<table class="lt parts">${PART_HEAD}${rows.map((r, i) =>
  `<tr><td>${i + 1}</td>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

const EX2 = ['Our new store opens on Main Street next Monday.',
  'All customers will receive a free gift at the front desk this weekend.',
  'Customers who spend fifty dollars will get free delivery.',
  'Our café serves fresh coffee from seven a.m.',
  "The children's section is located on the second floor."];
const EX2_ANS = [['Our new store', 'opens', 'on Main Street', 'next Monday'],
  ['All customers', 'will receive a free gift', 'at the front desk', 'this weekend'],
  ['Customers who spend fifty dollars', 'will get free delivery', '—', '—'],
  ['Our café', 'serves fresh coffee', '—', 'from seven a.m.'],
  ["The children's section", 'is located', 'on the second floor', '—']];
const EX2_MARKED = ['Our new store / opens / on Main Street / next Monday. ➘',
  'All customers / will receive a free gift / at the front desk / this weekend. ➘',
  'Customers who spend fifty dollars / will get free delivery. ➘',
  'Our café / serves fresh coffee / from seven A-M. ➘',
  "The children's section / is located / on the second floor. ➘"];
const EX3 = ['The museum gift shop is located on the first floor.',
  'Passengers with large bags should wait near Gate 12.',
  'Our summer sale starts on June 1 and ends on June 15.',
  'This weekend, the bakery on Oak Street will give free cookies to all children.',
  'Visitors who want a guided tour can sign up at the information desk.'];
const EX3_MARKED = ['The museum gift shop / is located / on the first floor. ➘',
  'Passengers with large bags / should wait / near Gate Twelve. ➘',
  'Our summer sale / starts on June first / and ends on June fifteenth. ➘',
  'This weekend, / the bakery on Oak Street / will give free cookies / to all children. ➘',
  'Visitors who want a guided tour / can sign up / at the information desk. ➘'];

// Ex 4: bấm vào từng mục để nghe cách đọc (đọc trước, rồi nghe kiểm tra)
const NUMS = [['8:45', 'eight forty-five'], ['6:00', "six o'clock"], ['$12', 'twelve dollars'], ['$3.99', 'three ninety-nine'],
  ['15%', 'fifteen percent'], ['May 21', 'May twenty-first'], ['10 a.m.', 'ten A M'], ['Room 304', 'room three oh four'],
  ['Park St.', 'Park Street'], ['50% off', 'fifty percent off']];

// Ex 5: cặp câu có số — bấm câu để nghe cách đọc
const PAIRS = [
  ['The store opens at 7:30 a.m. on weekdays. On Sundays, it opens at 10:00.',
    'The store opens at seven thirty A M on weekdays. On Sundays, it opens at ten o\'clock.'],
  ['This jacket usually costs $89. Today, it is only $59.99.',
    'This jacket usually costs eighty-nine dollars. Today, it is only fifty-nine ninety-nine.'],
  ['All shoes are 40% off this week. The sale ends on April 14.',
    'All shoes are forty percent off this week. The sale ends on April fourteenth.'],
  ['Our new café is located at 18 River St. Call us at 555-0136 to book a table.',
    'Our new café is located at eighteen River Street. Call us at five five five, oh one three six, to book a table.'],
  ['The meeting will be held in Room 512. It starts at 2:15 p.m. and ends at 4:00.',
    'The meeting will be held in room five twelve. It starts at two fifteen P M and ends at four o\'clock.'],
  ['Over 3,000 customers visited us in 2025. This year, we hope to welcome 5,000.',
    'Over three thousand customers visited us in twenty twenty-five. This year, we hope to welcome five thousand.'],
];
const PAIRS_MARKED = [
  'The store opens / at **seven thirty A-M** / on **weekdays**. ➘ // On **Sundays**, / it opens at **ten o\'clock**. ➘',
  'This **jacket** / usually costs **eighty-nine dollars**. ➘ // **Today**, / it is only **fifty-nine ninety-nine**. ➘',
  'All **shoes** are **forty percent off** / this **week**. ➘ // The **sale** ends / on **April fourteenth**. ➘',
  'Our new **café** is located / at **eighteen River Street**. ➘ // Call us at **five-five-five, oh-one-three-six** / to book a **table**. ➘',
  'The **meeting** will be held / in **Room five-one-two**. ➘ // It starts at **two fifteen P-M** / and ends at **four o\'clock**. ➘',
  'Over **three thousand customers** / visited us / in **twenty twenty-five**. ➘ // This **year**, / we hope to welcome **five thousand**. ➘',
];

const ECHO = 'Attention, / **passengers**. ➘ // The **ten fifteen train** / to **Da Nang** / has been **delayed** / because of **heavy rain**. ➘ // It will now **depart** / from **Platform Four** / at **eleven thirty**. ➘ // **Passengers** who have booked **seats** / in **coaches A and B** / should wait / near the **stairs**. ➘ // **Snacks**, / **drinks**, / and **newspapers** / are **available** / in the **shops** / next to the **main entrance**. ➘ // We apologize for the **delay** / and thank you for your **patience**. ➘';
const ECHO_PLAIN = 'Attention, passengers. The 10:15 train to Da Nang has been delayed because of heavy rain. It will now depart from Platform 4 at 11:30. Passengers who have booked seats in coaches A and B should wait near the stairs. Snacks, drinks, and newspapers are available in the shops next to the main entrance. We apologize for the delay and thank you for your patience.';

const Q1 = 'Are you looking for new furniture for your home? Visit Comfort Living this weekend for our biggest sale of the year. All sofas, tables, and chairs are 30% off. If you spend more than $500, we will deliver your purchase for free. Our stores are open from 9 a.m. to 9 p.m., seven days a week. Don\'t miss this special offer!';
const Q1_MARKED = 'Are you looking for new **furniture** / for your **home**? ➚ // Visit **Comfort Living** / this **weekend** / for our biggest **sale** of the **year**. ➘ // All **sofas**, / **tables**, / and **chairs** / are **thirty percent** off. ➘ // If you spend more than **five hundred dollars**, / we will deliver your **purchase** for **free**. ➘ // Our **stores** are open / from **nine A-M** to **nine P-M**, / **seven days** a **week**. ➘ // Don\'t miss this special **offer**! ➘';
const Q2 = 'Attention, shoppers. Our store will close in 15 minutes. Please bring your purchases to the front of the store, where all checkout lanes are now open. If you have a membership card, show it to the cashier to receive your discount. Customers who need help carrying large items can ask our staff for assistance. Thank you for shopping with us, and have a great evening.';

const HW3 = ['The new coffee shop near my office opens at 6:30 a.m.',
  'All visitors must show their tickets at the main entrance.',
  'Guests who stay three nights will get a free dinner in our restaurant.',
  'Our bookstore on Lake Road will be closed from May 2 to May 5.',
  'The bus to the airport leaves from Platform 3 every twenty minutes.'];
const HW3_ANS = [['The new coffee shop near my office', 'opens', '—', 'at 6:30 a.m.'],
  ['All visitors', 'must show their tickets', 'at the main entrance', '—'],
  ['Guests who stay three nights', 'will get a free dinner', 'in our restaurant', '—'],
  ['Our bookstore on Lake Road', 'will be closed', '—', 'from May 2 to May 5'],
  ['The bus to the airport', 'leaves', 'from Platform 3', 'every twenty minutes']];
const HW3_MARKED = ['The new coffee shop near my office / opens / at six thirty A-M. ➘',
  'All visitors / must show their tickets / at the main entrance. ➘',
  'Guests who stay three nights / will get a free dinner / in our restaurant. ➘',
  'Our bookstore on Lake Road / will be closed / from May second to May fifth. ➘',
  'The bus to the airport / leaves from Platform Three / every twenty minutes. ➘'];

const TEXT_A = 'Do you need a new phone or laptop? Tech World has the best selection of products in the city. This month, every customer who buys a laptop will receive a free bag and a two-year guarantee. Our friendly staff can help you choose the right device. Visit our new location at 25 Green St., next to the central bank.';
const TEXT_B = 'Start your morning at Sunny Café. We serve fresh coffee, homemade cakes, and healthy sandwiches every day from 7:00 a.m. Our fast service will get you to work on time. On Mondays, all hot drinks are only $2. Why not visit us tomorrow? Come and see why our customers love us.';
const TEXT_A_MARKED = 'Do you need a new **phone** / or **laptop**? ➚ // **Tech World** / has the best **selection** of **products** / in the **city**. ➘ // This **month**, / every **customer** who buys a **laptop** / will receive a free **bag** / and a **two-year guarantee**. ➘ // Our friendly **staff** / can help you choose the right **device**. ➘ // Visit our new **location** / at **twenty-five Green Street**, / next to the **central bank**. ➘';
const TEXT_B_MARKED = 'Start your **morning** / at **Sunny Café**. ➘ // We serve fresh **coffee**, / homemade **cakes**, / and healthy **sandwiches** / every **day** / from **seven A-M**. ➘ // Our fast **service** / will get you to **work** on **time**. ➘ // On **Mondays**, / all hot **drinks** / are only **two dollars**. ➘ // **Why** not visit us **tomorrow**? ➘ // Come and see / why our **customers** love us. ➘';

const pauses = (list, title, extra = {}) => ({
  t: 'ex', title, intro: 'Bấm vào chấm mờ giữa hai từ để đặt dấu / .',
  items: list.map((q, i) => ({ id: String(i + 1), kind: 'mark', mode: 'pause', q })), ...extra,
});

export default {
  id: 'lesson-03',
  title: 'Lesson 3',
  skill: 'speaking',
  subtitle: 'Read a text aloud (Q1–2) · Đọc tự nhiên: ngắt giữa các phần câu, xuống giọng, đọc đúng số',
  blocks: [
    { t: 'html', html: '<p class="muted">Bấm vào chữ có gạch chấm hoặc nút 🔊 để nghe phát âm.</p>' },

    // ---------------------------------------------------------------- 0
    { t: 'h1', text: '0. Nghe mẫu + ôn âm cuối' },
    { t: 'html', html: `
      <p><b>a) Nghe mẫu.</b> Câu dưới đây được đọc theo cụm và xuống giọng cuối câu. Bấm từng cụm để nghe.</p>
      ${chunked('Snacks, drinks, and newspapers / are available / in the shops / next to the main entrance. ➘')}
      <p><b>b) Ôn Bài 1.</b> Đọc to, giữ rõ âm cuối:
        ${['passengers', 'booked', 'coaches', 'delayed', 'visited', 'shops', 'offices', 'opened'].map((w) => S(w)).join(' · ')}</p>` },

    // ---------------------------------------------------------------- 1
    { t: 'h1', text: '1. Vocabulary: quảng cáo & cửa hàng' },
    { t: 'html', html: '<p>Đề Q1–2 rất hay là <b>quảng cáo</b> hoặc <b>thông báo trong cửa hàng</b>. Đọc theo IPA.</p>' },
    vocab('v1', VOCAB),
    { t: 'html', html: '<p class="muted"><i>Chú ý trọng âm: guar-an-TEE (nhấn cuối), lo-CA-tion, se-LEC-tion; purchase đọc /ˈpɜːtʃəs/, không đọc "pơ-chây".</i></p>' },
    { t: 'ex', id: 'ex1', title: 'Exercise 1. Complete the sentences with words from the box.',
      box: ['selection', 'discount', 'store hours', 'guarantee', 'offer', 'purchase', 'quality', 'service'],
      items: blanks([
        '1. Get a 20% ___ on all shoes this week.',
        '2. This special ___ ends on Sunday.',
        '3. We sell high-___ furniture at low prices.',
        '4. Our friendly staff give excellent customer ___.',
        '5. Keep your receipt after every ___.',
        '6. Our ___ are 9 a.m. to 8 p.m. every day.',
        '7. All our products come with a one-year ___.',
        '8. We have a wide ___ of phones and laptops.',
      ]) },

    // ---------------------------------------------------------------- 2
    { t: 'h1', text: '2. Kỹ thuật đọc tự nhiên' },
    { t: 'html', html: '<p>Giám khảo chấm Q1–2 theo <b>ấn tượng chung</b>: nghe có dễ hiểu, tự nhiên không. Hôm nay học 4 việc: <b>xuống giọng đúng chỗ</b>, <b>ngắt hơi giữa các thành phần câu</b>, <b>nhấn danh từ và số</b>, <b>đọc đúng số</b>.</p>' },
    { t: 'h2', text: '2.1 Ba quy tắc giọng' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Gặp gì?</th><th>Làm gì?</th><th>Ví dụ</th></tr>
        <tr><td><b>Dấu chấm</b> .</td><td><b>Xuống giọng ➘</b> rồi nghỉ 1 nhịp. Quan trọng nhất!</td><td>${S('We are open every day.')} ➘</td></tr>
        <tr><td><b>Dấu phẩy</b> ,</td><td>Ngắt ngắn, <b>giữ giọng</b> (không xuống), vì câu chưa xong.</td><td>${S('This weekend, all shoes are on sale.')} ➘</td></tr>
        <tr><td><b>Câu hỏi Yes/No</b> (Are… / Do… / Can…?)</td><td><b>Lên giọng ➚</b> ở cuối. Câu hỏi khác (What, Why…) vẫn xuống ➘.</td><td>${S('Are you hungry?')} ➚ · ${S('What are you waiting for?')} ➘</td></tr></table>
      <p class="muted"><i>Liệt kê "shoes, bags, and hats." tự động đúng nếu làm theo quy tắc: dấu phẩy giữ giọng, dấu chấm cuối xuống giọng.</i></p>` },
    { t: 'h2', text: '2.2 Ngắt hơi ở đâu? Ngắt giữa các thành phần câu' },
    { t: 'html', html: `
      <p>Một câu thường có 4 phần. Mỗi phần là <b>một cụm ý</b>, đọc liền một hơi. <b>Ngắt ( / ) giữa các phần</b>, không ngắt bên trong một phần.</p>
      <table class="lt parts"><tr><th>Ai / Cái gì?</th><th>Làm gì?</th><th>Ở đâu?</th><th>Khi nào?</th></tr>
        <tr class="muted"><td>Chủ ngữ</td><td>Động từ (+ tân ngữ)</td><td>Nơi chốn</td><td>Thời gian</td></tr>
        <tr><td>Our new store</td><td>will give free gifts</td><td>to all customers</td><td>this weekend.</td></tr>
        <tr><td>Customers who spend $50</td><td>will get free delivery</td><td>—</td><td>—</td></tr>
        <tr><td>The sale</td><td>ends</td><td>at our downtown store</td><td>on Sunday.</td></tr></table>
      ${chunkedList(['Our new store / will give free gifts / to all customers / this weekend. ➘',
        'Customers who spend fifty dollars / will get free delivery. ➘'])}
      <p><b>4 luật ngắt hơi:</b></p>
      <table class="lt"><tr><th>Luật</th><th>Ví dụ</th></tr>
        <tr><td><b>1. Ngắt sau chủ ngữ dài</b> (3 từ trở lên, nhất là có <i>who, with, on, in</i>). Chủ ngữ ngắn (<i>We, It, The sale</i>) thì không cần ngắt.</td><td>Customers who spend $50 / will get… · We sell shoes. (không ngắt)</td></tr>
        <tr><td><b>2. Ngắt trước nơi chốn và thời gian</b>: cụm bắt đầu bằng <i>in, at, on, near, next to, from, to, this, every…</i></td><td>…will wait / near Gate 12 / until ten o'clock.</td></tr>
        <tr><td><b>3. Ngắt ở dấu câu và trước and / but</b> nối 2 ý: dấu phẩy <b>/</b>, dấu chấm <b>//</b></td><td>The sale starts on Friday / and ends on Sunday. //</td></tr>
        <tr><td><b>4. KHÔNG ngắt bên trong một phần</b>: giữa <i>a/the</i> và danh từ, giữa động từ và tân ngữ ngắn, giữa số và đơn vị</td><td>KHÔNG: the / store · sell / shoes · fifty / dollars</td></tr></table>` },
    { t: 'h2', text: '2.3 Hai mẹo dễ làm' },
    { t: 'html', html: `
      <table class="lt"><tr><th>Mẹo</th><th>Làm thế nào?</th></tr>
        <tr><td><b>Nhấn danh từ và số</b></td><td>Đọc <b>to và dài hơn</b> một chút ở danh từ, số, tên riêng: <i>All <b>sofas</b> are <b>thirty percent</b> off.</i> Các từ nhỏ (a, the, of, to, is) đọc nhẹ.</td></tr>
        <tr><td><b>Chậm – rõ – không quay lại</b></td><td>Đoạn văn khoảng 60–80 từ, 45 giây là dư thời gian, nên đọc <b>chậm hơn bình thường</b>. Đọc sai một từ thì <b>đi tiếp</b>, không đọc lại cả câu.</td></tr></table>` },
    { t: 'h2', text: '2.4 Đọc số, giờ, giá, chữ viết tắt' },
    { t: 'html', html: `
      <p>Đề Q1–2 gần như luôn có số. Đọc sai số là lỗi rất dễ nghe thấy.</p>
      <table class="lt"><tr><th>Viết</th><th>Đọc</th><th>Viết</th><th>Đọc</th></tr>
        <tr><td>9:30</td><td>${S('nine thirty')}</td><td>$25</td><td>${S('twenty-five dollars')}</td></tr>
        <tr><td>10:15</td><td>${S('ten fifteen')}</td><td>$4.50</td><td>${S('four dollars fifty')} / ${S('four fifty')}</td></tr>
        <tr><td>7:00</td><td>${S("seven o'clock")}</td><td>20%</td><td>${S('twenty percent')}</td></tr>
        <tr><td>9 a.m. / 6 p.m.</td><td>${S('nine A-M', 'nine A M')} (/eɪ em/) / ${S('six P-M', 'six P M')} (/piː em/)</td><td>March 3</td><td>${S('March third')}</td></tr>
        <tr><td>Room 205</td><td>${S('room two-oh-five', 'room two oh five')}</td><td>2026</td><td>${S('twenty twenty-six')}</td></tr>
        <tr><td>Main St.</td><td>${S('Main Street')}</td><td>Dr. Lee</td><td>${S('Doctor Lee')}</td></tr></table>` },
    { t: 'h2', text: '2.5 Thói quen 45 giây chuẩn bị' },
    { t: 'html', html: `
      <ul><li><b>15 giây:</b> với mỗi câu, tìm ranh giới <b>Ai – Làm gì – Ở đâu – Khi nào</b>, gạch <b>/</b>. Đánh ➘ ở dấu chấm, ➚ ở câu hỏi Yes/No.</li>
        <li><b>15 giây:</b> đọc thầm trước số, tên riêng, từ dài, vì đây là chỗ hay vấp.</li>
        <li><b>15 giây:</b> đọc thầm cả đoạn bằng tốc độ chậm.</li></ul>` },

    // ---------------------------------------------------------------- 3
    { t: 'h1', text: '3. Luyện tập' },
    { t: 'ex', id: 'ex2', title: 'Exercise 2. Chia câu thành các phần. (a) Write each part in the table (— nếu câu không có phần đó).',
      intro: 'Viết đúng nguyên cụm từ trong câu. Phần nào không có thì gõ dấu — hoặc để trống.',
      cloze: `<ol class="pairs">${EX2.map((s) => `<li>${s}</li>`).join('')}</ol>${partsInput(5)}`,
      reveal: partsAnswer(EX2_ANS), revealLabel: '👀 Xem đáp án bảng' },
    { ...pauses(EX2, '(b) Mark / between the parts. (c) Read aloud.'), id: 'ex2b',
      reveal: `${chunkedList(EX2_MARKED)}<p class="muted"><i>Đọc liền chủ ngữ ngắn với động từ ("Our café serves fresh coffee") cũng đúng. Chỉ sai khi ngắt bên trong một phần.</i></p>`,
      revealLabel: '👀 Xem cách ngắt' },
    { ...pauses(EX3, 'Exercise 3. Tự ngắt hơi (không có bảng). Mark / between the parts. Then read.'), id: 'ex3',
      reveal: chunkedList(EX3_MARKED), revealLabel: '👀 Xem cách ngắt' },

    { t: 'ex', id: 'ex4', title: 'Exercise 4. Read the numbers and abbreviations aloud.', ungraded: true,
      intro: 'Đọc to từng mục trước, rồi bấm vào mục đó để nghe kiểm tra.',
      cloze: `<div class="num-grid">${NUMS.map(([w, say], i) => `<span class="num"><span class="muted">${i + 1}</span> ${S(w, say)}</span>`).join('')}</div>` },

    { t: 'ex', id: 'ex5', title: 'Exercise 5. Read each pair of sentences aloud. Ngắt giữa các phần, xuống giọng ➘ ở cuối mỗi câu, đọc đúng số.',
      ungraded: true,
      intro: 'Đọc to từng cặp câu trước, rồi bấm vào câu để nghe kiểm tra.',
      cloze: `<ol class="pairs">${PAIRS.map(([txt, say]) => `<li>${S(txt, say)}</li>`).join('')}</ol>
        <p class="rule"><b>Số mới:</b> số điện thoại đọc từng số (0 đọc là "oh"); 3,000 = three thousand; năm 2025 = twenty twenty-five.</p>`,
      reveal: chunkedList(PAIRS_MARKED), revealLabel: '👀 Xem cách ngắt' },

    { t: 'ex', id: 'ex6', title: 'Exercise 6. Đọc nhại (echo reading). Nhại lại y hệt từng cụm: chỗ ngắt, chỗ nhấn, giọng xuống cuối câu. Sau đó tự đọc cả đoạn.',
      ungraded: true,
      intro: 'Bấm từng cụm để nghe → dừng → nhại lại. Chữ đậm là chỗ nhấn.',
      cloze: `${chunked(ECHO)}<p class="muted"><i>Để ý: mỗi dấu / nằm giữa hai phần của câu (Ai / Làm gì / Ở đâu / Khi nào).</i></p>`,
      model: ECHO_PLAIN },

    { t: 'ex', id: 'ex7', title: 'Exercise 7. Choose ➘ or ➚ at the end of each sentence. Then read the ad.',
      options: ['➘', '➚'], clozeKind: 'select',
      cloze: `<p class="ad">Are you tired of cooking every night? [[1]] Try Fresh Box meal kits. [[2]] We deliver fresh food to your door every week. [[3]] What are you waiting for? [[4]] Order today and get your first box free. [[5]]</p>` },

    // ---------------------------------------------------------------- 4
    { t: 'h1', text: '4. TOEIC Q1–2: Read a text aloud' },
    { t: 'html', html: '<p>Dùng thói quen 45 giây ở mục 2.5.</p>' },
    { t: 'ex', id: 'ex8', title: 'Exercise 8. Question 1 (advertisement). 45 seconds to prepare, 45 seconds to read.',
      intro: 'Bấm vào chấm mờ giữa hai từ để đánh dấu / ; bấm vào từ để đánh dấu từ cần nhấn.',
      items: [{ id: 'text', kind: 'mark', mode: 'both', q: Q1 }],
      reveal: `<b>Mẫu đánh dấu:</b>${chunked(Q1_MARKED)}`,
      revealLabel: '👀 Xem mẫu đánh dấu',
      model: Q1,
      speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Exercise 8 (45 giây)', prompt: Q1 } },
    { t: 'ex', id: 'ex9', title: 'Exercise 9. Question 2 (store announcement). Real test time. No marking on the text.',
      intro: Q2,
      speak: { task_type: 'read_aloud', label: '🎙 Thi thử Q2 (45 giây chuẩn bị · 45 giây đọc)', prompt: Q2 } },
  ],

  // ---------------------------------------------------------------- HOMEWORK
  homework: {
    title: 'Lesson 3 — Homework',
    blocks: [
      vocab('hv1', VOCAB, 'HW 1. Viết nghĩa tiếng Việt cho 12 từ ở mục 1 (bấm ✓ Kiểm tra để xem nghĩa đúng chưa). Đọc to mỗi từ 3 lần theo IPA.'),
      { t: 'ex', id: 'hw2', title: 'HW 2. Complete the sentences with words from the box.',
        box: ['location', 'receive', 'membership card', 'selection', 'product', 'guarantee'],
        items: blanks([
          '1. This ___ is very popular with young people.',
          '2. Our new ___ is on Main Street.',
          '3. Every customer will ___ a free gift.',
          '4. Show your ___ to get 10% off.',
          '5. The TV comes with a two-year ___.',
          '6. We have a large ___ of shoes.',
        ]) },
      { t: 'ex', id: 'hw3', title: 'HW 3. Chia câu thành các phần (— nếu không có).',
        intro: 'Viết đúng nguyên cụm từ trong câu. Phần nào không có thì gõ dấu — hoặc để trống.',
        cloze: `<ol class="pairs">${HW3.map((s) => `<li>${s}</li>`).join('')}</ol>${partsInput(5)}` },
      { ...pauses(HW3, 'HW 3 (tiếp). Mark / between the parts and read aloud.'), id: 'hw3b' },
      { t: 'ex', id: 'hw4', title: 'HW 4. Write how to say these. Then read them aloud.', cols: 2,
        intro: 'Viết bằng chữ, ví dụ: 9:30 → nine thirty.',
        items: blanks(['11:30', '$8.50', '25%', 'June 2', '7 p.m.', 'Room 112', 'Oak St.', '$40'].map((w, i) => `${i + 1}. ${w} → ___`)) },
      { t: 'html', for: ['hw5'], html: `<h3>HW 5. Đọc nhại với audio Collins</h3>
        <p>Sách trang 9–15, file "Question 01-02 Track 17" đến "Track 39". Chọn 3 track. Nghe 1 câu → dừng → nhại lại y hệt. Làm 2 lượt cho mỗi track.</p>` },
      { t: 'ex', id: 'hw5', title: 'HW 5. Ghi lại 3 track em đã luyện.', ungraded: true, clozeKind: 'note',
        cloze: '<p>Track: [[1]] · [[2]] · [[3]]</p>' },
      { t: 'h2', text: 'HW 6. For each text: mark / between the parts of each sentence and the words to stress, then record (45 seconds).', for: ['hw6a', 'hw6b'] },
      { t: 'ex', id: 'hw6a', title: 'Text A',
        items: [{ id: 'text', kind: 'mark', mode: 'both', q: TEXT_A }],
        model: TEXT_A,
        speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Text A', prompt: TEXT_A } },
      { t: 'ex', id: 'hw6b', title: 'Text B',
        items: [{ id: 'text', kind: 'mark', mode: 'both', q: TEXT_B }],
        model: TEXT_B,
        speak: { task_type: 'read_aloud', label: '🎙 Ghi âm Text B', prompt: TEXT_B } },
      { t: 'ex', id: 'hw7', title: 'HW 7. Nghe lại bản thu và tự kiểm tra (chọn Có hoặc Chưa).', ungraded: true,
        options: ['Có', 'Chưa'], clozeKind: 'select',
        cloze: `<table class="lt selfcheck"><tr><th></th><th>Text A · Ngày 2</th><th>Text A · Ngày 3</th><th>Text B · Ngày 2</th><th>Text B · Ngày 3</th></tr>${[
          'Tôi xuống giọng ở cuối mỗi câu', 'Tôi ngắt giữa các phần câu, không ngắt bên trong một phần', 'Tôi đọc đúng số, giờ, giá',
          'Tôi giữ rõ âm cuối -s / -ed', 'Tôi đọc sai thì đi tiếp, không đọc lại',
        ].map((q, i) => `<tr><td>${q}</td>${['a2', 'a3', 'b2', 'b3'].map((c) => `<td>[[${i + 1}${c}]]</td>`).join('')}</tr>`).join('')}</table>` },

      // ---------- Câu trả lời mẫu (chỉ hiện sau khi nộp bài)
      { t: 'html', afterSubmit: true, html: `
        <h2>Câu trả lời mẫu</h2>
        <p class="muted"><i>Chủ ngữ ngắn (2 từ) có thể đọc liền với động từ, không ngắt cũng đúng. Chỉ sai khi ngắt bên trong một phần.</i></p>
        <h3>HW 3</h3>${partsAnswer(HW3_ANS)}${chunkedList(HW3_MARKED)}
        <p class="muted"><i>Câu 1 và 5: động từ ngắn (opens, leaves) có thể đọc liền với phần sau: "opens at six thirty A-M" cũng đúng.</i></p>
        <h3>Text A</h3>${chunked(TEXT_A_MARKED)}
        <h3>Text B</h3>${chunked(TEXT_B_MARKED)}
        <p class="muted"><i>"Why not visit us tomorrow?" là câu hỏi Wh- → xuống giọng. "Do you need…?" là câu hỏi Yes/No → lên giọng.</i></p>` },
    ],
  },
};
