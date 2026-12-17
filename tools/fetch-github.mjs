// 刷新 data/a11y-repos.json：11 个已核验仓库 + 11 个补充工具的 GitHub API 快照。
// 用法：gh auth login 之后，在仓库根目录执行 node tools/fetch-github.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
// 偶发网络中断时重试
const ghJson = path => { let err; for (let i = 0; i < 4; i++) { try { return JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8" })); } catch (e) { err = e; sleep(1500); } } throw err; };
const meta = r => {
  const d = ghJson(`repos/${r}`);
  return { stars: d.stargazers_count, spdx: d.license && d.license.spdx_id, pushed: d.pushed_at, archived: d.archived, branch: d.default_branch };
};
const head = (r, branch) => {
  const d = ghJson(`repos/${r}/commits?sha=${branch}&per_page=1`);
  const sh = new Date(new Date(d[0].commit.committer.date).getTime() + 8 * 3600e3).toISOString().replace("T", " ").slice(0, 16);
  return { commit: d[0].sha.slice(0, 7), commit_time: sh + "（上海时间）" };
};

// 11 个已核验仓库。许可证写的是上一轮读 LICENSE 原文后的结论（API 识别为 NOASSERTION 的以原文为准）；四项评分属于推断。
const RANKED = [
  ["dequelabs/axe-core", "MPL-2.0", [34, 24, 14, 9], "实测通过", "无障碍规则引擎，能把检查表里的对比度、标签、热区部分自动化"],
  ["GoogleChrome/lighthouse", "Apache-2.0", [30, 22, 14, 9], "实测通过", "页面审计，含无障碍得分，可做评审前的自动预检"],
  ["IBMa/equal-access", "Apache-2.0", [30, 21, 13, 9], "实测通过", "IBM 无障碍检查器，规则按 WCAG 与 IBM 要求分级"],
  ["microsoft/accessibility-insights-web", "MIT", [30, 20, 13, 9], "源码或文档可见", "浏览器扩展：自动检查加人工检查引导，和本表的人工评审最像"],
  ["pa11y/pa11y", "LGPL-3.0", [30, 20, 14, 7], "源码或文档可见", "命令行检查，可定时跑，适合上线后回归"],
  ["nocodb/nocodb", "Sustainable Use License（非 OSI 开源）", [28, 22, 14, 6], "源码或文档可见", "表格数据库，可托管问题库和评审记录"],
  ["teableio/teable", "AGPL 核心 + 部分包 MIT", [28, 22, 14, 5], "源码或文档可见", "类似多维表格的开源数据库，适合团队共享评审结果"],
  ["w3c/wcag", "W3C 文档许可（LICENSE.md 原文）", [28, 16, 10, 10], "源码或文档可见", "WCAG 标准原文与理解文档，检查项的上游依据"],
  ["directus/directus", "MSCL-1.0 + GPL（LICENSE 原文）", [26, 20, 13, 5], "源码或文档可见", "数据后台，可把问题库做成带权限的数据接口"],
  ["alphagov/govuk-frontend", "MIT", [26, 18, 8, 10], "源码或文档可见", "政府设计系统，取消、确认、错误页写法可直接参考"],
  ["a11yproject/a11yproject.com", "Apache-2.0", [24, 16, 9, 10], "源码或文档可见", "无障碍检查清单与文章，适合写评审说明"],
];
const EXTRA = [
  ["uswds/uswds", "美国政府设计系统（USWDS），带完整的无障碍指南"],
  ["w3c/aria-practices", "WAI-ARIA 作者实践指南（APG）：常用组件的键盘操作与语义写法"],
  ["jsx-eslint/eslint-plugin-jsx-a11y", "在 ESLint 里检查 React 代码里的无障碍问题"],
  ["nvaccess/nvda", "Windows 开源读屏软件，可用来实测读屏（原站待办项）"],
  ["w3c/aria", "ARIA 规范本体"],
  ["microsoft/accessibility-insights-windows", "Accessibility Insights 的 Windows 桌面版"],
  ["google/Accessibility-Test-Framework-for-Android", "Android 自动化测试里的无障碍检查"],
  ["w3c/coga", "认知与学习障碍无障碍任务组的成果仓库（API 描述原文）"],
  ["w3c/adapt", "WAI-Adapt 规范草案仓库（原 Personalization Semantics）"],
  ["googlefonts/atkinson-hyperlegible-next", "为低视力读者设计的开源字体 Atkinson Hyperlegible 第二版（API 描述原文）"],
  ["alphagov/guide-to-wcag", "英国政府数字服务局的 WCAG 入门指南（原 wcag-primer）"],
];

const now = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 16).replace("T", " ");
const out = {
  snapshot: now + "（上海时间）GitHub API 读数",
  score_note: "适配、协同、追踪恢复、维护许可四项按「做适老化体验评审」这个用途打分，属于推断。许可证为 NOASSERTION 的以 LICENSE 原文为准。",
  repos: [], extra: [],
};
RANKED.forEach(([repo, license, s, status, use], i) => {
  const d = meta(repo); sleep(300);
  const c = head(repo, d.branch); sleep(300);
  out.repos.push({ rank: i + 1, repo, stars: d.stars, license, spdx: d.spdx, ...c, fit: s[0], coop: s[1], track: s[2], maint: s[3], total: s[0] + s[1] + s[2] + s[3], status, use });
});
EXTRA.forEach(([repo, use]) => {
  const d = meta(repo); sleep(300);
  out.extra.push({ repo, stars: d.stars, spdx: d.spdx, pushed: d.pushed.slice(0, 10), archived: d.archived, use });
});
fs.writeFileSync(new URL("../data/a11y-repos.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
console.log("wrote data/a11y-repos.json ·", out.repos.length, "ranked +", out.extra.length, "extra ·", out.snapshot);
