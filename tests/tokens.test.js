// node tests/tokens.test.js
// 从 styles.css 读出设计令牌，按 WCAG 相对亮度公式逐对计算对比度：
// 正文类 ≥ 4.5:1，边框与焦点环（非文本）≥ 3:1。深色、浅色、系统浅色、两种增强对比共 6 套都要过。
const fs = require("fs");
const path = require("path");
const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function decls(block) {
  const o = {};
  for (const m of block.matchAll(/--([\w-]+)\s*:\s*([^;{}]+);/g)) o[m[1]] = m[2].trim();
  return o;
}
function blockAfter(marker, from = 0) {
  const i = css.indexOf(marker, from); if (i < 0) throw new Error("找不到样式块：" + marker);
  const s = css.indexOf("{", i), e = css.indexOf("}", s);
  return decls(css.slice(s + 1, e));
}
const root = blockAfter(":root{");
const light = blockAfter('html[data-theme="light"]{');
const autoLight = blockAfter('html[data-theme="auto"]{', css.indexOf("@media (prefers-color-scheme:light)"));
const highDark = blockAfter('html[data-contrast="high"]{');
const highLight = blockAfter('html[data-theme="light"][data-contrast="high"]{');
const highAuto = blockAfter('html[data-theme="auto"][data-contrast="high"]{', css.indexOf("@media (prefers-color-scheme:light)"));

const THEMES = {
  "深色": { ...root },
  "浅色": { ...root, ...light },
  "跟随系统·浅": { ...root, ...autoLight },
  "深色·增强对比": { ...root, ...highDark },
  "浅色·增强对比": { ...root, ...light, ...highLight },
  "跟随系统·浅·增强对比": { ...root, ...autoLight, ...highAuto },
};

function lum(hex) {
  const h = hex.replace("#", ""); const full = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = (t, k) => { const v = t[k]; if (!v || !/^#[0-9a-f]{3,6}$/i.test(v)) throw new Error("令牌 --" + k + " 不是十六进制颜色：" + v); return v; };

const TEXT_BG = ["bg", "bg2", "tile", "tile2", "panel", "input-bg"];
const textPairs = [];
for (const fg of ["text", "sub", "sub2"]) for (const bg of TEXT_BG) textPairs.push([fg, bg]);
for (const fg of ["accent"]) for (const bg of ["bg", "bg2", "tile", "tile2", "panel"]) textPairs.push([fg, bg]);
textPairs.push(["ok-text", "ok-bg"], ["ok-text", "tile"], ["ok-text", "tile2"], ["bad-text", "bad-bg"], ["bad-text", "tile"], ["bad-text", "tile2"], ["warn-text", "warn-bg"], ["warn-text", "tile"], ["warn-text", "tile2"]);
const FILL_PAIRS = [["#ffffff", "fill"], ["#ffffff", "fill-hover"]];
const UI_PAIRS = [["line-strong", "bg"], ["line-strong", "bg2"], ["line-strong", "tile"], ["line-strong", "tile2"], ["line-strong", "panel"], ["line-strong", "input-bg"], ["focus", "bg"], ["focus", "bg2"], ["focus", "tile"], ["focus", "panel"]];

let pass = 0, fail = 0;
function check(themeName, t, pairs, min, group) {
  const bad = [];
  for (const [fg, bg] of pairs) {
    const a = fg.startsWith("#") ? fg : hex(t, fg), b = hex(t, bg);
    const r = ratio(a, b);
    if (r < min) bad.push(`--${fg} on --${bg} = ${r.toFixed(2)}`);
  }
  const total = pairs.length;
  if (bad.length) { fail += bad.length; console.log(`FAIL - ${themeName} ${group}：${bad.join("；")}`); }
  else { pass++; console.log(`ok - ${themeName} ${group}（${total} 对，最低 ${Math.min(...pairs.map(([fg, bg]) => ratio(fg.startsWith("#") ? fg : hex(t, fg), hex(t, bg)))).toFixed(2)}:1 ≥ ${min}:1）`); }
}
for (const [name, t] of Object.entries(THEMES)) {
  check(name, t, textPairs, 4.5, "文字");
  check(name, t, FILL_PAIRS, 4.5, "按钮文字");
  check(name, t, UI_PAIRS, 3, "边框与焦点环");
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
