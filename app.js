(function () {
  var C = window.CheckCore, $ = function (s) { return document.querySelector(s); };
  var $all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var html = document.documentElement;
  var STAGE_IDX = {}; C.STAGES.forEach(function (s, i) { STAGE_IDX[s] = i + 1; });
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }

  /* ───── 显示设置：外观、字号、对比度、动效 ───── */
  var DKEY = "chat14-display";
  var raw = load(DKEY) || {};
  var disp = {
    theme: raw.theme === "light" || raw.theme === "dark" ? raw.theme : "auto",
    text: raw.text === "l" || raw.text === "xl" ? raw.text : "m",
    contrast: raw.contrast === "high" ? "high" : "std",
    motion: raw.motion === "reduce" ? "reduce" : "std"
  };
  function applyDisp() {
    html.dataset.theme = disp.theme; html.dataset.text = disp.text; html.dataset.contrast = disp.contrast; html.dataset.motion = disp.motion;
    $all("[data-set]").forEach(function (b) { b.setAttribute("aria-pressed", String(disp[b.dataset.set] === b.dataset.val)); });
    var sw = $("#elderSwitch"), elder = disp.text !== "m" && disp.contrast === "high" && disp.motion === "reduce";
    if (sw) sw.setAttribute("aria-checked", String(elder));
  }
  function setDisp(k, v) { disp[k] = v; store(DKEY, disp); applyDisp(); }
  $all("[data-set]").forEach(function (b) { b.addEventListener("click", function () { setDisp(b.dataset.set, b.dataset.val); }); });
  var elderSwitch = $("#elderSwitch");
  if (elderSwitch) elderSwitch.addEventListener("click", function () {
    var on = elderSwitch.getAttribute("aria-checked") !== "true";
    disp.text = on ? "l" : "m"; disp.contrast = on ? "high" : "std"; disp.motion = on ? "reduce" : "std";
    store(DKEY, disp); applyDisp();
  });
  var menu = $("#displayMenu");
  if (menu) {
    document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.open) { menu.open = false; var s = menu.querySelector("summary"); if (s) s.focus(); } });
  }
  if (window.matchMedia) {
    var mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var explicitMotion = raw.motion === "std" || raw.motion === "reduce";
    var onReduceChange = function (e) { if (!explicitMotion) { disp.motion = e.matches ? "reduce" : "std"; applyDisp(); } };
    if (mqReduce.addEventListener) mqReduce.addEventListener("change", onReduceChange);
    else if (mqReduce.addListener) mqReduce.addListener(onReduceChange);
  }
  applyDisp();

  /* ───── 评审表 ───── */
  var KEY = "chat14-reviews";
  var saved = load(KEY); if (!Array.isArray(saved)) saved = [];
  var rv = { id: null, name: "", scene: C.SCENES[0], ans: {} };
  $("#scene").innerHTML = C.SCENES.map(function (s) { return "<option>" + s + "</option>"; }).join("");
  function items() {
    $("#items").innerHTML = C.STAGES.map(function (st) {
      return '<fieldset class="stage" style="--c:var(--st-' + STAGE_IDX[st] + ')"><legend>' + st + "</legend>" + C.ITEMS.filter(function (i) { return i.stage === st; }).map(function (it) {
        var a = rv.ans[it.id] || {};
        return '<div class="item' + (it.red ? " red" : "") + '" data-id="' + it.id + '"><div class="it-h"><b>' + esc(it.name) + "</b>" + (it.red ? '<span class="tag">红线</span>' : "") + '</div><p class="std"><b>合格</b>：' + esc(it.std) + '</p><p class="mis"><b>常见失分</b>：' + esc(it.miss) + '</p><div class="opts" role="group" aria-label="' + esc(it.name) + ' 的评审结果">' +
          [["pass", "通过"], ["fail", "不通过"], ["na", "不适用"]].map(function (o) { return '<button type="button" aria-pressed="' + (a.v === o[0]) + '" data-v="' + o[0] + '" class="opt ' + o[0] + '"><span class="oi" aria-hidden="true"></span>' + o[1] + "</button>"; }).join("") +
          '</div><label class="nl">备注<input class="note" placeholder="看到了什么，写在这里" value="' + esc(a.note || "") + '"></label><details class="basis"><summary>依据</summary><p>' + esc(it.ref) + "</p></details></div>";
      }).join("") + "</fieldset>";
    }).join("");
  }
  var RING_C = 2 * Math.PI * 52;
  function summary() {
    var s = C.summarize(rv.ans);
    var v = $("#verdict"); v.textContent = s.verdict;
    v.className = "verdict v-" + (s.verdict === "基本合格" ? "ok" : s.verdict === "未填完" ? "wait" : "bad");
    $("#rate").textContent = s.rate == null ? "—" : s.rate + "%";
    var rf = $("#ringFg");
    if (rf) { rf.style.strokeDasharray = RING_C.toFixed(1); rf.style.strokeDashoffset = (s.rate == null ? RING_C : RING_C * (1 - s.rate / 100)).toFixed(1); }
    $("#counts").textContent = "通过 " + s.pass + " · 不通过 " + s.fail + " · 不适用 " + s.na + " · 未填 " + s.un;
    $("#bars").innerHTML = C.STAGES.map(function (st) {
      var b = s.by[st], cells = "";
      for (var i = 0; i < b.total; i++) { var k = i < b.pass ? "p" : i < b.pass + b.fail ? "f" : i < b.pass + b.fail + b.na ? "n" : "u"; cells += '<i class="x ' + k + '"></i>'; }
      return '<div class="bar"><span>' + st + '</span><span class="cells">' + cells + "</span><em>" + (b.rate == null ? "—" : b.rate + "%") + "</em></div>";
    }).join("");
    $("#fixes").innerHTML = s.fails.length ? s.fails.map(function (it) { return "<li" + (it.red ? ' class="red"' : "") + "><b>" + esc(it.stage + " · " + it.name) + "</b>　" + esc(it.fix) + "</li>"; }).join("") : '<li class="none">还没有不通过的项。</li>';
  }
  $("#items").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-v]"); if (!b) return;
    var id = b.closest(".item").dataset.id, a = rv.ans[id] || {};
    a.v = a.v === b.dataset.v ? undefined : b.dataset.v; rv.ans[id] = a;
    b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.v === a.v); });
    summary();
  });
  $("#items").addEventListener("input", function (e) { if (!e.target.classList.contains("note")) return; var id = e.target.closest(".item").dataset.id; (rv.ans[id] = rv.ans[id] || {}).note = e.target.value; });
  $("#pname").addEventListener("input", function (e) { rv.name = e.target.value; });
  $("#scene").addEventListener("change", function (e) { rv.scene = e.target.value; });
  function dl(name, text, type) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 300); }
  $("#expMd").addEventListener("click", function () { dl("适老评审-" + (rv.name || "未命名") + ".md", C.toMd(rv), "text/markdown"); });
  $("#expCsv").addEventListener("click", function () { dl("适老评审-" + (rv.name || "未命名") + ".csv", C.toCSV(rv), "text/csv"); });
  function list() {
    $("#saved").innerHTML = saved.length ? saved.map(function (x, i) { var s = C.summarize(x.ans); return '<li><button type="button" class="lnk" data-load="' + i + '">' + esc(x.name || "未命名") + "（" + esc(x.scene) + "）</button> " + s.verdict + (s.rate == null ? "" : " · " + s.rate + "%") + ' <button type="button" class="lnk del" data-del="' + i + '" aria-label="删除">删除</button></li>'; }).join("") : '<li class="none">还没有保存的评审。</li>';
  }
  $("#save").addEventListener("click", function () {
    if (!rv.name.trim()) { $("#saveMsg").textContent = "先填产品或服务名称。"; $("#pname").focus(); return; }
    var copy = JSON.parse(JSON.stringify(rv)); if (!copy.id) copy.id = rv.id = "R" + Date.now();
    var i = saved.findIndex(function (x) { return x.id === copy.id; }); if (i >= 0) saved[i] = copy; else saved.push(copy);
    store(KEY, saved); $("#saveMsg").textContent = "已保存在本机浏览器。"; list();
  });
  $("#newRv").addEventListener("click", function () { rv = { id: null, name: "", scene: C.SCENES[0], ans: {} }; $("#pname").value = ""; $("#scene").value = rv.scene; $("#saveMsg").textContent = ""; items(); summary(); });
  $("#saved").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.load != null) { rv = JSON.parse(JSON.stringify(saved[+b.dataset.load])); $("#pname").value = rv.name; $("#scene").value = rv.scene; items(); summary(); }
    if (b.dataset.del != null) { saved.splice(+b.dataset.del, 1); store(KEY, saved); list(); }
  });
  /* ───── 问题库 ───── */
  $("#pStage").innerHTML = '<option value="">全部环节</option>' + C.STAGES.map(function (s) { return "<option>" + s + "</option>"; }).join("");
  function probs() {
    var st = $("#pStage").value, onlyV = $("#pVer").checked;
    var L = C.PROBLEMS.filter(function (p) { return (!st || p.stage === st) && (!onlyV || p.ev.indexOf("已核对") === 0); });
    $("#plist").innerHTML = L.map(function (p) { return '<li><span class="ps" style="--c:var(--st-' + STAGE_IDX[p.stage] + ')">' + p.stage + "</span>" + esc(p.text) + '<small class="' + (p.ev.indexOf("已核对") === 0 ? "ok" : "") + '">' + esc(p.ev) + "</small></li>"; }).join("") || '<li class="none">没有符合条件的问题。</li>';
    $("#pcount").textContent = L.length + " 条";
  }
  $("#pStage").addEventListener("change", probs); $("#pVer").addEventListener("change", probs);
  items(); summary(); list(); probs();

  /* ───── 来源筛选与设计系统筛选 ───── */
  var refBtns = $all("button[data-region]");
  function refCount() { var n = $all(".ref[data-region]:not([hidden])").length, rc = $("#refCount"); if (rc) rc.textContent = "显示 " + n + " / " + WORLD_TOTAL + " 条"; }
  var WORLD_TOTAL = $all(".ref[data-region]").length;
  refBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      refBtns.forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
      var r = b.dataset.region;
      $all(".ref[data-region]").forEach(function (c) { c.hidden = !(r === "all" || c.dataset.region === r); });
      refCount();
    });
  });
  if (refBtns.length) refCount();

  var catBtns = $all("button.chip[data-cat]"), dsRows = $all("#dsTable tbody tr");
  function catCount() { var on = dsRows.filter(function (r) { return !r.hidden; }).length, dc = $("#dsCount"); if (dc) dc.textContent = "显示 " + on + " / " + dsRows.length + " 条"; }
  catBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      catBtns.forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
      var c = b.dataset.cat; dsRows.forEach(function (r) { r.hidden = !(c === "all" || r.dataset.cat === c); });
      catCount();
    });
  });
  if (catBtns.length) catCount();

  /* ───── 滚动进入、数字滚动 ───── */
  var rvs = $all(".rv");
  rvs.forEach(function (el) {
    var p = el.parentElement; if (!p) return;
    var sibs = Array.prototype.filter.call(p.children, function (c) { return c.classList && c.classList.contains("rv"); });
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i * 40, 240) + "ms");
  });
  function fmtGrouped(v, d) { var s = d ? v.toFixed(d) : String(Math.round(v)); var parts = s.split("."); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return parts.join("."); }
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = "1";
    var target = parseFloat(el.dataset.count); if (isNaN(target)) return;
    var final = el.textContent, comma = final.indexOf(",") >= 0, dm = final.match(/\.(\d+)/), dec = dm ? dm[1].length : 0;
    if (html.dataset.motion === "reduce" || target === 0) { el.textContent = final; return; }
    var t0 = null, dur = 800;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = target * e;
      el.textContent = comma ? fmtGrouped(v, dec) : (dec ? v.toFixed(dec) : String(Math.round(v)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = final;
    }
    requestAnimationFrame(step);
  }
  function reveal(el) {
    el.classList.add("in");
    if (el.hasAttribute("data-count")) countUp(el);
    el.querySelectorAll("[data-count]").forEach(countUp);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) return; reveal(en.target); io.unobserve(en.target); });
    }, { rootMargin: "0px 0px -60px 0px", threshold: 0 });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(reveal);
  }
})();
