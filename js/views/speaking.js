import { sb, q, sid, isTeacher, esc, nl2br, fmtDate, STATUS, toast, fmtDuration,
  onLeave, runLeave, $, $$ } from '../lib.js';
import { TASKS, randomPrompt } from '../speaking-prompts.js';
import { renderPromptQA, QA_LINE, playQA } from '../qa.js';

const BUCKET = 'speaking';
const MIME = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
  .find((m) => window.MediaRecorder?.isTypeSupported?.(m)) || '';
const extOf = (type) => (type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm');

/** Mở bài nói từ bài học/homework: dùng lại bài cũ cùng đề nếu đã có, nếu chưa thì tạo mới */
export async function openSpeaking({ task_type, prompt, image_path }) {
  const existing = await q(sb.from('speakings').select('id').eq('student_id', sid()).eq('prompt', prompt)
    .order('created_at', { ascending: false }).limit(1));
  if (existing[0]) { location.hash = `#/speaking/${existing[0].id}`; return; }
  const [row] = await q(sb.from('speakings').insert({
    student_id: sid(), task_type, prompt, image_path: image_path || null,
  }).select('id'));
  location.hash = `#/speaking/${row.id}`;
}

export default async function speaking(main, params) {
  if (params[0]) return attempt(main, params[0]);
  return list(main);
}

/** Thu nhỏ ảnh đề về tối đa 1280px, JPEG (~100–200 KB) trước khi tải lên */
async function shrinkImage(file, maxSide = 1280) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob((b) => res(b || file), 'image/jpeg', 0.82));
  } catch {
    return file;
  }
}

async function signedUrl(path) {
  if (!path) return null;
  if (path.startsWith('img/')) return path; // ảnh bài học có sẵn trên site
  const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(path, 3600);
  if (error) { console.error(error); return null; }
  return data.signedUrl;
}

// ------------------------------------------------------------------ danh sách
async function list(main) {
  const rows = await q(sb.from('speakings')
    .select('id,task_type,prompt,status,score,max_score,attempts,duration_sec,assigned_by_teacher,created_at,submitted_at')
    .eq('student_id', sid()).order('created_at', { ascending: false }));

  main.innerHTML = `
    <h1>Speaking</h1>
    <details class="card" id="newBox" ${!isTeacher() && rows.length === 0 ? 'open' : ''}>
      <summary><b>${isTeacher() ? '+ Giao đề nói' : '+ Luyện bài nói mới'}</b></summary>
      <form class="stack" id="newS">
        <label>Dạng bài
          <select name="task_type">${Object.entries(TASKS).map(([k, t]) =>
            `<option value="${k}">${t.label}</option>`).join('')}</select>
        </label>
        <label>Đề bài
          <textarea name="prompt" rows="6" required placeholder="Dán đề vào đây, hoặc bấm “Đề ngẫu nhiên”"></textarea>
        </label>
        <label id="imgLabel">Ảnh đề (cho Q3–4)
          <input type="file" name="image" accept="image/*">
        </label>
        <p class="muted small" id="hint"></p>
        <div><button type="button" class="ghost" id="rand">🎲 Đề ngẫu nhiên</button>
          <button type="submit">${isTeacher() ? 'Giao đề' : 'Bắt đầu'}</button></div>
      </form>
    </details>

    ${rows.length === 0 ? '<p class="muted">Chưa có bài nói nào.</p>' : `
    <div class="card table-wrap"><table>
      <thead><tr><th>Ngày</th><th>Dạng</th><th>Đề</th><th>Lần ghi</th><th>Trạng thái</th><th>Điểm</th></tr></thead>
      <tbody>${rows.map((s) => `
        <tr class="click" data-href="#/speaking/${s.id}">
          <td>${fmtDate(s.submitted_at || s.created_at)}</td>
          <td>${TASKS[s.task_type].label.split('·')[0]}</td>
          <td><a href="#/speaking/${s.id}">${esc(s.prompt.split('\n')[0].slice(0, 60))}</a>${s.assigned_by_teacher ? ' <span class="tag">GV giao</span>' : ''}</td>
          <td>${s.attempts}</td>
          <td>${STATUS[s.status]}</td>
          <td>${s.status === 'graded' ? `<b>${esc(s.score)}</b>/${esc(s.max_score)}` : ''}</td>
        </tr>`).join('')}</tbody>
    </table></div>`}`;

  const f = $('#newS');
  const sync = () => {
    const t = TASKS[f.task_type.value];
    $('#hint').textContent = `💡 ${t.hint} (Chuẩn bị ${t.prep}s · nói ${t.speak}s · thang 0–${t.max})`;
    $('#imgLabel').style.display = f.task_type.value === 'describe_picture' ? '' : 'none';
  };
  f.task_type.onchange = sync;
  sync();
  $('#rand').onclick = () => (f.prompt.value = randomPrompt(f.task_type.value));
  f.onsubmit = async (e) => {
    e.preventDefault();
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const [row] = await q(sb.from('speakings').insert({
        student_id: sid(),
        task_type: f.task_type.value,
        prompt: f.prompt.value.trim(),
        assigned_by_teacher: isTeacher(),
      }).select('id,student_id'));
      const file = f.image.files[0];
      if (file && f.task_type.value === 'describe_picture') {
        const img = await shrinkImage(file);
        const path = `${row.student_id}/img-${row.id}.jpg`;
        const up = await sb.storage.from(BUCKET).upload(path, img, { upsert: true, contentType: 'image/jpeg' });
        if (up.error) toast('Không tải được ảnh: ' + up.error.message, 'err');
        else await q(sb.from('speakings').update({ image_path: path }).eq('id', row.id));
      }
      if (isTeacher()) { toast('Đã giao đề'); list(main); }
      else location.hash = `#/speaking/${row.id}`;
    } finally {
      btn.disabled = false;
    }
  };
  $$('tr.click', main).forEach((tr) => (tr.onclick = () => (location.hash = tr.dataset.href)));
}

// ------------------------------------------------------------------ 1 bài nói
async function attempt(main, id) {
  const s = await q(sb.from('speakings').select('*').eq('id', id).single());
  // đề có câu hỏi nghe "[Q5 · 15s] …" → thời gian nói theo câu hỏi
  const qaSec = String(s.prompt).split('\n').map((l) => l.match(QA_LINE)).find(Boolean);
  const task = qaSec ? { ...TASKS[s.task_type], speak: +qaSec[2] } : TASKS[s.task_type];
  const [imgUrl, audioUrl] = await Promise.all([signedUrl(s.image_path), signedUrl(s.audio_path)]);
  // bài chưa nộp → mở máy ghi âm (giáo viên cũng ghi âm hộ được trong buổi học)
  const editable = s.status === 'draft';

  const head = `
    <p><a href="#/speaking" id="backLink">← Quay lại</a></p>
    <h1>${task.label} ${STATUS[s.status]}</h1>
    <div class="card prompt">
      <div class="muted small">Đề bài${s.assigned_by_teacher ? ' (giáo viên giao)' : ''}</div>
      ${imgUrl ? `<img class="prompt-img" src="${esc(imgUrl)}" alt="Ảnh đề">` : ''}
      <div class="speak-text">${qaSec ? renderPromptQA(s.prompt) : nl2br(s.prompt)}</div>
      <p class="muted small">💡 ${esc(task.hint)}</p>
    </div>`;

  const bindBack = () => {
    const bl = $('#backLink');
    if (bl && history.length > 1) bl.onclick = (e) => { e.preventDefault(); history.back(); };
  };
  if (editable) { renderRecorder(main, s, task, head, audioUrl); bindBack(); return; }

  const checks = Array.isArray(s.self_check) ? s.self_check : [];
  main.innerHTML = `${head}
    <div class="card">
      <h3>Bản ghi âm</h3>
      ${audioUrl ? `<audio controls src="${esc(audioUrl)}"></audio>` : '<p class="muted">Không có bản ghi.</p>'}
      <p class="muted small">${fmtDuration(s.duration_sec)} · ghi ${s.attempts} lần${s.submitted_at ? ` · nộp ${fmtDate(s.submitted_at)}` : ''}</p>
      <h4>Học sinh tự kiểm tra</h4>
      <ul class="checks">${task.check.map((c, i) =>
        `<li class="${checks[i] ? 'yes' : 'no'}">${checks[i] ? '✓' : '✗'} ${esc(c)}</li>`).join('')}</ul>
    </div>
    ${s.status === 'graded' && !isTeacher() ? `
      <div class="card feedback-card">
        <h3>Điểm: ${esc(s.score)}/${esc(s.max_score ?? task.max)}</h3>
        <div>${nl2br(s.feedback) || '<span class="muted">—</span>'}</div>
        <p class="muted small">Nghe lại bản ghi cùng nhận xét, rồi luyện lại đề này ở một bài mới.</p>
      </div>` : ''}
    ${!isTeacher() && s.status === 'submitted' ? '<p class="muted">Bài đã nộp, đang chờ giáo viên chấm.</p>' : ''}
    ${isTeacher() ? gradeForm(s, task) : ''}`;

  if (isTeacher()) bindGrade(main, s);
  bindBack();
}

function gradeForm(s, task) {
  const max = s.max_score ?? task.max;
  return `
    <form class="card stack" id="gradeS">
      <h3>Chấm bài</h3>
      <label>Điểm (thang ETS 0–${max})
        <select name="score">${Array.from({ length: max + 1 }, (_, i) =>
          `<option value="${i}" ${Number(s.score) === i ? 'selected' : ''}>${i}</option>`).join('')}</select>
      </label>
      <label>Nhận xét (phát âm, ngắt nghỉ, ngữ điệu, ngữ pháp, nội dung)
        <textarea name="feedback" rows="5">${esc(s.feedback)}</textarea>
      </label>
      <div>
        <button type="submit" value="grade">${s.status === 'graded' ? 'Cập nhật' : 'Chấm xong'}</button>
        <button type="submit" value="return" class="ghost">Trả lại để nói lại</button>
        <button type="button" class="ghost danger" id="delS">Xóa bài</button>
      </div>
    </form>`;
}

function bindGrade(main, s) {
  $('#delS').onclick = () => deleteAttempt(s);
  const f = $('#gradeS');
  f.onsubmit = async (e) => {
    e.preventDefault();
    const ret = e.submitter?.value === 'return';
    await q(sb.from('speakings').update({
      score: Number(f.score.value),
      feedback: f.feedback.value,
      status: ret ? 'draft' : 'graded',
    }).eq('id', s.id));
    toast(ret ? 'Đã trả lại cho học sinh' : 'Đã chấm xong');
    attempt(main, s.id);
  };
}

async function deleteAttempt(s) {
  if (!confirm('Xóa bài nói này (cả bản ghi âm)?')) return;
  const paths = [s.audio_path, s.image_path].filter((p) => p && !p.startsWith('img/'));
  if (paths.length) await sb.storage.from(BUCKET).remove(paths);
  await q(sb.from('speakings').delete().eq('id', s.id));
  location.hash = '#/speaking';
}

// ------------------------------------------------------------------ máy ghi âm
function renderRecorder(main, s, task, head, audioUrl) {
  const checks = Array.isArray(s.self_check) ? s.self_check : [];
  main.innerHTML = `${head}
    <div class="card recorder">
      <div class="phase" id="phase">Sẵn sàng</div>
      <div class="clock" id="clock">${fmtDuration(task.prep)}</div>
      <div class="bar"><span id="bar"></span></div>
      <div class="row center">
        <button id="startExam">▶ Bắt đầu như thi thật</button>
        <button class="ghost" id="startNow">🎙 Ghi âm ngay</button>
        <button class="ghost danger" id="stopBtn" disabled>⏹ Dừng</button>
      </div>
      <p class="muted small center">“Như thi thật” = ${task.prep}s chuẩn bị, rồi tự ghi âm ${task.speak}s và tự dừng.</p>
      <div id="playback">${audioUrl ? `<audio controls src="${esc(audioUrl)}"></audio>
        <p class="muted small">Bản ghi gần nhất · ${fmtDuration(s.duration_sec)} · đã ghi ${s.attempts} lần</p>` : ''}</div>
    </div>

    <div class="card">
      <h3>Nghe lại bản ghi và tự kiểm tra</h3>
      <div class="checks-form">${task.check.map((c, i) =>
        `<label class="check"><input type="checkbox" data-i="${i}" ${checks[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>
      <div class="row between" style="margin-top:1rem">
        <span>${isTeacher() || !s.assigned_by_teacher ? '<button class="ghost danger" id="delDraft">Xóa bài</button>' : ''}</span>
        <button id="submitBtn" ${s.audio_path ? '' : 'disabled'}>Nộp bài</button>
      </div>
    </div>`;

  let stream = null, rec = null, chunks = [], ticker = null, endAt = 0, startedAt = 0;
  let audioPath = s.audio_path, attempts = s.attempts || 0;
  const phase = $('#phase'), clock = $('#clock'), bar = $('#bar');
  const btnExam = $('#startExam'), btnNow = $('#startNow'), btnStop = $('#stopBtn');

  const setBusy = (busy) => { btnExam.disabled = busy; btnNow.disabled = busy; btnStop.disabled = !busy; };
  const stopTicker = () => { clearInterval(ticker); ticker = null; };
  const releaseMic = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; };

  const countdown = (secs, label, cls, onEnd) => {
    stopTicker();
    endAt = Date.now() + secs * 1000;
    phase.textContent = label;
    phase.className = 'phase ' + cls;
    const tick = () => {
      const left = Math.max(0, (endAt - Date.now()) / 1000);
      clock.textContent = fmtDuration(Math.ceil(left));
      bar.style.width = `${100 - (left / secs) * 100}%`;
      bar.className = cls;
      if (left <= 0) { stopTicker(); onEnd(); }
    };
    tick();
    ticker = setInterval(tick, 200);
  };

  async function openMic() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      toast('Trình duyệt này không hỗ trợ ghi âm. Hãy dùng Chrome, Edge hoặc Safari mới.', 'err');
      return false;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      return true;
    } catch {
      toast('Không mở được micro. Hãy cho phép trang dùng micro rồi thử lại.', 'err');
      return false;
    }
  }

  function startRecording() {
    chunks = [];
    // 32 kbps: đủ rõ cho giọng nói, ~4 KB/giây (1 phút ≈ 240 KB)
    const opts = { audioBitsPerSecond: 32000 };
    if (MIME) opts.mimeType = MIME;
    rec = new MediaRecorder(stream, opts);
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = onRecorded;
    rec.start();
    startedAt = Date.now();
    countdown(task.speak, '🔴 Đang ghi âm — nói đi!', 'rec', () => stopRecording());
  }

  function stopRecording() {
    stopTicker();
    if (rec && rec.state !== 'inactive') rec.stop();
    else { releaseMic(); reset(); }
  }

  function reset(label = 'Sẵn sàng') {
    phase.textContent = label;
    phase.className = 'phase';
    clock.textContent = fmtDuration(task.prep);
    bar.style.width = '0';
    setBusy(false);
  }

  async function onRecorded() {
    const duration = Math.round((Date.now() - startedAt) / 1000);
    releaseMic();
    const type = rec.mimeType || MIME || 'audio/webm';
    const blob = new Blob(chunks, { type });
    rec = null;
    const local = URL.createObjectURL(blob);
    $('#playback').innerHTML = `<audio controls src="${local}"></audio><p class="muted small" id="upState">Đang lưu bản ghi…</p>`;
    reset('Xong — nghe lại nhé');
    const path = `${s.student_id}/${s.id}.${extOf(type)}`;
    const up = await sb.storage.from(BUCKET).upload(path, blob, { upsert: true, contentType: type.split(';')[0] });
    if (up.error) {
      $('#upState').textContent = 'Lưu thất bại: ' + up.error.message;
      $('#upState').className = 'err small';
      return;
    }
    attempts += 1;
    await q(sb.from('speakings').update({ audio_path: path, duration_sec: duration, attempts }).eq('id', s.id));
    audioPath = path;
    $('#upState').textContent = `Đã lưu · ${fmtDuration(duration)} · đã ghi ${attempts} lần`;
    $('#submitBtn').disabled = false;
  }

  btnExam.onclick = async () => {
    if (!(await openMic())) return;
    setBusy(true);
    const qa = main.querySelector('.qa');
    if (qa) { // câu hỏi nghe: đọc câu hỏi → 3 giây chuẩn bị → tự ghi âm
      phase.textContent = '🔊 Nghe câu hỏi…';
      playQA(qa, { onPrepEnd: startRecording });
      return;
    }
    countdown(task.prep, '⏳ Chuẩn bị', 'prep', startRecording);
  };
  btnNow.onclick = async () => {
    if (!(await openMic())) return;
    setBusy(true);
    startRecording();
  };
  btnStop.onclick = stopRecording;

  onLeave(() => {
    stopTicker();
    if (rec && rec.state !== 'inactive') { rec.onstop = null; rec.stop(); }
    releaseMic();
  });

  const readChecks = () => task.check.map((_, i) => !!$(`input[data-i="${i}"]`)?.checked);
  $$('.checks-form input').forEach((cb) => (cb.onchange = () =>
    sb.from('speakings').update({ self_check: readChecks() }).eq('id', s.id).then(({ error }) => error && toast(error.message, 'err'))));

  $('#submitBtn').onclick = async () => {
    if (!audioPath) return toast('Chưa có bản ghi âm', 'err');
    const ticked = readChecks().filter(Boolean).length;
    if (!confirm(`Nộp bài? (Em đã tự kiểm tra ${ticked}/${task.check.length} mục)\nSau khi nộp sẽ không ghi âm lại được nữa.`)) return;
    runLeave();
    await q(sb.from('speakings').update({ status: 'submitted', self_check: readChecks() }).eq('id', s.id));
    toast('Đã nộp bài 🎉');
    attempt(main, s.id);
  };
  const del = $('#delDraft');
  if (del) del.onclick = () => { runLeave(); deleteAttempt(s); };
}
