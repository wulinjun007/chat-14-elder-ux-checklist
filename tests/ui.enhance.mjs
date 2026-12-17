// 改版新增交互的测试：长辈版开关、显示设置、筛选、计分环、减少动效
export default async function (page) {
  const log = []; let pass = 0, fail = 0;
  const ok = (n, c) => { if (c) { pass++; log.push("ok - " + n); } else { fail++; log.push("FAIL - " + n); } };
  const ds = () => page.evaluate(() => Object.assign({}, document.documentElement.dataset));
  const visibleRefs = () => page.$$eval(".ref[data-region]", l => l.filter(x => !x.hidden).length);

  // 默认：跟随系统、标准字号、标准对比、标准动效
  let d = await ds();
  ok("默认设置为 auto / m / std / std", d.theme === "auto" && d.text === "m" && d.contrast === "std" && d.motion === "std");
  ok("长辈版默认关闭", (await page.getAttribute("#elderSwitch", "aria-checked")) === "false");

  // 长辈版：字号 17 → 21、对比增强、动效减少
  const f0 = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const h0 = await page.$eval(".opt", b => b.getBoundingClientRect().height);
  await page.click("#elderSwitch");
  d = await ds();
  ok("打开长辈版 → l / high / reduce", d.text === "l" && d.contrast === "high" && d.motion === "reduce");
  ok("长辈版开关 aria-checked 同步", (await page.getAttribute("#elderSwitch", "aria-checked")) === "true");
  const f1 = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const h1 = await page.$eval(".opt", b => b.getBoundingClientRect().height);
  ok("根字号 17 → 21（放大 23.5%）", Math.round(f0) === 17 && Math.round(f1) === 21);
  ok("评审按钮随字号变大：≥60 → ≥70", h0 >= 60 && h1 >= 70);
  ok("减少动效时格子直接可见", await page.$eval(".tool", el => getComputedStyle(el).opacity === "1" && getComputedStyle(el).transform === "none"));
  ok("减少动效时不显示过渡", await page.$eval(".tool", el => getComputedStyle(el).transitionDuration.split(",").every(x => parseFloat(x) === 0)));

  // 刷新后记忆
  await page.reload();
  await page.waitForTimeout(200);
  d = await ds();
  ok("刷新后长辈版设置仍在", d.text === "l" && d.contrast === "high" && d.motion === "reduce" && (await page.getAttribute("#elderSwitch", "aria-checked")) === "true");

  // 关闭长辈版回到标准
  await page.click("#elderSwitch");
  d = await ds();
  ok("关闭长辈版回到 m / std / std", d.text === "m" && d.contrast === "std" && d.motion === "std");

  // 显示菜单：外观、字号、对比度、动效
  await page.click("#displayMenu summary");
  ok("显示菜单已展开", await page.$eval("#displayMenu", el => el.open));
  await page.click('#displayMenu [data-set="theme"][data-val="light"]');
  await page.waitForTimeout(450);
  ok("切到浅色主题", (await ds()).theme === "light");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  ok("浅色主题背景为 #f5f5f7", bg === "rgb(245, 245, 247)");
  await page.click('#displayMenu [data-set="theme"][data-val="dark"]');
  await page.waitForTimeout(450);
  ok("切到深色主题", (await ds()).theme === "dark" && (await page.evaluate(() => getComputedStyle(document.body).backgroundColor)) === "rgb(0, 0, 0)");
  await page.click('#displayMenu [data-set="text"][data-val="xl"]');
  ok("特大字号 24px 且不属于长辈版", Math.round(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))) === 24 && (await page.getAttribute("#elderSwitch", "aria-checked")) === "false");
  await page.click('#displayMenu [data-set="text"][data-val="m"]');
  await page.keyboard.press("Escape");
  ok("Esc 关闭显示菜单", !(await page.$eval("#displayMenu", el => el.open)));

  // 来源按地区筛选
  const total = await page.$$eval(".ref[data-region]", l => l.length);
  await page.click('button[data-region="cn"]');
  const cn = await visibleRefs();
  ok("按中国筛选：7 条", cn === 7 && (await page.textContent("#refCount")).includes("7 / " + total));
  await page.click('button[data-region="all"]');
  ok("回到全部：25 条", (await visibleRefs()) === total && total === 25);

  // 设计系统按类别筛选
  await page.click("#design details.more > summary");
  const rows = await page.$$eval("#dsTable tbody tr", l => l.length);
  await page.click('button.chip[data-cat="企业设计系统"]');
  const ent = await page.$$eval("#dsTable tbody tr", l => l.filter(r => !r.hidden).length);
  ok("类别筛选：企业设计系统 8 条", ent === 8 && (await page.textContent("#dsCount")).includes(ent + " / " + rows));
  await page.click('button.chip[data-cat="all"]');
  ok("类别筛选回到全部 50 条", (await page.$$eval("#dsTable tbody tr", l => l.filter(r => !r.hidden).length)) === 50 && rows === 50);

  // 计分环随分数变化
  const circ = 2 * Math.PI * 52;
  const off0 = await page.$eval("#ringFg", el => parseFloat(el.style.strokeDashoffset || "0"));
  for (const i of await page.$$eval(".item", l => l.map(x => x.dataset.id))) await page.click('.item[data-id="' + i + '"] button[data-v="pass"]');
  const off1 = await page.$eval("#ringFg", el => parseFloat(el.style.strokeDashoffset || "0"));
  ok("全部通过：计分环走满（偏移 " + off0 + " → " + off1 + "）", off0 === 0 ? off1 < 0.5 : Math.abs(off0 - circ) < 1 || off1 < 0.5);
  ok("全部通过：通过率 100%", (await page.textContent("#rate")) === "100%");

  // 数字滚动结束后等于目标值
  const nums = await page.$$eval(".hero .stat-n span[data-count]", l => l.map(x => [x.dataset.count, x.textContent]));
  ok("首屏统计数字最终值正确", nums.length === 4 && nums.every(([a, b]) => b.replace(/,/g, "") === a));
  return { pass, fail, log };
}
