/* ===== Học thuộc từ & câu: lộ trình 20 chặng, 8 trò chơi, ôn tập ngắt quãng ===== */
const Memo = {
  get s() { const m = (Store.data.memo ||= {}); m.deck ||= {}; m.items ||= {}; m.days ||= {}; return m; },
  today() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
  addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
  GAP: [1, 2, 4, 7, 15],
  deck(id) { return MEMO_DECKS.find(d => d.id === id); },
  steps(id) { return (this.s.deck[id] ||= {}); },
  stars(id) { return Object.values(this.steps(id)).filter(Boolean).length; },
  markStep(id, k) { this.steps(id)[k] = true; this.touch(); Store.save(); },
  touch(n = 1) { const t = this.today(); this.s.days[t] = (this.s.days[t] || 0) + n; Store.save(); },
  learn(deckId) { const d = this.deck(deckId); d.items.forEach((_, i) => { const k = deckId + "#" + i; if (!this.s.items[k]) this.s.items[k] = { box: 1, due: this.addDays(1) }; }); Store.save(); },
  grade(key, ok) { const it = (this.s.items[key] ||= { box: 1, due: this.today() });
    it.box = ok ? Math.min(5, it.box + 1) : 1; it.due = this.addDays(ok ? this.GAP[it.box - 1] : 1); Store.save(); },
  due() { const t = this.today(); return Object.entries(this.s.items).filter(([, v]) => v.due <= t).map(([k]) => k); },
  item(key) { const [id, i] = key.split("#"); const d = this.deck(id); return d ? { deck: d, it: d.items[+i], key } : null; },
  streak() { let n = 0; const d = new Date(); for (;;) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (this.s.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; } return n; },
  counts() { let w = 0, s = 0, wl = 0, sl = 0; for (const [k, v] of Object.entries(this.s.items)) { const x = this.item(k); if (!x) continue; const isW = x.deck.type === "word"; if (isW) wl++; else sl++; if (v.box >= 3) isW ? w++ : s++; } return { w, s, wl, sl }; }
};
const GAMES = {
  word: [["flash", "🃏", "Thẻ ghi nhớ", "Lật thẻ, nghe phát âm, tự đánh giá đã nhớ chưa."], ["choose", "✅", "Chọn nghĩa đúng", "Chọn nghĩa tiếng Việt / từ tiếng Anh đúng."], ["match", "🧩", "Ghép cặp", "Ghép từ tiếng Anh với nghĩa tiếng Việt càng nhanh càng tốt."], ["type", "⌨️", "Nghe và gõ", "Nghe máy đọc rồi gõ lại từ cho đúng chính tả."]],
  sent: [["listen", "🔊", "Nghe và đọc theo", "Nghe câu mẫu, đọc to theo, thử đọc vào micro."], ["order", "🔀", "Xếp câu", "Bấm các từ theo đúng thứ tự để tạo câu."], ["gap", "✏️", "Điền từ thiếu", "Chọn từ còn thiếu để hoàn thành câu."], ["recall", "🎙️", "Nói lại không nhìn", "Chỉ xem nghĩa tiếng Việt và chữ cái đầu, nói hoặc gõ lại câu."]]
};
const mnorm = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
const mwords = s => String(s).split(/\s+/).filter(Boolean);
function mShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function mSim(a, b) { const x = mnorm(a).split(" "), y = mnorm(b).split(" "); const dp = Array(y.length + 1).fill(0);
  for (let i = 1; i <= x.length; i++) { let prev = 0; for (let j = 1; j <= y.length; j++) { const tmp = dp[j]; dp[j] = x[i - 1] === y[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]); prev = tmp; } } return dp[y.length] / Math.max(x.length, y.length); }
const say = (t, rate) => { TTS.stop(); TTS.speak(t, { gender: "W", rate }); };
const starsHTML = n => `<span class="m-stars">${"★".repeat(n)}<i>${"★".repeat(4 - n)}</i></span>`;

/* ---------- Trang chính ---------- */
route("memo", (view, args) => {
  if (args[0] === "deck") return memoDeck(view, Memo.deck(args[1]), args[2]);
  if (args[0] === "review") return memoReview(view);
  crumbs([["Tổng quan", "#/"], ["Học thuộc từ & câu", ""]]);
  const c = Memo.counts(), due = Memo.due().length, st = Memo.streak();
  const next = MEMO_DECKS.find(d => Memo.stars(d.id) < 4) || MEMO_DECKS[MEMO_DECKS.length - 1];
  const nw = MEMO_DECKS.filter(d => d.type === "word").reduce((a, d) => a + d.items.length, 0), ns = MEMO_DECKS.filter(d => d.type === "sent").reduce((a, d) => a + d.items.length, 0);
  view.innerHTML = `
  <div class="page-head"><div class="ico tinted">🧠</div><div><h1>Học thuộc từ & câu</h1>
  <p>${MEMO_DECKS.length} chặng đi từ dễ đến khó: ${nw} từ và cụm từ, ${ns} câu mẫu lấy từ bài học và tài liệu trong website. Mỗi chặng có 4 trò chơi ngắn, khoảng 10–15 phút. Học xong, các thẻ được đưa vào mục <b>Ôn hôm nay</b> và tự nhắc lại sau 1, 2, 4, 7, 15 ngày để nhớ lâu.</p></div></div>
  <div class="grid g4 m-stats">
    <div class="card"><span class="muted small">🔥 Chuỗi ngày học</span><div class="big">${st}<small> ngày</small></div></div>
    <div class="card"><span class="muted small">🔤 Từ đã thuộc</span><div class="big">${c.w}<small>/${nw}</small></div><span class="small muted">${c.wl} từ đang học</span></div>
    <div class="card"><span class="muted small">💬 Câu đã thuộc</span><div class="big">${c.s}<small>/${ns}</small></div><span class="small muted">${c.sl} câu đang học</span></div>
    <div class="card m-due"><span class="muted small">⏰ Ôn hôm nay</span><div class="big">${due}<small> thẻ</small></div>
      ${due ? `<a class="btn sm primary" href="#/memo/review">Ôn ngay →</a>` : `<span class="small muted">${c.wl + c.sl ? "Đã ôn xong hôm nay 👍" : "Học chặng 1 để bắt đầu"}</span>`}</div>
  </div>
  <div class="card m-how"><b>Cách học mỗi ngày (15–20 phút):</b>
    <ol><li><b>Ôn hôm nay</b> trước (nếu có thẻ đến hạn).</li><li>Học <b>1 chặng mới</b>: chơi lần lượt 4 trò chơi, mỗi trò xong được 1 ★.</li><li>Đủ 4 ★ là xong chặng, chuyển sang chặng tiếp theo. Một thẻ được tính là <b>đã thuộc</b> khi trả lời đúng ở lần ôn thứ 2 trở đi.</li></ol>
    <a class="btn primary" href="#/memo/deck/${next.id}">▶ Học tiếp: Chặng ${next.n} – ${h(next.title)}</a></div>
  <div class="sec-title"><h2>🗺️ Lộ trình ${MEMO_DECKS.length} chặng</h2><span class="small muted">🔤 = học từ · 💬 = học câu</span></div>
  <div class="m-path">${MEMO_DECKS.map((d, i) => { const n = Memo.stars(d.id), done = n === 4, cur = d.id === next.id;
    return `${d.ext && !MEMO_DECKS[i - 1].ext ? `<div class="m-sep">✨ Chặng ${d.n}–${MEMO_DECKS.length}: mở rộng – diễn đạt tự nhiên, câu hay từ đề có bài mẫu, liên từ, thành ngữ, cụm động từ</div>` : ""}<a class="m-node ${done ? "done" : ""} ${cur ? "cur" : ""} ${i % 2 ? "r" : "l"}" href="#/memo/deck/${d.id}">
      <span class="m-dot">${done ? "✓" : d.icon}</span><span class="m-txt"><small>Chặng ${d.n} · ${d.type === "word" ? "🔤 " + d.items.length + " từ" : "💬 " + d.items.length + " câu"}</small><b>${h(d.title)}</b>${starsHTML(n)}</span></a>`; }).join("")}</div>`;
});

/* ---------- Trang một chặng ---------- */
function memoDeck(view, d, game) {
  if (!d) return go("#/memo");
  crumbs([["Tổng quan", "#/"], ["Học thuộc", "#/memo"], [`Chặng ${d.n}`, ""]]);
  const G = GAMES[d.type], n = Memo.stars(d.id);
  const idx = MEMO_DECKS.indexOf(d), nx = MEMO_DECKS[idx + 1];
  if (!game) {
    view.innerHTML = `
    <div class="page-head"><div class="ico tinted">${d.icon}</div><div><h1>Chặng ${d.n}: ${h(d.title)}</h1>
    <p>${d.type === "word" ? d.items.length + " từ / cụm từ" : d.items.length + " câu mẫu"} · Nguồn: <a href="${d.src.h}">${h(d.src.t)}</a> · ${starsHTML(n)}</p></div></div>
    <div class="grid g4">${G.map(([k, ic, t, ds], i) => `<a class="card m-game ${Memo.steps(d.id)[k] ? "done" : ""}" href="#/memo/deck/${d.id}/${k}">
      <span class="m-gi">${Memo.steps(d.id)[k] ? "★" : ic}</span><b>${i + 1}. ${t}</b><span class="small muted">${ds}</span></a>`).join("")}</div>
    <div class="card"><h3 style="margin-top:0">📋 Danh sách ${d.type === "word" ? "từ" : "câu"} (bấm 🔊 để nghe)</h3>
    <table class="tbl m-list"><tbody>${d.items.map(it => `<tr><td><button class="say m-say" data-t="${h(it.en)}">🔊</button> <b>${h(it.en)}</b>${it.ex ? `<div class="small muted">${h(it.ex)}</div>` : ""}</td><td>${h(it.vi)}</td></tr>`).join("")}</tbody></table></div>
    <div class="row"><a class="btn" href="#/memo">← Lộ trình</a>${n === 4 && nx ? `<a class="btn primary" href="#/memo/deck/${nx.id}">Chặng ${nx.n}: ${h(nx.title)} →</a>` : ""}</div>`;
    $$(".m-say", view).forEach(b => b.onclick = () => say(b.dataset.t));
    return;
  }
  const gi = G.findIndex(g => g[0] === game); if (gi < 0) return go("#/memo/deck/" + d.id);
  const [k, ic, title] = G[gi];
  view.innerHTML = `<div class="m-head"><a class="btn sm" href="#/memo/deck/${d.id}">← Chặng ${d.n}</a><b>${ic} ${title}</b><span class="small muted">${h(d.title)}</span><span class="m-prog" id="mp"></span></div><div class="card m-stage" id="stage"></div>`;
  const stage = $("#stage", view), prog = t => $("#mp", view).textContent = t;
  const finish = (msg, pass = true) => {
    if (pass) { Memo.markStep(d.id, k); if (gi === 0) Memo.learn(d.id); }
    const nextG = G[gi + 1];
    stage.innerHTML = `<div class="m-done"><div class="m-big">${pass ? "🎉" : "💪"}</div><h2>${pass ? "Hoàn thành! +1 ★" : "Gần đạt rồi!"}</h2><p>${msg}</p>
      <div class="row" style="justify-content:center">${pass ? "" : `<a class="btn primary" href="#/memo/deck/${d.id}/${k}" onclick="setTimeout(render,0)">↺ Chơi lại</a>`}
      ${pass && nextG ? `<a class="btn primary" href="#/memo/deck/${d.id}/${nextG[0]}">Trò tiếp: ${nextG[2]} →</a>` : ""}
      ${pass && !nextG && nx ? `<a class="btn primary" href="#/memo/deck/${nx.id}">Chặng ${nx.n} →</a>` : ""}
      <a class="btn" href="#/memo/deck/${d.id}">Về chặng ${d.n}</a></div></div>`;
  };
  ({ flash: gFlash, choose: gChoose, match: gMatch, type: gType, listen: gListen, order: gOrder, gap: gGap, recall: gRecall })[k](stage, d, prog, finish);
}

/* ---------- Trò chơi học từ ---------- */
function gFlash(stage, d, prog, finish) {
  let q = d.items.map((_, i) => i), known = 0, flipped = false; const total = q.length;
  const show = () => {
    if (!q.length) return finish(`Chị đã nhớ cả ${total} ${d.type === "word" ? "từ" : "câu"}. Các thẻ đã vào mục Ôn hôm nay.`);
    const it = d.items[q[0]]; flipped = false; prog(`Đã nhớ ${known}/${total}`);
    stage.innerHTML = `<div class="m-card" id="fc" tabindex="0"><div class="m-front"><div class="m-word">${h(it.en)}</div><span class="small muted">Bấm vào thẻ để lật</span></div>
      <div class="m-back"><div class="m-word sm">${h(it.en)}</div><div class="m-vi">${h(it.vi)}</div>${it.ex ? `<div class="ex m-ex">${h(it.ex)}</div>` : ""}</div></div>
      <div class="row m-ctrl"><button class="btn" id="sp">🔊 Nghe</button><button class="btn" id="spl">🐢 Nghe chậm</button></div>
      <div class="row m-ctrl" id="ans" style="visibility:hidden"><button class="btn bad" id="no">😕 Chưa nhớ</button><button class="btn good" id="yes">😊 Đã nhớ</button></div>`;
    const fc = $("#fc", stage), flip = () => { flipped = !flipped; fc.classList.toggle("flip", flipped); $("#ans", stage).style.visibility = "visible"; };
    fc.onclick = flip; fc.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
    $("#sp", stage).onclick = () => say(it.en); $("#spl", stage).onclick = () => say(it.en, 0.6);
    $("#yes", stage).onclick = () => { q.shift(); known++; show(); };
    $("#no", stage).onclick = () => { q.push(q.shift()); show(); };
    say(it.en);
  };
  show();
}
function gChoose(stage, d, prog, finish) {
  const order = mShuffle(d.items.map((_, i) => i)); let i = 0, ok = 0;
  const pool = MEMO_DECKS.filter(x => x.type === "word").flatMap(x => x.items);
  const next = () => {
    if (i >= order.length) { const pct = ok / order.length; return finish(`Đúng ${ok}/${order.length} câu.${pct < 0.8 ? " Cần đúng từ 80% trở lên để được ★." : ""}`, pct >= 0.8); }
    const it = d.items[order[i]], rev = i % 2 === 1; prog(`Câu ${i + 1}/${order.length} · đúng ${ok}`);
    const field = rev ? "en" : "vi", wrong = mShuffle(d.items.concat(pool).filter(x => x[field] !== it[field]).map(x => x[field]).filter((v, j, a) => a.indexOf(v) === j)).slice(0, 3);
    const opts = mShuffle([it[field], ...wrong]);
    stage.innerHTML = `<div class="m-q"><span class="small muted">${rev ? "Từ tiếng Anh nào có nghĩa là:" : "Nghĩa của từ này là gì?"}</span><div class="m-word">${h(rev ? it.vi : it.en)}</div>${rev ? "" : `<button class="btn sm" id="sp">🔊</button>`}</div>
      <div class="m-opts">${opts.map(o => `<button class="m-opt" data-o="${h(o)}">${h(o)}</button>`).join("")}</div><div id="fb"></div>`;
    if (!rev) { $("#sp", stage).onclick = () => say(it.en); say(it.en); }
    $$(".m-opt", stage).forEach(b => b.onclick = () => {
      const right = b.dataset.o === it[field]; if (right) ok++;
      $$(".m-opt", stage).forEach(x => { x.disabled = true; if (x.dataset.o === it[field]) x.classList.add("good"); });
      if (!right) b.classList.add("bad");
      $("#fb", stage).innerHTML = `<p class="${right ? "good-t" : "bad-t"}">${right ? "✔ Chính xác!" : `✘ Đáp án đúng: <b>${h(it[field])}</b>`}</p>${it.ex ? `<p class="ex">${h(it.ex)}</p>` : ""}<button class="btn primary" id="nx">Tiếp →</button>`;
      attachSay(stage); if (rev) say(it.en);
      $("#nx", stage).onclick = () => { i++; next(); };
    });
  };
  next();
}
function gMatch(stage, d, prog, finish) {
  const rounds = []; const idx = mShuffle(d.items.map((_, i) => i)); for (let i = 0; i < idx.length; i += 6) rounds.push(idx.slice(i, i + 6));
  let r = 0, miss = 0; const t0 = Date.now(); let timer = setInterval(() => prog(`Vòng ${r + 1}/${rounds.length} · ${fmtTime((Date.now() - t0) / 1000)} · sai ${miss}`), 500); onLeave(() => clearInterval(timer));
  const play = () => {
    if (r >= rounds.length) { clearInterval(timer); return finish(`Hoàn thành trong ${fmtTime((Date.now() - t0) / 1000)}, ghép sai ${miss} lần.`); }
    const set = rounds[r]; let sel = null, left = set.length;
    const L = mShuffle(set), R = mShuffle(set);
    stage.innerHTML = `<p class="small muted" style="text-align:center">Bấm một ô bên trái, sau đó bấm nghĩa tương ứng bên phải.</p><div class="m-match"><div>${L.map(i => `<button class="m-tile" data-i="${i}" data-s="L">${h(d.items[i].en)}</button>`).join("")}</div><div>${R.map(i => `<button class="m-tile" data-i="${i}" data-s="R">${h(d.items[i].vi)}</button>`).join("")}</div></div>`;
    $$(".m-tile", stage).forEach(b => b.onclick = () => {
      if (b.classList.contains("gone")) return;
      if (b.dataset.s === "L") say(d.items[+b.dataset.i].en);
      if (!sel || sel.dataset.s === b.dataset.s) { $$(".m-tile.sel", stage).forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.i === b.dataset.i) { [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("gone"); }); sel = null; if (--left === 0) { r++; setTimeout(play, 400); } }
      else { miss++; const a = sel; [a, b].forEach(x => x.classList.add("shake")); setTimeout(() => [a, b].forEach(x => x.classList.remove("shake", "sel")), 450); sel = null; }
    });
  };
  play();
}
function gType(stage, d, prog, finish) {
  const order = mShuffle(d.items.map((_, i) => i)); let i = 0, ok = 0;
  const next = () => {
    if (i >= order.length) { const pct = ok / order.length; return finish(`Gõ đúng ${ok}/${order.length} từ.${pct < 0.7 ? " Cần đúng từ 70% trở lên để được ★." : ""}`, pct >= 0.7); }
    const it = d.items[order[i]]; let hint = 0, tries = 0; prog(`Từ ${i + 1}/${order.length} · đúng ${ok}`);
    stage.innerHTML = `<div class="m-q"><span class="small muted">Nghe và gõ lại từ / cụm từ tiếng Anh</span><div class="row" style="justify-content:center"><button class="btn primary" id="sp">🔊 Nghe</button><button class="btn" id="spl">🐢 Chậm</button></div>
      <div class="m-vi">Nghĩa: ${h(it.vi)}</div><div class="m-hint" id="hn">${it.en.replace(/[A-Za-z]/g, "_")}</div></div>
      <div class="row" style="justify-content:center"><input id="in" class="m-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ ở đây rồi nhấn Enter"><button class="btn" id="hb">💡 Gợi ý</button><button class="btn primary" id="ck">Kiểm tra</button></div><div id="fb"></div>`;
    const inp = $("#in", stage); inp.focus(); say(it.en);
    $("#sp", stage).onclick = () => say(it.en); $("#spl", stage).onclick = () => say(it.en, 0.6);
    $("#hb", stage).onclick = () => { hint++; let n = 0; $("#hn", stage).textContent = it.en.replace(/[A-Za-z]/g, c => (n++ < hint ? c : "_")); };
    const check = () => {
      const right = mnorm(inp.value) === mnorm(it.en); tries++;
      if (right || tries >= 2) {
        if (right && hint < 3) ok++;
        $("#fb", stage).innerHTML = `<p class="${right ? "good-t" : "bad-t"}">${right ? "✔ Đúng rồi!" : "✘ Đáp án:"} <b>${h(it.en)}</b></p>${it.ex ? `<p class="ex">${h(it.ex)}</p>` : ""}<button class="btn primary" id="nx">Tiếp →</button>`;
        attachSay(stage); inp.disabled = true; $("#nx", stage).focus(); $("#nx", stage).onclick = () => { i++; next(); };
      } else { $("#fb", stage).innerHTML = `<p class="bad-t">Chưa đúng, thử lại một lần nữa (có thể bấm 💡 Gợi ý).</p>`; inp.select(); }
    };
    $("#ck", stage).onclick = check; inp.onkeydown = e => { if (e.key === "Enter") check(); };
  };
  next();
}

/* ---------- Trò chơi học câu ---------- */
function micListen(onText, onEnd) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast("Trình duyệt chưa hỗ trợ nhận giọng nói – hãy dùng Chrome hoặc Edge, hoặc gõ câu trả lời."); return null; }
  const r = new SR(); r.lang = Store.settings.srLang || "en-US"; r.interimResults = false; r.maxAlternatives = 1;
  r.onresult = e => onText(e.results[0][0].transcript); r.onerror = e => { if (e.error === "not-allowed") toast("Cần cho phép trình duyệt dùng micro."); }; r.onend = () => onEnd && onEnd();
  try { r.start(); } catch (e) {} onLeave(() => { try { r.abort(); } catch (e) {} }); return r;
}
function diffHTML(target, said) { const s = new Set(mnorm(said).split(" ")); return mwords(target).map(w => `<span class="${s.has(mnorm(w)) ? "good-t" : "bad-t"}">${h(w)}</span>`).join(" "); }
function gListen(stage, d, prog, finish) {
  let i = 0;
  const show = () => {
    if (i >= d.items.length) return finish(`Chị đã nghe và đọc theo ${d.items.length} câu. Các câu đã vào mục Ôn hôm nay.`);
    const it = d.items[i]; prog(`Câu ${i + 1}/${d.items.length}`);
    stage.innerHTML = `<div class="m-q"><div class="m-sent">${h(it.en)}</div><div class="m-vi">${h(it.vi)}</div></div>
      <div class="row m-ctrl"><button class="btn primary" id="sp">🔊 Nghe</button><button class="btn" id="spl">🐢 Nghe chậm</button><button class="btn" id="mic">🎙️ Đọc thử</button></div>
      <p class="small muted" style="text-align:center">Nghe 2 lần, đọc to theo 2 lần. Bấm 🎙️ để máy kiểm tra cách đọc (Chrome/Edge).</p><div id="fb" style="text-align:center"></div>
      <div class="row m-ctrl"><button class="btn good" id="nx">Tiếp →</button></div>`;
    $("#sp", stage).onclick = () => say(it.en); $("#spl", stage).onclick = () => say(it.en, 0.6);
    $("#mic", stage).onclick = () => { $("#fb", stage).innerHTML = `<p class="muted">🎙️ Đang nghe… hãy đọc câu</p>`;
      micListen(t => { const p = Math.round(mSim(it.en, t) * 100); $("#fb", stage).innerHTML = `<p>${diffHTML(it.en, t)}</p><p class="small">Máy nghe được: “${h(t)}” · khớp <b>${p}%</b> ${p >= 80 ? "👍" : "– đọc lại chậm và rõ hơn nhé"}</p>`; }); };
    $("#nx", stage).onclick = () => { i++; show(); };
    say(it.en);
  };
  show();
}
function gOrder(stage, d, prog, finish) {
  const order = mShuffle(d.items.map((_, i) => i)); let i = 0, ok = 0;
  const next = () => {
    if (i >= order.length) return finish(`Xếp đúng ngay lần đầu ${ok}/${order.length} câu.`);
    const it = d.items[order[i]], words = mwords(it.en); let built = [], bad = false; prog(`Câu ${i + 1}/${order.length}`);
    let chips = mShuffle(words.map((w, j) => ({ w, j }))); if (words.length > 2 && chips.every((c, j) => c.j === j)) chips.reverse();
    const draw = () => {
      stage.innerHTML = `<div class="m-q"><div class="m-vi">${h(it.vi)}</div></div><div class="m-build">${built.map((c, j) => `<button class="m-chip on" data-b="${j}">${h(c.w)}</button>`).join("") || `<span class="muted small">Bấm các từ bên dưới theo đúng thứ tự…</span>`}</div>
        <div class="m-bank">${chips.map((c, j) => built.includes(c) ? `<span class="m-chip ghost">${h(c.w)}</span>` : `<button class="m-chip" data-c="${j}">${h(c.w)}</button>`).join("")}</div>
        <div class="row m-ctrl"><button class="btn" id="hint">💡 Gợi ý</button><button class="btn" id="sp">🔊</button><button class="btn primary" id="ck" ${built.length === words.length ? "" : "disabled"}>Kiểm tra</button></div><div id="fb" style="text-align:center"></div>`;
      $$("[data-c]", stage).forEach(b => b.onclick = () => { built.push(chips[+b.dataset.c]); draw(); });
      $$("[data-b]", stage).forEach(b => b.onclick = () => { built.splice(+b.dataset.b); draw(); });
      $("#sp", stage).onclick = () => say(it.en);
      $("#hint", stage).onclick = () => { bad = true; let k = 0; while (k < built.length && mnorm(built[k].w) === mnorm(words[k])) k++; built = built.slice(0, k); const c = chips.find(c => !built.includes(c) && mnorm(c.w) === mnorm(words[k])); if (c) built.push(c); draw(); };
      $("#ck", stage).onclick = () => {
        const right = mnorm(built.map(c => c.w).join(" ")) === mnorm(it.en);
        if (right) { if (!bad) ok++; say(it.en); $("#fb", stage).innerHTML = `<p class="good-t">✔ Chính xác!</p><button class="btn primary" id="nx">Tiếp →</button>`; $("#nx", stage).onclick = () => { i++; next(); }; $$(".m-chip", stage).forEach(x => x.disabled = true); }
        else { bad = true; $("#fb", stage).innerHTML = `<p class="bad-t">Chưa đúng thứ tự. Bấm vào từ ở hàng trên để gỡ từ đó (và các từ sau nó), hoặc bấm 💡 Gợi ý.</p>`; }
      };
    };
    draw();
  };
  next();
}
const M_STOP = new Set("i a an the is are am was were be to of in on at for and or but my me it its it's this that these they them their we our you your he she his her with so as by can not do don't have has had will would very really about from".split(" "));
function gGap(stage, d, prog, finish) {
  const order = mShuffle(d.items.map((_, i) => i)); let i = 0, ok = 0;
  const pool = MEMO_DECKS.filter(x => x.type === "sent").flatMap(x => x.items).flatMap(x => mwords(x.en).map(w => w.replace(/[^A-Za-z'’-]/g, ""))).filter(w => w.length > 4 && !M_STOP.has(w.toLowerCase()));
  const next = () => {
    if (i >= order.length) { const pct = ok / order.length; return finish(`Điền đúng ${ok}/${order.length} câu.${pct < 0.7 ? " Cần đúng từ 70% trở lên để được ★." : ""}`, pct >= 0.7); }
    const it = d.items[order[i]], words = mwords(it.en); prog(`Câu ${i + 1}/${order.length} · đúng ${ok}`);
    const cand = words.map((w, j) => ({ j, c: w.replace(/[^A-Za-z'’-]/g, "") })).filter(x => x.c.length > 2 && !M_STOP.has(x.c.toLowerCase())).sort((a, b) => b.c.length - a.c.length);
    const nGap = words.length > 9 && cand.length > 1 ? 2 : 1, gaps = cand.slice(0, nGap).sort((a, b) => a.j - b.j);
    const ans = gaps.map(g => g.c), fill = Array(gaps.length).fill(null);
    const bank = mShuffle([...ans, ...mShuffle(pool.filter(w => !ans.map(a => a.toLowerCase()).includes(w.toLowerCase()))).slice(0, 3)]);
    let err = false;
    const draw = () => {
      let gi = 0; const sent = words.map((w, j) => { const g = gaps.findIndex(x => x.j === j); if (g < 0) return h(w); gi++; const tail = w.slice(w.indexOf(gaps[g].c) + gaps[g].c.length); return `<button class="m-gapbox ${fill[g] ? "on" : ""}" data-g="${g}">${fill[g] ? h(fill[g]) : "_____"}</button>${h(tail)}`; }).join(" ");
      stage.innerHTML = `<div class="m-q"><div class="m-sent">${sent}</div><div class="m-vi">${h(it.vi)}</div></div><div class="m-bank">${bank.map((w, j) => fill.includes(w) ? `<span class="m-chip ghost">${h(w)}</span>` : `<button class="m-chip" data-w="${j}">${h(w)}</button>`).join("")}</div>
        <div class="row m-ctrl"><button class="btn" id="sp">🔊 Nghe gợi ý</button><button class="btn primary" id="ck" ${fill.every(Boolean) ? "" : "disabled"}>Kiểm tra</button></div><div id="fb" style="text-align:center"></div>`;
      $$("[data-w]", stage).forEach(b => b.onclick = () => { const k = fill.indexOf(null); if (k >= 0) { fill[k] = bank[+b.dataset.w]; draw(); } });
      $$("[data-g]", stage).forEach(b => b.onclick = () => { fill[+b.dataset.g] = null; draw(); });
      $("#sp", stage).onclick = () => { err = true; say(it.en); };
      $("#ck", stage).onclick = () => {
        const right = fill.every((w, k) => w.toLowerCase() === ans[k].toLowerCase());
        if (right) { if (!err) ok++; say(it.en); $("#fb", stage).innerHTML = `<p class="good-t">✔ Chính xác!</p><button class="btn primary" id="nx">Tiếp →</button>`; $("#nx", stage).onclick = () => { i++; next(); }; }
        else { err = true; $("#fb", stage).innerHTML = `<p class="bad-t">Chưa đúng. Bấm vào ô đã điền để gỡ ra và chọn lại.</p>`; }
      };
    };
    draw();
  };
  next();
}
function gRecall(stage, d, prog, finish) {
  const order = mShuffle(d.items.map((_, i) => i)); let i = 0, ok = 0;
  const next = () => {
    if (i >= order.length) { const pct = ok / order.length; return finish(`Nói / gõ lại đạt ${ok}/${order.length} câu.${pct < 0.7 ? " Cần đạt từ 70% số câu để được ★." : ""}`, pct >= 0.7); }
    const it = d.items[order[i]]; prog(`Câu ${i + 1}/${order.length} · đạt ${ok}`);
    const first = mwords(it.en).map(w => w.replace(/^([^A-Za-z]*)([A-Za-z])[A-Za-z'’-]*/, "$1$2…")).join(" ");
    stage.innerHTML = `<div class="m-q"><div class="m-vi big">${h(it.vi)}</div><div class="m-hint">${h(first)}</div></div>
      <div class="row m-ctrl"><button class="btn primary" id="mic">🎙️ Nói câu tiếng Anh</button></div>
      <div class="row" style="justify-content:center"><input id="in" class="m-input wide" autocomplete="off" spellcheck="false" placeholder="…hoặc gõ câu rồi nhấn Enter"><button class="btn" id="ck">Kiểm tra</button><button class="btn" id="sh">👀 Xem đáp án</button></div><div id="fb" style="text-align:center"></div>`;
    let done = false;
    const judge = (t, gaveUp) => { if (done) return; done = true; const p = Math.round(mSim(it.en, t) * 100), pass = !gaveUp && p >= 80; if (pass) ok++;
      say(it.en); $("#fb", stage).innerHTML = `${gaveUp ? "" : `<p>${diffHTML(it.en, t)}</p><p class="small">Khớp <b>${p}%</b> ${pass ? "👍 Đạt" : "– chưa đạt (cần từ 80%)"}</p>`}<p class="ex">${h(it.en)}</p><button class="btn primary" id="nx">Tiếp →</button>`; attachSay(stage);
      $("#nx", stage).onclick = () => { i++; next(); }; };
    $("#mic", stage).onclick = () => { $("#fb", stage).innerHTML = `<p class="muted">🎙️ Đang nghe…</p>`; micListen(t => judge(t)); };
    const inp = $("#in", stage); $("#ck", stage).onclick = () => inp.value.trim() && judge(inp.value); inp.onkeydown = e => { if (e.key === "Enter" && inp.value.trim()) judge(inp.value); };
    $("#sh", stage).onclick = () => judge("", true);
  };
  next();
}

/* ---------- Ôn tập ngắt quãng ---------- */
function memoReview(view) {
  crumbs([["Tổng quan", "#/"], ["Học thuộc", "#/memo"], ["Ôn hôm nay", ""]]);
  const keys = mShuffle(Memo.due()).slice(0, 20); let i = 0, ok = 0;
  view.innerHTML = `<div class="m-head"><a class="btn sm" href="#/memo">← Học thuộc</a><b>⏰ Ôn hôm nay</b><span class="small muted">Trả lời đúng → thẻ được nhắc lại thưa hơn; sai → nhắc lại vào ngày mai</span><span class="m-prog" id="mp"></span></div><div class="card m-stage" id="stage"></div>`;
  const stage = $("#stage", view);
  if (!keys.length) { stage.innerHTML = `<div class="m-done"><div class="m-big">✅</div><h2>Không có thẻ nào đến hạn</h2><p>Hãy học thêm một chặng mới.</p><a class="btn primary" href="#/memo">Về lộ trình</a></div>`; return; }
  const words = MEMO_DECKS.filter(x => x.type === "word").flatMap(x => x.items);
  const next = () => {
    if (i >= keys.length) { Memo.touch(); stage.innerHTML = `<div class="m-done"><div class="m-big">🎉</div><h2>Ôn xong ${keys.length} thẻ</h2><p>Đúng ${ok}/${keys.length}. Thẻ sai sẽ xuất hiện lại vào ngày mai.</p><a class="btn primary" href="#/memo">Về lộ trình</a></div>`; return; }
    const x = Memo.item(keys[i]); if (!x) { i++; return next(); }
    const it = x.it; $("#mp", view).textContent = `${i + 1}/${keys.length} · đúng ${ok}`;
    const done = right => { Memo.grade(x.key, right); if (right) ok++; say(it.en);
      $("#fb", stage).innerHTML = `<p class="${right ? "good-t" : "bad-t"}">${right ? "✔ Đúng" : "✘ Đáp án:"} <b>${h(it.en)}</b> = ${h(it.vi)}</p><button class="btn primary" id="nx">Tiếp →</button>`; $("#nx", stage).onclick = () => { i++; next(); }; };
    if (x.deck.type === "word" && Math.random() < 0.5) {
      const opts = mShuffle([it.vi, ...mShuffle(words.filter(w => w.vi !== it.vi).map(w => w.vi)).slice(0, 3)]);
      stage.innerHTML = `<div class="m-q"><span class="small muted">Nghĩa của từ này là gì?</span><div class="m-word">${h(it.en)}</div></div><div class="m-opts">${opts.map(o => `<button class="m-opt" data-o="${h(o)}">${h(o)}</button>`).join("")}</div><div id="fb" style="text-align:center"></div>`;
      say(it.en);
      $$(".m-opt", stage).forEach(b => b.onclick = () => { $$(".m-opt", stage).forEach(y => { y.disabled = true; if (y.dataset.o === it.vi) y.classList.add("good"); }); const r = b.dataset.o === it.vi; if (!r) b.classList.add("bad"); done(r); });
    } else if (x.deck.type === "word") {
      stage.innerHTML = `<div class="m-q"><span class="small muted">Gõ từ tiếng Anh có nghĩa:</span><div class="m-word">${h(it.vi)}</div><div class="m-hint">${h(it.en.replace(/(\w)\w*/g, (m, a) => a + "_".repeat(m.length - 1)))}</div></div>
        <div class="row" style="justify-content:center"><input id="in" class="m-input" autocomplete="off" spellcheck="false"><button class="btn primary" id="ck">Kiểm tra</button></div><div id="fb" style="text-align:center"></div>`;
      const inp = $("#in", stage); inp.focus(); const ck = () => { inp.disabled = true; done(mnorm(inp.value) === mnorm(it.en)); }; $("#ck", stage).onclick = ck; inp.onkeydown = e => { if (e.key === "Enter") ck(); };
    } else {
      const ws = mwords(it.en); let built = []; let chips = mShuffle(ws.map((w, j) => ({ w, j })));
      const draw = () => { stage.innerHTML = `<div class="m-q"><span class="small muted">Xếp lại câu có nghĩa:</span><div class="m-vi">${h(it.vi)}</div></div><div class="m-build">${built.map((c, j) => `<button class="m-chip on" data-b="${j}">${h(c.w)}</button>`).join("") || `<span class="muted small">Bấm các từ theo thứ tự…</span>`}</div>
        <div class="m-bank">${chips.map((c, j) => built.includes(c) ? `<span class="m-chip ghost">${h(c.w)}</span>` : `<button class="m-chip" data-c="${j}">${h(c.w)}</button>`).join("")}</div><div class="row m-ctrl"><button class="btn primary" id="ck" ${built.length === ws.length ? "" : "disabled"}>Kiểm tra</button></div><div id="fb" style="text-align:center"></div>`;
        $$("[data-c]", stage).forEach(b => b.onclick = () => { built.push(chips[+b.dataset.c]); draw(); });
        $$("[data-b]", stage).forEach(b => b.onclick = () => { built.splice(+b.dataset.b); draw(); });
        $("#ck", stage).onclick = () => { $$(".m-chip", stage).forEach(y => y.disabled = true); $("#ck", stage).disabled = true; done(mnorm(built.map(c => c.w).join(" ")) === mnorm(it.en)); }; };
      draw();
    }
  };
  next();
}

/* Thẻ cho trang Tổng quan */
function memoHomeCard() {
  const due = Memo.due().length, next = MEMO_DECKS.find(d => Memo.stars(d.id) < 4) || MEMO_DECKS[0], c = Memo.counts();
  return `<div class="card plan-home"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="muted small">🧠 Học thuộc từ & câu · 🔥 ${Memo.streak()} ngày liên tiếp · đã thuộc ${c.w} từ, ${c.s} câu</span>
    <h3 style="margin:.2em 0">Chặng ${next.n}: ${h(next.title)} ${starsHTML(Memo.stars(next.id))}</h3></div>
    <div class="row">${due ? `<a class="btn sm" href="#/memo/review">⏰ Ôn ${due} thẻ</a>` : ""}<a class="btn sm primary" href="#/memo/deck/${next.id}">▶ Học tiếp</a></div></div></div>`;
}
