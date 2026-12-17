(function () {
  var C = window.CheckCore, $ = function (s) { return document.querySelector(s); };
  var KEY = "chat14-reviews";
  var saved = []; try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { saved = []; }
  var rv = { id: null, name: "", scene: C.SCENES[0], ans: {} };
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  $("#scene").innerHTML = C.SCENES.map(function (s) { return "<option>" + s + "</option>"; }).join("");
  function items() {
    $("#items").innerHTML = C.STAGES.map(function (st) {
      return '<fieldset class="stage"><legend>' + st + "</legend>" + C.ITEMS.filter(function (i) { return i.stage === st; }).map(function (it) {
        var a = rv.ans[it.id] || {};
        return '<div class="item' + (it.red ? " red" : "") + '" data-id="' + it.id + '"><div class="it-h"><b>' + esc(it.name) + "</b>" + (it.red ? '<span class="tag">红线</span>' : "") + '</div><p class="std">合格：' + esc(it.std) + '</p><p class="mis">常见失分：' + esc(it.miss) + '</p><div class="opts" role="group" aria-label="' + esc(it.name) + ' 的评审结果">' +
          [["pass", "通过"], ["fail", "不通过"], ["na", "不适用"]].map(function (o) { return '<button type="button" aria-pressed="' + (a.v === o[0]) + '" data-v="' + o[0] + '" class="opt ' + o[0] + '">' + o[1] + "</button>"; }).join("") +
          '</div><label class="nl">备注<input class="note" placeholder="看到了什么，写在这里" value="' + esc(a.note || "") + '"></label><details class="ref"><summary>依据</summary>' + esc(it.ref) + "</details></div>";
      }).join("") + "</fieldset>";
    }).join("");
  }
  function summary() {
    var s = C.summarize(rv.ans);
    $("#verdict").textContent = s.verdict; $("#verdict").className = "verdict v-" + (s.verdict === "基本合格" ? "ok" : s.verdict === "未填完" ? "wait" : "bad");
    $("#rate").textContent = s.rate == null ? "—" : s.rate + "%";
    $("#counts").textContent = "通过 " + s.pass + " · 不通过 " + s.fail + " · 不适用 " + s.na + " · 未填 " + s.un;
    $("#bars").innerHTML = C.STAGES.map(function (st) { var b = s.by[st], cells = ""; for (var i = 0; i < b.total; i++) { var k = i < b.pass ? "p" : i < b.pass + b.fail ? "f" : i < b.pass + b.fail + b.na ? "n" : "u"; cells += '<i class="x ' + k + '"></i>'; } return '<div class="bar"><span>' + st + '</span><span class="cells">' + cells + "</span><em>" + (b.rate == null ? "—" : b.rate + "%") + "</em></div>"; }).join("");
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
    localStorage.setItem(KEY, JSON.stringify(saved)); $("#saveMsg").textContent = "已保存在本机浏览器。"; list();
  });
  $("#newRv").addEventListener("click", function () { rv = { id: null, name: "", scene: C.SCENES[0], ans: {} }; $("#pname").value = ""; $("#scene").value = rv.scene; $("#saveMsg").textContent = ""; items(); summary(); });
  $("#saved").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.load != null) { rv = JSON.parse(JSON.stringify(saved[+b.dataset.load])); $("#pname").value = rv.name; $("#scene").value = rv.scene; items(); summary(); }
    if (b.dataset.del != null) { saved.splice(+b.dataset.del, 1); localStorage.setItem(KEY, JSON.stringify(saved)); list(); }
  });
  // 问题库
  $("#pStage").innerHTML = '<option value="">全部环节</option>' + C.STAGES.map(function (s) { return "<option>" + s + "</option>"; }).join("");
  function probs() { var st = $("#pStage").value, onlyV = $("#pVer").checked; var L = C.PROBLEMS.filter(function (p) { return (!st || p.stage === st) && (!onlyV || p.ev.indexOf("已核对") === 0); }); $("#plist").innerHTML = L.map(function (p) { return '<li><span class="ps">' + p.stage + "</span>" + esc(p.text) + '<small class="' + (p.ev.indexOf("已核对") === 0 ? "ok" : "") + '">' + esc(p.ev) + "</small></li>"; }).join("") || '<li class="none">没有符合条件的问题。</li>'; $("#pcount").textContent = L.length + " 条"; }
  $("#pStage").addEventListener("change", probs); $("#pVer").addEventListener("change", probs);
  items(); summary(); list(); probs();
})();
