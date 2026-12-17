// 从 src/index.template.html 和 data/*.json 生成 index.html。零依赖：node tools/build.mjs
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = new URL("../", import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), "utf8");
const json = p => JSON.parse(read(p));
const C = require("../lib/check-core.js");
const A11Y = json("data/a11y-repos.json");
const DS = json("data/design-systems.json");
const WORLD = json("data/global-refs.json");
let VERIFY = null; try { VERIFY = json("data/verify.json"); } catch { }

const esc = s => String(s ?? "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const n = v => Number(v).toLocaleString("en-US");
const gh = r => "https://github.com/" + r;
const short = r => r.split("/")[1];
const STATUS = { "已核对原文": "ok", "找到标题": "mid", "未核验": "low" };
const pill = (s, cls) => `<span class="pill ${cls}">${esc(s)}</span>`;
const star = '<svg class="ic ic-star" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.3l2 4.1 4.5.7-3.3 3.2.8 4.5L8 11.7l-4 2.1.8-4.5L1.5 6.1 6 5.4z"/></svg>';

/* ───────── 评审工具：四个界面案例线框（iPhone 样式，本站绘制） ───────── */
const F = "inherit";
const wf = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 560" width="280" height="560" role="img" aria-label="${esc(label)}">${body}</svg>`;
const frame = inner => `<rect x="2" y="2" width="276" height="556" rx="48" fill="#0b0b0c"/><rect x="10" y="10" width="260" height="540" rx="40" fill="#f2f2f7"/>` +
  `<text x="28" y="44" font-size="14" font-weight="600" fill="#1c1c1e">9:41</text><rect x="115" y="28" width="50" height="14" rx="7" fill="#0b0b0c"/>` + inner;
const T = (x, y, s, size, fill, w = 400, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const btn = (x, y, w, h, label, kind) => {
  const fill = kind === "fill" ? "#007aff" : kind === "fill-red" ? "#ff3b30" : "#fff";
  const stroke = kind === "fill" || kind === "fill-red" ? "none" : "#007aff";
  const fg = kind === "fill" || kind === "fill-red" ? "#fff" : "#007aff";
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>` + T(x + w / 2, y + h / 2 + 6.5, label, 18, fg, 700, "middle");
};
const tile = (x, y, label, icon) => `<rect x="${x}" y="${y}" width="112" height="104" rx="16" fill="#fff" stroke="#c7c7cc" stroke-width="2"/>` +
  icon(x + 56, y + 36) + T(x + 56, y + 84, label, 16, "#1c1c1e", 600, "middle");
const ICONS = {
  ticket: (cx, cy) => `<rect x="${cx - 20}" y="${cy - 13}" width="40" height="26" rx="5" fill="#007aff"/><circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/>`,
  gov: (cx, cy) => `<path d="M${cx - 20} ${cy + 13}h40v-22h-40z" fill="#007aff"/><path d="M${cx - 24} ${cy - 12}l24 -13 24 13z" fill="#007aff"/>`,
  bulb: (cx, cy) => `<circle cx="${cx}" cy="${cy - 4}" r="12" fill="#ffd60a"/><rect x="${cx - 6}" y="${cy + 8}" width="12" height="6" rx="2" fill="#8e8e93"/>`,
  bus: (cx, cy) => `<rect x="${cx - 18}" y="${cy - 16}" width="36" height="26" rx="6" fill="#007aff"/><rect x="${cx - 13}" y="${cy - 11}" width="10" height="9" rx="2" fill="#fff"/><rect x="${cx + 3}" y="${cy - 11}" width="10" height="9" rx="2" fill="#fff"/><circle cx="${cx - 10}" cy="${cy + 13}" r="4" fill="#1c1c1e"/><circle cx="${cx + 10}" cy="${cy + 13}" r="4" fill="#1c1c1e"/>`,
};
const row = (y, label) => btn(28, y, 224, 50, label, "line");

const wireframes = [
  ["预约页线框：四个大图标、日期时段、确认预约和电话预约", frame(
    T(28, 82, "长辈版 · 预约", 24, "#1c1c1e", 700) + tile(28, 98, "景区门票", ICONS.ticket) + tile(152, 98, "政务办事", ICONS.gov) +
    tile(28, 214, "生活缴费", ICONS.bulb) + tile(152, 214, "出行", ICONS.bus) + T(28, 350, "12 月 20 日 周日", 18, "#1c1c1e", 700) +
    btn(28, 362, 108, 46, "上午", "line") + btn(144, 362, 108, 46, "下午", "fill") +
    T(28, 438, "全程语音引导 · 成功后通知家属", 13, "#6e6e73") + btn(28, 452, 224, 52, "确认预约", "fill") +
    T(140, 534, "电话预约 ›", 17, "#007aff", 600, "middle")), "预约页（长辈模式）"],
  ["支付与确认页线框：金额超大、三种支付方式并列、通知家属确认", frame(
    T(28, 82, "支付与确认", 24, "#1c1c1e", 700) + T(28, 116, "应付金额", 15, "#6e6e73") + T(28, 158, "¥ 128", 38, "#1c1c1e", 700) +
    row(184, "现金") + row(244, "银行卡") + row(304, "亲属代付") + btn(28, 376, 224, 52, "通知家属确认", "fill") +
    T(28, 458, "成功页语音播报：预约已成功", 13, "#6e6e73") + T(28, 486, "本页不设自动续费", 13, "#6e6e73")), "支付与确认页"],
  ["取消预约页线框：可随时取消说明、确认取消和保留预约、联系家属与客服", frame(
    T(28, 82, "取消预约", 24, "#1c1c1e", 700) +
    `<rect x="28" y="98" width="224" height="72" rx="14" fill="#fff8d6" stroke="#ffd60a" stroke-width="2.5"/>` + T(42, 128, "可随时取消", 19, "#1c1c1e", 700) + T(42, 156, "仅扣除必要费用", 16, "#3a3a3c") +
    btn(28, 190, 224, 54, "确认取消", "fill-red") + btn(28, 256, 224, 54, "保留预约", "line") +
    T(28, 356, "联系家属协助 ›", 18, "#248a3d", 600) + T(28, 394, "客服热线 ›", 18, "#248a3d", 600) +
    T(28, 444, "取消后即时回执，并通知家属", 13, "#6e6e73")), "取消页"],
  ["服务内容理解页线框：关键条款前置、图标加短句、语音朗读和分享给家属", frame(
    T(28, 82, "服务内容", 24, "#1c1c1e", 700) +
    `<rect x="28" y="98" width="224" height="78" rx="14" fill="#ffe5ea" stroke="#ff3b5f" stroke-width="2.5"/>` + T(42, 128, "费用：写清总价", 17, "#1c1c1e", 700) + T(42, 158, "取消：随时可取消", 17, "#1c1c1e", 700) +
    [["#34c759", "服务范围短句一", 204], ["#ffd60a", "服务范围短句二", 250], ["#ff3b30", "不包含的内容", 296]].map(([c, t, y]) => `<rect x="28" y="${y}" width="30" height="30" rx="8" fill="${c}"/>` + T(68, y + 21, t, 16, "#1c1c1e")).join("") +
    btn(28, 350, 224, 52, "语音朗读全文", "fill") + btn(28, 414, 224, 52, "分享给家属确认", "line") +
    T(28, 494, "合同全文可朗读，也可分享", 13, "#6e6e73")), "服务内容理解页"],
].map(([label, body, cap]) => `<figure class="wf">${wf(label, body)}<figcaption>${esc(cap)}<small>本站绘制，不是 AI 生成，也不是对话原图</small></figcaption></figure>`).join("");

/* ───────── 03 GitHub 仓库 ───────── */
const repo_rank = A11Y.repos.map(r => `<li class="rk rv">
  <span class="rk-no" aria-hidden="true">${String(r.rank).padStart(2, "0")}</span>
  <div class="rk-main"><a class="rk-name" href="${gh(r.repo)}" target="_blank" rel="noopener">${esc(r.repo)}</a>
  <div class="rk-bar" aria-hidden="true"><i style="--w:${r.total}%"></i></div>
  <span class="sr">${r.total} 分，满分 100</span></div>
  <span class="rk-score"><b data-count="${r.total}">${r.total}</b></span>
  <span class="rk-meta">${pill(r.status, r.status === "实测通过" ? "ok" : "mid")}<span class="rk-stars">${star}${n(r.stars)}</span></span>
</li>`).join("");

const repo_table = `<div class="tw"><table class="tbl repo"><caption class="sr">11 个仓库的评分明细</caption><thead><tr>
<th scope="col">排名</th><th scope="col">仓库</th><th scope="col">适配<br><small>40</small></th><th scope="col">协同<br><small>30</small></th><th scope="col">追踪恢复<br><small>20</small></th><th scope="col">维护许可<br><small>10</small></th><th scope="col">总分</th><th scope="col">Star</th><th scope="col">许可证</th><th scope="col">最新提交</th><th scope="col">标注</th><th scope="col">用途</th></tr></thead><tbody>` +
  A11Y.repos.map(r => `<tr><td class="num">${r.rank}</td><td><a href="${gh(r.repo)}" target="_blank" rel="noopener">${esc(r.repo)}</a></td><td class="num">${r.fit}</td><td class="num">${r.coop}</td><td class="num">${r.track}</td><td class="num">${r.maint}</td><td class="num"><b>${r.total}</b></td><td class="num">${n(r.stars)}</td><td>${esc(r.license)}</td><td class="num">${r.commit} · ${r.commit_time}</td><td>${esc(r.status)}</td><td>${esc(r.use)}</td></tr>`).join("") + "</tbody></table></div>";

/* ───────── 04 设计系统 Top 50 ───────── */
const dsMax = DS.top[0].stars;
const ds_top = DS.top.slice(0, 20).map((r, i) => `<li class="rk rv">
  <span class="rk-no" aria-hidden="true">${String(r.rank).padStart(2, "0")}</span>
  <div class="rk-main"><a class="rk-name" href="${gh(r.repo)}" target="_blank" rel="noopener">${esc(r.repo)}</a>
  <div class="rk-bar" aria-hidden="true"><i style="--w:${(r.stars / dsMax * 100).toFixed(1)}%"></i></div>
  <span class="sr">${n(r.stars)} 星，${esc(r.category)}</span></div>
  <span class="rk-score"><b data-count="${r.stars}">${n(r.stars)}</b></span>
  <span class="rk-meta">${r.maintenance === "维护中" ? "" : pill(r.maintenance, r.maintenance === "放缓" ? "mid" : "low")}<span class="rk-cat">${esc(r.category)}</span></span>
</li>`).join("");
const MAINT = { "维护中": "ok", "放缓": "mid", "已停更": "low", "已归档": "low" };
const ds_table = `<div class="tw"><table class="tbl" id="dsTable"><caption class="sr">GitHub 设计系统与组件库前 50 名</caption><thead><tr>
<th scope="col">#</th><th scope="col">仓库</th><th scope="col">Star</th><th scope="col">类别</th><th scope="col">维护状态</th><th scope="col">许可证</th><th scope="col">最近推送</th><th scope="col">可取之处</th></tr></thead><tbody>` +
  DS.top.map(r => `<tr data-cat="${esc(r.category)}"><td class="num">${r.rank}</td><td><a href="${gh(r.repo)}" target="_blank" rel="noopener">${esc(r.repo)}</a></td><td class="num"><b>${n(r.stars)}</b></td><td>${esc(r.category)}</td><td>${pill(r.maintenance, MAINT[r.maintenance])}</td><td>${esc(r.license === "none" ? "未声明" : r.license === "NOASSERTION" ? "需读 LICENSE" : r.license)}</td><td class="num">${r.pushed.slice(0, 10)}</td><td>${esc(r.note)}</td></tr>`).join("") + "</tbody></table></div>";
const ds_excluded = DS.excluded.slice(0, 8).map(r => `${esc(r.repo.replace("/", " / "))} ${n(r.stars)}`).join("；");

/* ───────── 05 全球参考 ───────── */
const world_stats = WORLD.stats.map(s => `<div class="tile stat rv"><p class="stat-n"><span data-count="${s.n}">${s.n}</span><small>${esc(s.unit)}</small></p><p class="stat-cap">${esc(s.cap)}</p><p class="stat-sub">${esc(s.sub)}<br><span>${esc(s.src)}</span></p></div>`).join("");
const SCALE = 2.4;
const world_targets = WORLD.targets.map(t => `<figure class="tg"><div class="tg-box" style="width:${(t.size * SCALE).toFixed(1)}px;height:${(t.size * SCALE).toFixed(1)}px"><span>${t.size}</span></div><figcaption><b>${esc(t.unit)}</b>${esc(t.label)}<small>${esc(t.src)}</small></figcaption></figure>`).join("");
const world_compare = `<div class="tw"><table class="tbl cmp"><caption class="sr">工信部、WCAG、Apple、Material 对同一件事的规定</caption><thead><tr><th scope="col">事项</th><th scope="col">工信部<br><small>APP 规范 2021</small></th><th scope="col">WCAG 2.2</th><th scope="col">Apple<br><small>HIG 无障碍</small></th><th scope="col">Material<br><small>无障碍指南</small></th></tr></thead><tbody>` +
  WORLD.compare.map(c => `<tr><th scope="row">${esc(c.topic)}${c.stages.length ? `<small>${c.stages.map(esc).join(" · ")}</small>` : ""}</th><td data-label="工信部 · APP 规范 2021">${esc(c.miit)}</td><td data-label="WCAG 2.2">${esc(c.wcag)}</td><td data-label="Apple · HIG 无障碍">${esc(c.apple)}</td><td data-label="Material · 无障碍指南">${esc(c.material)}</td></tr>`).join("") + "</tbody></table></div>";
const REGION_ORDER = ["中国", "国际", "欧盟", "美国", "英国", "日本", "韩国", "企业指南", "研究"];
const REGION = { "中国": "cn", "国际": "int", "欧盟": "eu", "美国": "us", "英国": "uk", "日本": "jp", "韩国": "kr", "企业指南": "co", "研究": "re" };
const regionTabs = `<button type="button" class="chip on" data-region="all" aria-pressed="true">全部<span>${WORLD.refs.length}</span></button>` + REGION_ORDER.map((r, i) => `<button type="button" class="chip" data-region="${REGION[r]}" aria-pressed="false">${r}<span>${WORLD.refs.filter(x => x.region === r).length}</span></button>`).join("");
const world_refs = WORLD.refs.map((r, i) => `<article class="tile ref rv" data-region="${REGION[r.region]}" aria-labelledby="ref-name-${i}">
  <p class="ref-top"><span class="tag-st">${esc(r.region)}</span>${pill(r.status, STATUS[r.status])}</p>
  <h3 class="ref-name" id="ref-name-${i}">${esc(r.name)}</h3>
  <p class="ref-orig">${esc(r.orig)}</p>
  <p class="ref-org">${esc(r.org)}<br>${esc(r.year)}</p>
  <ul class="ref-facts">${r.facts.map(esc).map(t => `<li>${t}</li>`).join("")}</ul>
  <a class="ref-link" href="${r.url}" target="_blank" rel="noopener">打开来源</a>
</article>`).join("");
const world_extra = A11Y.extra.slice().sort((a, b) => b.stars - a.stars).map(r => `<li class="xr"><a href="${gh(r.repo)}" target="_blank" rel="noopener">${esc(r.repo)}</a><span class="rk-stars">${star}${n(r.stars)}</span>${r.archived ? pill("已归档", "low") : ""}<p>${esc(r.use)}<small>最近推送 ${r.pushed}；许可证 ${esc(r.spdx === "NOASSERTION" ? "需读 LICENSE" : r.spdx)}</small></p></li>`).join("");
const world_notes = WORLD.notes.map(t => `<li>${esc(t)}</li>`).join("");

/* ───────── 12 验证 ───────── */
const verify_rows = VERIFY ? VERIFY.rows.map(r => `<tr><th scope="row">${esc(r.k)}</th><td data-label="结果">${r.ok ? pill("通过", "ok") : pill("未通过", "low")}<span>${esc(r.v)}</span></td></tr>`).join("") :
  `<tr><th scope="row">待填</th><td data-label="结果">${pill("未核验", "low")}<span>验证结果会在检测脚本跑完后写入。</span></td></tr>`;

/* ───────── 首页六环节旅程条（数据来自 lib/check-core.js） ───────── */
const stagePill = C.STAGES.map((s, i) => { const it = C.ITEMS.filter(x => x.stage === s); const red = it.filter(x => x.red).length;
  return `<li class="jr-st st" style="--st:${i + 1}"><span class="jr-no" aria-hidden="true">${i + 1}</span><b>${esc(s)}</b><span class="jr-n">${it.length} 项</span>${red ? `<span class="jr-red">${red} 条红线</span>` : ""}</li>`; }).join("");

/* ───────── 组装 ───────── */
let html = read("src/index.template.html");
const map = { wireframes, repo_rank, repo_table, ds_top, ds_table, ds_excluded, world_stats, world_targets, world_compare, regionTabs, world_refs, world_extra, world_notes, verify_rows, stagePill,
  dsSnapshot: DS.snapshot, a11ySnapshot: A11Y.snapshot, worldSnapshot: WORLD.snapshot, dsRule: DS.rule, dsTotal: DS.total_candidates, year: "2026" };
for (const [k, v] of Object.entries(map)) html = html.split(`{{${k}}}`).join(v);
if (/\{\{[a-zA-Z]+\}\}/.test(html)) throw new Error("未替换的占位符：" + html.match(/\{\{[a-zA-Z]+\}\}/g).join(", "));
fs.writeFileSync(new URL("index.html", root), html);
console.log("index.html", (html.length / 1024).toFixed(1) + " KB ·", "wireframes 4 ·", "repos", A11Y.repos.length, "· design systems", DS.top.length, "· refs", WORLD.refs.length);
