// Công cụ dùng chung cho bài Speaking Q5–7 (Lesson 7, Lesson 9): từ vựng cạnh ảnh, câu hỏi nghe (ẩn chữ), đề thi thật.
import { qaHtml, examHtml } from '../qa.js';

export const S = (w, say) => `<span class="say" title="Bấm để nghe"${say ? ` data-say="${say.replace(/"/g, '&quot;')}"` : ''}>${w}</span>`;
export const c = (w) => `<b class="pat">${w}</b>`;
export const QN = ['Q5', 'Q6', 'Q7'];
export const SEC = [15, 15, 30];
const VTITLE = 'Ghi nghĩa · bấm 🔊 để nghe phát âm · bấm ✓ Kiểm tra để xem nghĩa đúng chưa';
export const vocab = (id, words, title = VTITLE) => ({
  t: 'ex', id, title, kind: 'vocab', cols: 2, say: true,
  items: words.map(([w, ipa], i) => ({ id: String(i + 1), q: `${w}  ${ipa}`, word: w, kind: 'note' })),
});
export const numbered = (arr) => `<ol class="samples">${arr.map((t) => `<li>${S(t)}</li>`).join('')}</ol>`;
export const sampleTable = (answers) => `<table class="lt"><tr><th>Câu</th><th>Câu trả lời mẫu (bấm để nghe)</th></tr>${answers.map((a, i) =>
  `<tr><td><b>${QN[i]}</b></td><td>${S(a)}</td></tr>`).join('')}</table>`;
export const qList = (id, title, qs) => ({ t: 'ex', id, title, ungraded: true,
  items: qs.map((q, i) => ({ id: String(i + 1), q: `${i + 1}. ${q} →`, kind: 'note' })) });

// Đề thật trong Phòng thi thử Q5–7
export const EXAMS = {
  1: { id: 'de1', title: 'Đề thật 1 · Fast food',
    situation: 'Imagine that an American marketing firm is doing research in your country. You have agreed to participate in a telephone survey about fast food.',
    qs: ['What fast food do you usually eat?', 'Which is your most favorite fast food brand?', 'What are some disadvantages of eating fast food?'],
    samples: ['I usually eat fried chicken and French fries. I eat fast food about once a week, usually on Friday nights.',
      'My favorite fast food brand is KFC because their chicken is very tasty and there is a KFC near my house.',
      'There are some disadvantages of eating fast food. First, it is not healthy because it has a lot of oil, salt, and sugar. Also, if you eat it every day, you can gain weight. So I try to eat fast food only once a week.'] },
  2: { id: 'de2', title: 'Đề thật 2 · Art museum',
    situation: 'Imagine that an American art museum is doing research in your country. You have agreed to participate in an interview about people’s art engagement.',
    qs: ['Have you ever visited an art museum or gallery?', 'Do you like to decorate your room with pictures?', 'What’s your favorite thing to draw?'],
    samples: ['Yes, I have. I visited an art museum in Hanoi last year with my friends, and I really enjoyed the paintings there.',
      'Yes, I do. I have some pictures of my family and a small painting of the sea on my bedroom wall.',
      'My favorite thing to draw is flowers. I like to draw flowers because they are colorful and beautiful. Also, drawing helps me relax after work. For example, last weekend I drew some roses in my garden.'] },
  3: { id: 'de3', title: 'Đề thật 3 · Music',
    situation: 'Imagine an American marketing firm is doing research in your country. You have agreed to participate in a telephone interview about music.',
    qs: ['How often do you listen to music?', 'What kinds of music do you like?', 'What are some advantages of listening to music?'],
    samples: ['I listen to music every day. I usually listen to it on my phone when I go to work.',
      'I like pop music and K-pop because they are happy and easy to sing along to.',
      'There are some advantages of listening to music. First, it helps me relax when I am tired or stressed. Also, I can learn English from English songs. For example, last week I learned some new words from a Taylor Swift song. That’s why I listen to music every day.'] },
};
/** Bài thi như thật: phòng thi + 3 ô viết lại câu trả lời */
export const examEx = (id, n, title, intro) => ({
  t: 'ex', id, title, ungraded: true, clozeKind: 'free', intro,
  cloze: `${examHtml(EXAMS[n])}<p class="muted small" style="margin-top:.8rem">Nói xong cả 3 câu, viết lại câu trả lời:</p>
    ${QN.map((q) => `<p><b>${q}</b></p>[[${q.toLowerCase()}]]`).join('')}`,
});

/**
 * Bộ đề luyện: từ mới cạnh ảnh, tình huống, 3 câu hỏi nghe (không hiện chữ), ô ghi ý + nút thu âm cho từng câu.
 * L: { lesson: 'Lesson 7', P: (x) => url ảnh, SETS: {n: [name, words, situation, qs, hints|null, samples]} }
 * opts.q7kw: câu Q7 ghi 4 từ khóa (Trả lời · Lý do · Ví dụ · Kết)
 */
export function kit(L) {
  const side = (x, cap) => `<div class="photos side-photos one"><figure><img src="${L.P(x)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure></div><p class="muted small">Bấm ảnh để phóng to</p>`;
  const recPrompt = (n, i) => `${L.lesson} · Bộ ${n} ${L.SETS[n][0]} · ${QN[i]}\n${L.SETS[n][2]}\n[${QN[i]} · ${SEC[i]}s] ${L.SETS[n][3][i]}`;
  const samples = (n) => sampleTable(L.SETS[n][5]);
  function set(n, { pre = 'b', q7kw = false } = {}) {
    const [name, words, situation, qs, hints] = L.SETS[n];
    const ph = side(`b${n}`, name.toUpperCase());
    return [
      { ...vocab(`${pre}${n}v`, words, `Bộ ${n} · ${name} · Từ mới: ghi nghĩa, bấm ✓ Kiểm tra nghĩa`), side: ph },
      { t: 'html', html: `<div class="qa-set"><p class="situation">${S('🔊', situation)} <i>${situation}</i></p>
        <button type="button" class="small ghost qa-run">▶ Thi thử cả 3 câu liên tục (tự đọc câu hỏi, tự bấm giờ)</button></div>` },
      ...qs.map((q, i) => ({
        t: 'ex', id: `${pre}${n}q${5 + i}`, title: `Bộ ${n} · ${QN[i]}`, ungraded: true, side: ph, clozeKind: 'free',
        cloze: qaHtml(QN[i], SEC[i], q, { hint: hints && hints[i] ? `<i>${hints[i]}</i>` : '' })
          + (q7kw && i === 2
            ? `<p class="muted small">Viết 4 từ khóa, rồi nói đủ 30 giây:</p><div class="kw4">${['Trả lời', 'Lý do', 'Ví dụ', 'Kết']
              .map((k, j) => `<label><b>${k}</b> [[k${j + 1}|note]]</label>`).join('')}</div>`
            : '<p class="muted small">Ghi ý ngắn (không viết cả câu), rồi nói to:</p>[[a]]'),
        speak: { task_type: 'respond_questions', label: `🎙 Thu âm ${QN[i]} (${SEC[i]} giây)`, prompt: recPrompt(n, i) },
      })),
    ];
  }
  const classSet = (n, opts) => [
    { t: 'h2', text: `Bộ ${n} · ${L.SETS[n][0]}` },
    ...set(n, opts),
    { t: 'html', html: `<details class="reveal"><summary>💡 Xem câu trả lời mẫu Bộ ${n} (nói xong mới mở)</summary><div>${samples(n)}</div></details>` },
  ];
  return { side, set, classSet, samples };
}
