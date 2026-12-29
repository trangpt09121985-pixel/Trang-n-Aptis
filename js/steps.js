/* ===== Học từng bước: bậc thang từ dễ đến khó, mở khóa lần lượt ===== */
const Steps = {
  get s() { return (Store.data.steps ||= {}); },
  all() { return STEPS.levels.flatMap((L, li) => L.steps.map((st, si) => ({ ...st, L, li, si, code: `${li + 1}.${si + 1}` }))); },
  done(id) { return !!this.s[id]; },
  openAll() { return !!Store.settings.stepsOpen; },
  unlocked(i, list) { return i === 0 || this.openAll() || this.done(list[i - 1].id) || this.done(list[i].id); },
  next() { const a = this.all(); return a.find(x => !this.done(x.id)) || null; },
  pass(n) { return Math.max(1, Math.ceil(n * 2 / 3)); },
  /* Câu hỏi kiểm tra: đáp án đúng luôn là o[0] trong dữ liệu, khi hiển thị sẽ xáo trộn */
  build(st) {
    const out = [];
    (st.check || []).forEach((c, ci) => {
      if (!c.auto) return out.push({ q: c.q, o: c.o, why: c.why });
      const d = MEMO_DECKS.find(x => x.id === c.auto); if (!d) return;
      const pool = mShuffle(d.items).slice(0, c.n || 3);
      pool.forEach(it => {
        const wrong = mShuffle(d.items.filter(x => x !== it && x.vi !== it.vi)).slice(0, 2).map(x => x.vi);
        out.push({ q: `“${it.en.replace(/\s*\/.*\/\s*$/, "")}” nghĩa là gì?`, o: [it.vi, ...wrong], why: it.ex ? `Ví dụ: ${it.ex}` : "" });
      });
    });
    return out.map(x => ({ ...x, order: mShuffle(x.o.map((_, i) => i)) }));
  }
};

route("steps", (view, args) => {
  if (args[0]) return stepPage(view, args[0]);
  crumbs([["Tổng quan", "#/"], ["Học từng bước", ""]]);
  const list = Steps.all(), nDone = list.filter(x => Steps.done(x.id)).length, nx = Steps.next();
  const mins = list.reduce((a, x) => a + x.m, 0);
  view.innerHTML = `
  <div class="page-head"><div class="ico tinted">🪜</div><div><h1>Học từng bước – từ dễ đến khó</h1>
  <p>${STEPS.levels.length} bậc, ${list.length} bước nhỏ (10–25 phút mỗi bước, tổng khoảng ${Math.round(mins / 60)} giờ). Mỗi bước có 3 phần: <b>① Học ý chính</b> → <b>② Kiểm tra nhanh</b> (đúng từ 2/3 số câu trở lên để qua) → <b>③ Thực hành</b> nói hoặc viết. Làm xong bước trước thì bước sau mới mở.</p></div></div>
  <div class="grid g2 plan-top">
    <div class="card"><h3 style="margin-top:0">📈 Tiến độ</h3>
      <div class="plan-bar"><i style="width:${Math.round(nDone / list.length * 100)}%"></i></div>
      <p class="small muted">${nDone}/${list.length} bước đã xong</p>
      <div class="row">${nx ? `<a class="btn primary" href="#/steps/${nx.id}">▶ Bước ${nx.code}: ${h(nx.t)}</a>` : `<span class="pill good">🎉 Đã hoàn thành toàn bộ lộ trình</span>`}</div></div>
    <div class="card"><h3 style="margin-top:0">⚙️ Cách học</h3>
      <ul class="small" style="margin:.2em 0 .6em;padding-left:1.2em"><li>Mỗi ngày làm 1–2 bước, không cần làm nhanh.</li><li>Bước có 🧠 sẽ đưa từ và câu vào mục <a href="#/memo">Ôn hôm nay</a> để ôn lại theo lịch.</li><li>Bước Speaking dùng được ghi âm điện thoại; AI chuyển bản ghi thành chữ rồi chấm.</li></ul>
      <label class="small"><input type="checkbox" id="stOpen" ${Steps.openAll() ? "checked" : ""}> Mở khóa tất cả các bước (học tự do, không theo thứ tự)</label>
      <div class="row" style="margin-top:8px"><button class="btn sm" id="stReset">↺ Xóa tiến độ</button></div></div>
  </div>
  ${STEPS.levels.map((L, li) => { const ls = list.filter(x => x.li === li), k = ls.filter(x => Steps.done(x.id)).length;
    return `<div class="sec-title"><h2>${L.icon} ${h(L.title)}</h2><span class="pill ${k === ls.length ? "good" : ""}">${k}/${ls.length}</span></div>
    <p class="muted small" style="margin-top:-6px">${h(L.desc)}</p>
    <div class="st-list">${ls.map(x => { const i = list.indexOf(x), ok = Steps.done(x.id), open = Steps.unlocked(i, list), cur = nx && nx.id === x.id;
      return `<a class="st-row ${ok ? "done" : ""} ${open ? "" : "locked"} ${cur ? "cur" : ""}" href="#/steps/${x.id}" data-i="${i}">
        <span class="st-dot">${ok ? "✓" : open ? x.code : "🔒"}</span>
        <span class="st-txt"><b>${h(x.t)}</b><small>${SKILLS[x.sk]?.icon || "💡"} ${SKILLS[x.sk]?.name || ""} · ~${x.m}′${(x.check || []).length ? " · có kiểm tra nhanh" : ""}${ok && Steps.s[x.id].score ? " · " + h(Steps.s[x.id].score) : ""}</small></span>
        <span class="st-go">${cur ? "Học tiếp →" : ok ? "Ôn lại" : open ? "Bắt đầu" : ""}</span></a>`; }).join("")}</div>`; }).join("")}`;
  $$(".st-row.locked", view).forEach(a => a.onclick = e => { e.preventDefault(); toast("Hoàn thành bước trước để mở bước này (hoặc bật “Mở khóa tất cả”)."); });
  $("#stOpen").onchange = e => { Store.setSetting("stepsOpen", e.target.checked); render(); };
  $("#stReset").onclick = () => { if (!confirm("Xóa toàn bộ tiến độ Học từng bước?")) return; Store.data.steps = {}; Store.save(); render(); };
});

function stepPage(view, id) {
  const list = Steps.all(), i = list.findIndex(x => x.id === id), st = list[i];
  if (!st) return go("#/steps");
  if (!Steps.unlocked(i, list)) { toast("Bước này chưa mở – hãy hoàn thành bước trước."); return go("#/steps/" + list[i - 1].id); }
  crumbs([["Tổng quan", "#/"], ["Học từng bước", "#/steps"], ["Bước " + st.code, ""]]);
  const Qs = Steps.build(st), need = Steps.pass(Qs.length), prev = list[i - 1], nxt = list[i + 1];
  let passed = !Qs.length || Steps.done(st.id);
  const sp = st.sk === "speaking";
  view.innerHTML = `
  <div class="page-head t-${st.sk}"><div class="ico tinted">${st.L.icon}</div><div><span class="small muted">${h(st.L.title)} · Bước ${st.code} · ~${st.m} phút</span><h1>${h(st.t)}</h1></div></div>
  <div class="card st-card"><h3>① Học ý chính</h3>
    <ul class="st-keys">${st.keys.map(k => `<li>${h(k)}</li>`).join("")}</ul>
    ${st.learn.length ? `<div class="row">${st.learn.map(([t, href]) => `<a class="btn sm primary" href="${href}">${h(t)}</a>`).join("")}</div>` : ""}</div>
  ${Qs.length ? `<div class="card st-card"><h3>② Kiểm tra nhanh <span class="pill">${Qs.length} câu · cần đúng ${need}</span></h3>
    <div id="stQ">${Qs.map((q, k) => `<div class="st-q" data-k="${k}"><p><b>${k + 1}.</b> ${h(q.q)}</p>
      <div class="st-opts">${q.order.map(oi => `<label><input type="radio" name="q${k}" value="${oi}"> ${h(q.o[oi])}</label>`).join("")}</div><div class="st-why small"></div></div>`).join("")}</div>
    <div class="row"><button class="btn primary" id="stChk">✔ Chấm</button><button class="btn" id="stNew">↻ Đổi câu hỏi</button><span id="stRes" class="small"></span></div></div>` : ""}
  <div class="card st-card"><h3>${Qs.length ? "③" : "②"} Thực hành</h3>
    ${sp ? `<p class="small muted">📱 Trên điện thoại: mở bài, bấm 🎙️ Bắt đầu nói. Nếu máy không tự hiện chữ, dùng khung “Luyện trên điện thoại” → “Mở ứng dụng ghi âm” hoặc “Chọn tệp ghi âm”; AI chuyển bản ghi thành chữ rồi chấm điểm.</p>` : ""}
    <div class="st-use">${st.use.map(([t, href]) => `<a class="btn" href="${href}">${h(t)}</a>`).join("")}</div></div>
  <div class="row st-foot">${prev ? `<a class="btn" href="#/steps/${prev.id}">← Bước ${prev.code}</a>` : `<a class="btn" href="#/steps">← Lộ trình</a>`}<span class="spacer"></span>
    <button class="btn primary" id="stDone" ${passed ? "" : "disabled"}>${Steps.done(st.id) ? "✓ Đã hoàn thành" : "✔ Hoàn thành bước này"}</button>
    ${nxt ? `<a class="btn" id="stNext" href="#/steps/${nxt.id}" ${Steps.done(st.id) || Steps.openAll() ? "" : 'style="display:none"'}>Bước ${nxt.code} →</a>` : ""}</div>
  ${!passed ? `<p class="small muted" id="stHint">Làm đúng ít nhất ${need}/${Qs.length} câu kiểm tra để hoàn thành bước.</p>` : ""}`;
  attachSay(view);
  let score = "";
  const chk = $("#stChk");
  if (chk) chk.onclick = () => {
    let ok = 0;
    Qs.forEach((q, k) => { const box = $(`.st-q[data-k="${k}"]`), v = $(`input[name="q${k}"]:checked`, box), right = v && +v.value === 0; if (right) ok++;
      box.classList.toggle("ok", !!right); box.classList.toggle("bad", !right);
      $(".st-why", box).innerHTML = `${right ? "✅ Đúng." : `❌ Đáp án: <b>${h(q.o[0])}</b>.`} ${h(q.why || "")}`; });
    score = `${ok}/${Qs.length} câu đúng`;
    if (ok >= need) { passed = true; $("#stDone").disabled = false; $("#stRes").innerHTML = `<span class="pill good">${score} – đạt</span>`; $("#stHint")?.remove(); }
    else $("#stRes").innerHTML = `<span class="pill bad">${score} – chưa đạt, xem giải thích rồi làm lại</span>`;
  };
  const nw = $("#stNew"); if (nw) nw.onclick = () => stepPage(view, id);
  $("#stDone").onclick = () => {
    if (!passed) return;
    Steps.s[st.id] = { t: Date.now(), score: score || Steps.s[st.id]?.score || "" }; Store.save();
    $("#stDone").textContent = "✓ Đã hoàn thành"; const n = $("#stNext"); if (n) n.style.display = "";
    toast(nxt ? `🎉 Xong bước ${st.code}! Đã mở bước ${nxt.code}.` : "🎉 Chị đã hoàn thành toàn bộ lộ trình!");
  };
}

/* Thẻ "Học từng bước" cho trang Tổng quan */
function stepsHomeCard() {
  const list = Steps.all(), nx = Steps.next(), n = list.filter(x => Steps.done(x.id)).length;
  return `<div class="card st-home"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="muted small">🪜 Học từng bước · ${n}/${list.length} bước</span>
    <h3 style="margin:.2em 0">${nx ? `Bước ${nx.code}: ${h(nx.t)}` : "Đã hoàn thành toàn bộ lộ trình"}</h3>${nx ? `<span class="small muted">${h(nx.L.title)} · ~${nx.m} phút</span>` : ""}</div>
    <a class="btn sm primary" href="${nx ? "#/steps/" + nx.id : "#/steps"}">${nx ? "Học bước này →" : "Xem lộ trình"}</a></div>
    <div class="plan-bar" style="margin-top:8px"><i style="width:${Math.round(n / list.length * 100)}%"></i></div></div>`;
}
