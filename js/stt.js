/* ===== Chuyển giọng nói thành chữ ngay trên trình duyệt (Whisper – transformers.js) =====
   Dùng cho điện thoại và các trình duyệt không có nhận dạng giọng nói (iPhone, Zalo, Facebook…).
   Lần đầu dùng sẽ tải mô hình từ Internet (lưu vào bộ nhớ đệm của trình duyệt cho lần sau).
   Âm thanh được xử lý ngay trên máy, không gửi lên máy chủ. */
const STT = {
  LIB: "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1",
  MODELS: { "Xenova/whisper-tiny.en": "Nhanh – khoảng 40 MB (khuyên dùng cho điện thoại)", "Xenova/whisper-base.en": "Chính xác hơn – khoảng 80 MB (máy tính / điện thoại mạnh)" },
  model() { return Store.settings.sttModel || "Xenova/whisper-tiny.en"; },
  _p: null, _m: null,
  load(onProg) {
    if (!this._p || this._m !== this.model()) {
      this._m = this.model();
      this._p = (async () => {
        const T = await import(this.LIB);
        T.env.allowLocalModels = false;
        return T.pipeline("automatic-speech-recognition", this._m, { progress_callback: onProg });
      })();
      this._p.catch(() => { this._p = null; });
    }
    return this._p;
  },
  /* Giải mã mọi định dạng trình duyệt đọc được (m4a, mp3, wav, webm, ogg…) rồi chuyển về 16 kHz, 1 kênh */
  async toPCM(blob) {
    const buf = await blob.arrayBuffer();
    const AC = window.AudioContext || window.webkitAudioContext;
    const ac = new AC();
    const audio = await new Promise((res, rej) => { const p = ac.decodeAudioData(buf, res, rej); if (p && p.catch) p.catch(rej); });
    try { ac.close && ac.close(); } catch (e) {}
    const sr = 16000, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const off = new OAC(1, Math.max(1, Math.ceil(audio.duration * sr)), sr);
    const src = off.createBufferSource(); src.buffer = audio; src.connect(off.destination); src.start(0);
    const out = await new Promise(res => { const p = off.startRendering(); if (p && p.then) p.then(res); else off.oncomplete = e => res(e.renderedBuffer); });
    return { pcm: out.getChannelData(0), duration: audio.duration };
  },
  async transcribe(blob, onProg) {
    const { pcm, duration } = await this.toPCM(blob);
    if (duration < 0.5) throw new Error("Bản ghi quá ngắn hoặc không có tiếng.");
    const asr = await this.load(onProg);
    onProg && onProg({ status: "transcribing" });
    const r = await asr(pcm, { chunk_length_s: 30, stride_length_s: 5 });
    return { text: String((r && r.text) || "").replace(/\s+/g, " ").trim(), duration };
  }
};

/* Khung "Thu âm bằng điện thoại" dùng trong phần luyện nói.
   opts: { ans, getAudio:()=>blobUrl|null, onText:(text, seconds)=>void } */
function phoneRecHTML() {
  return `<div class="card sp-phone" id="phoneBox"><b>📱 Luyện trên điện thoại</b>
  <p class="small muted" style="margin:.3em 0 .6em">Nếu ô chữ phía trên không tự hiện lời nói (thường gặp trên iPhone hoặc khi mở trong Zalo, Facebook): ghi âm bằng nút <b>🎙️ Bắt đầu nói</b> rồi bấm <b>🧠 Chuyển bản ghi thành chữ</b>, hoặc ghi bằng ứng dụng Ghi âm của điện thoại rồi tải tệp lên.</p>
  <div class="row"><label class="btn sm">🎙️ Mở ứng dụng ghi âm<input type="file" accept="audio/*" capture id="phCap" hidden></label>
  <label class="btn sm">📂 Chọn tệp ghi âm<input type="file" accept="audio/*,video/mp4,.m4a,.mp3,.wav,.aac,.ogg,.webm,.amr,.3gp" id="phFile" hidden></label>
  <button class="btn sm" id="phPage">🧠 Chuyển bản ghi thành chữ</button></div>
  <div class="small" id="phStat" style="margin-top:6px"></div>
  <p class="small muted" style="margin:.5em 0 0">Cách nhanh khác: bấm vào ô chữ rồi dùng nút 🎤 trên bàn phím điện thoại để đọc chính tả. Lần đầu chuyển chữ cần mạng để tải mô hình AI (${h(STT.MODELS[STT.model()] || STT.model())}); âm thanh được xử lý ngay trên máy, không gửi đi đâu.</p></div>`;
}
function phoneRecBind(opts) {
  const stat = $("#phStat"); if (!stat) return;
  let busy = false;
  const say = (html) => { const s = $("#phStat"); if (s) s.innerHTML = html; };
  const run = async (blob, label) => {
    if (busy) return; busy = true;
    say(`⏳ Đang xử lý ${h(label)}…`);
    try {
      const r = await STT.transcribe(blob, p => {
        if (p.status === "progress" && p.file && /onnx/.test(p.file)) say(`⬇️ Đang tải mô hình AI (chỉ lần đầu): ${Math.round(p.progress || 0)}%`);
        else if (p.status === "transcribing") say("🧠 Đang chuyển giọng nói thành chữ… (khoảng 10–60 giây tùy máy)");
      });
      if (!r.text) { say("⚠️ Không nhận ra lời nói. Hãy nói to, rõ và gần micro hơn rồi thử lại."); }
      else { say(`✅ Đã chuyển thành chữ (${Math.round(r.duration)} giây ghi âm). Kiểm tra và sửa lại ô chữ nếu cần.`); opts.onText(r.text, r.duration); }
    } catch (e) {
      say(`⚠️ Chưa chuyển được thành chữ: ${h(e.message || String(e))}. Kiểm tra kết nối mạng (lần đầu cần tải mô hình) hoặc thử tệp định dạng khác (m4a, mp3, wav). Chị vẫn có thể gõ hoặc đọc chính tả vào ô chữ.`);
    }
    busy = false;
  };
  const onFile = e => { const f = e.target.files && e.target.files[0]; if (!f) return; opts.onAudio && opts.onAudio(URL.createObjectURL(f)); run(f, "tệp ghi âm “" + f.name + "”"); e.target.value = ""; };
  $("#phCap").onchange = onFile; $("#phFile").onchange = onFile;
  $("#phPage").onclick = async () => {
    const url = opts.getAudio();
    if (!url) return say("ℹ️ Chưa có bản ghi trên trang. Bấm 🎙️ Bắt đầu nói, nói xong bấm ⏹ Dừng, rồi bấm lại nút này – hoặc tải tệp ghi âm lên.");
    run(await (await fetch(url)).blob(), "bản ghi trên trang");
  };
  opts.api && (opts.api.run = run);
}
