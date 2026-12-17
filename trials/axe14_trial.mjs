// axe-core 试跑脚本：导出一个接收 Playwright page 的函数。
// axe.min.js 查找顺序：AXE_PATH 环境变量 → 当前目录 node_modules/axe-core → ../a11y/node_modules/axe-core
import fs from "fs";
import path from "path";
const candidates = [process.env.AXE_PATH, "node_modules/axe-core/axe.min.js", "../a11y/node_modules/axe-core/axe.min.js"].filter(Boolean);
const found = candidates.find(p => fs.existsSync(p));
if (!found) throw new Error("找不到 axe.min.js，请先 npm i axe-core 或设置 AXE_PATH");
const src = fs.readFileSync(found, "utf8");
const run = (page) => page.evaluate(async () => {
  const res = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] } });
  return { version: axe.version, violations: res.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, sample: v.nodes.slice(0, 3).map(x => x.target.join(" ")) })), passes: res.passes.length, incomplete: res.incomplete.length };
});
export default async function (page) {
  await page.addScriptTag({ content: src });
  const initial = await run(page);
  for (const [id, v] of [["A1", "pass"], ["A4", "fail"], ["C1", "na"], ["D1", "fail"]]) await page.click('.item[data-id="' + id + '"] button[data-v="' + v + '"]');
  const filled = await run(page);
  return { initial, filled };
}
