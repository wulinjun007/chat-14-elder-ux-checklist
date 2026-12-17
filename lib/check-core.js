// 适老服务体验检查表：数据与计分（无依赖，浏览器与 Node 通用）
(function (root) {
  var STAGES = ["预约", "确认", "支付", "取消", "联系家属", "理解内容"];
  var V_MIIT = "已对照工信部《移动互联网应用（APP）适老化通用设计规范》原文（2026-12-17）";
  var V_CHAT = "来源：用户 Grok 对话，未独立核验";
  // 17 项来自对话里的检查表；ref 写明是否核对过原文；red=红线项（建议值）
  var ITEMS = [
    { id: "A1", stage: "预约", name: "长辈模式入口", std: "首页显著位置，重启后记忆", miss: "藏在三级菜单", ref: V_MIIT + "：首页需有显著入口，「设置」中提供「长辈版」入口；「重启后记忆」规范原文未见", fix: "首页右上角固定「长辈版」入口，切换后记住选择" },
    { id: "A2", stage: "预约", name: "操作步骤", std: "≤5 步，常用功能直达", miss: "多层跳转、验证码过多", ref: V_CHAT + "（规范原文中未找到「≤5 步」）", fix: "首页只放 3–4 个大图标，选服务后直接进日历" },
    { id: "A3", stage: "预约", name: "字体 / 对比度 / 点击区", std: "主要文字≥18dp/pt；对比度≥4.5:1（大于 18 时≥3:1）；适老版主要组件≥60×60dp/pt", miss: "放大后文字截断", ref: V_MIIT + "。对话原写「点击区≥44dp」，规范对适老版主要组件要求 60×60，其他页面 44×44", fix: "用适老版尺寸做组件，放大到 200% 检查截断" },
    { id: "A4", stage: "预约", name: "线下 / 电话兜底", std: "保留人工窗口或一键电话预约", miss: "完全线上化、窗口号源极少", ref: V_CHAT, fix: "底部固定「电话预约」次按钮", red: 1 },
    { id: "B1", stage: "确认", name: "成功提示", std: "大字 + 语音播报，明确成功状态", miss: "仅小字或弹窗一闪", ref: V_CHAT, fix: "成功页大字 +「预约已成功」语音" },
    { id: "B2", stage: "确认", name: "信息回执", std: "时间、地点、费用大字展示", miss: "需多步查询", ref: V_CHAT, fix: "回执页一屏显示时间、地点、费用，可分享给家属" },
    { id: "C1", stage: "支付", name: "支付方式", std: "现金 / 银行卡 / 亲属代付并列，不强制扫码", miss: "仅电子支付", ref: V_CHAT + "；金融监管总局《关于进一步提升金融服务适老化水平的指导意见》已找到原文标题，条款未逐条比对", fix: "支付页三个并列大按钮：现金、银行卡、亲属代付" },
    { id: "C2", stage: "支付", name: "安全提示", std: "关键步骤大字 + 语音风险提示", miss: "无提示或专业术语", ref: V_CHAT, fix: "金额超大显示，确认前语音读出金额" },
    { id: "C3", stage: "支付", name: "误操作防护", std: "防误触，可关闭自动扣款", miss: "长辈模式仍有营销弹窗", ref: V_CHAT, fix: "自动续费默认关闭，开启需二次确认" },
    { id: "D1", stage: "取消", name: "自助取消", std: "用户可一键取消，无需对方操作", miss: "仅服务商可取消", ref: V_CHAT + "；上海适老化改造「申请更改不方便」相关报道已找到标题，细节未核验", fix: "「确认取消」主按钮 +「保留预约」次按钮", red: 1 },
    { id: "D2", stage: "取消", name: "退费规则", std: "大字写明，扣除必要费用后及时退还", miss: "「概不退款」或流程复杂", ref: V_CHAT, fix: "取消页先写「可随时取消，仅扣必要费用」" },
    { id: "D3", stage: "取消", name: "协助通道", std: "一键联系客服或家属", miss: "投诉渠道隐蔽", ref: V_CHAT, fix: "取消页放「联系家属协助」和客服热线" },
    { id: "E1", stage: "联系家属", name: "授权代办", std: "可绑定家属，权限可单方解除", miss: "授权流程复杂或权限不清", ref: V_CHAT, fix: "授权页列出家属能做和不能做的事，老人可随时解除", red: 1 },
    { id: "E2", stage: "联系家属", name: "通知功能", std: "一键通知家属确认或共享进度", miss: "无此功能", ref: V_CHAT, fix: "独立「通知家属确认」按钮" },
    { id: "F1", stage: "理解内容", name: "语言与呈现", std: "通俗大字 + 语音朗读", miss: "专业术语、小字合同", ref: V_CHAT, fix: "短句 + 图标拆解服务范围，加「朗读全文」" },
    { id: "F2", stage: "理解内容", name: "关键信息前置", std: "费用、范围、取消规则前置突出", miss: "藏在长文本中", ref: V_CHAT, fix: "费用和取消规则放在第一屏" },
    { id: "F3", stage: "理解内容", name: "无诱导", std: "长辈模式零广告、无强制推销", miss: "仍有营销浮窗", ref: V_CHAT, fix: "长辈模式关闭所有营销位", red: 1 }
  ];
  var PROBLEMS = [
    { stage: "预约", text: "人脸识别失败率高、线上购票复杂", ev: "已核对：江苏省消保委银发旅游消费调查（澎湃新闻 2025-10 报道）：46.25% 遭遇人脸识别失败率高，42.62% 反映智能设备操作困难，32.92% 认为线上购票操作复杂。对话写作 46% / 33%" },
    { stage: "预约", text: "「长辈模式」点击无响应或布局错乱", ev: "已核对：同一报道提到某旅游网站长辈模式切换后布局错乱、某平台适老化按钮点击后无响应" },
    { stage: "预约", text: "强制线上预约，线下窗口号源少或无票", ev: V_CHAT },
    { stage: "预约", text: "步骤多：关注公众号 → 找入口 → 填身份 → 验证码 → 找二维码", ev: V_CHAT },
    { stage: "确认", text: "确认信息字小、提示专业，判断不了是否成功", ev: V_CHAT },
    { stage: "确认", text: "成功后没有清晰回执，或回执藏在多层菜单", ev: V_CHAT },
    { stage: "支付", text: "怕误扣、怕自动续费，安全焦虑强", ev: V_CHAT },
    { stage: "支付", text: "现金和银行卡通道被压缩，强制扫码或人脸", ev: V_CHAT },
    { stage: "支付", text: "部分平台长辈模式屏蔽优惠或功能不全", ev: V_CHAT },
    { stage: "取消", text: "绑定服务商后只能服务商操作取消，只能打 12345 协调", ev: V_CHAT + "；相关上海报道已找到标题" },
    { stage: "取消", text: "预付式消费「概不退款」、退费流程长、商家失联", ev: V_CHAT },
    { stage: "取消", text: "旅游退改投诉高发", ev: V_CHAT },
    { stage: "联系家属", text: "缺一键通知家属、行程共享、授权代办", ev: V_CHAT },
    { stage: "联系家属", text: "高风险操作要本人到场，行动不便时困难", ev: V_CHAT },
    { stage: "理解内容", text: "合同字小、术语多，看不懂", ev: V_CHAT },
    { stage: "理解内容", text: "推销压力大，口头讲解和书面不一致", ev: V_CHAT },
    { stage: "理解内容", text: "服务范围、费用、取消规则不清，预期落差", ev: V_CHAT }
  ];
  var SCENES = ["旅游 / 景区", "政务办事", "生活缴费", "出行", "消费预订", "社区服务"];
  function summarize(ans) {
    ans = ans || {};
    var by = {}, fails = [], red = [], na = 0, un = 0, p = 0, f = 0;
    STAGES.forEach(function (s) { by[s] = { pass: 0, fail: 0, na: 0, un: 0, total: 0 }; });
    ITEMS.forEach(function (it) {
      var a = ans[it.id] && ans[it.id].v, b = by[it.stage]; b.total++;
      if (a === "pass") { b.pass++; p++; }
      else if (a === "fail") { b.fail++; f++; fails.push(it); if (it.red) red.push(it); }
      else if (a === "na") { b.na++; na++; }
      else { b.un++; un++; }
    });
    STAGES.forEach(function (s) { var b = by[s], d = b.pass + b.fail; b.rate = d ? Math.round(100 * b.pass / d) : null; });
    var d = p + f;
    var verdict = un ? "未填完" : red.length ? "有红线问题" : d && p / d >= 0.8 ? "基本合格" : "需要改进";
    return { by: by, pass: p, fail: f, na: na, un: un, rate: d ? Math.round(100 * p / d) : null, fails: fails, red: red, verdict: verdict };
  }
  function esc(v) { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  var LAB = { pass: "通过", fail: "不通过", na: "不适用" };
  function toCSV(rv) {
    var rows = [["产品", "场景", "环节", "编号", "检查项", "合格标准", "结果", "备注", "依据"]];
    ITEMS.forEach(function (it) { var a = (rv.ans || {})[it.id] || {}; rows.push([rv.name, rv.scene, it.stage, it.id, it.name, it.std, LAB[a.v] || "未填", a.note || "", it.ref]); });
    return "\ufeff" + rows.map(function (r) { return r.map(esc).join(","); }).join("\n") + "\n";
  }
  function toMd(rv) {
    var s = summarize(rv.ans), L = [];
    L.push("# 适老服务体验评审：" + (rv.name || "未命名") + "（" + rv.scene + "）", "");
    L.push("- 结论：" + s.verdict + (s.rate == null ? "" : "；通过率 " + s.rate + "%（不含不适用）"));
    L.push("- 通过 " + s.pass + " · 不通过 " + s.fail + " · 不适用 " + s.na + " · 未填 " + s.un);
    if (s.red.length) L.push("- 红线问题：" + s.red.map(function (i) { return i.name; }).join("、"));
    L.push("", "## 需要改的地方", "");
    if (!s.fails.length) L.push("没有不通过项。");
    s.fails.forEach(function (it) { var a = rv.ans[it.id] || {}; L.push("- **" + it.stage + " · " + it.name + "**：" + (a.note || "未写备注") + "。建议：" + it.fix); });
    L.push("", "## 分环节", "", "| 环节 | 通过 | 不通过 | 不适用 | 通过率 |", "|---|---|---|---|---|");
    STAGES.forEach(function (st) { var b = s.by[st]; L.push("| " + st + " | " + b.pass + " | " + b.fail + " | " + b.na + " | " + (b.rate == null ? "—" : b.rate + "%") + " |"); });
    L.push("", "> 检查项来源：用户 Grok 对话，未独立核验；其中字号、对比度、热区、长辈版入口已对照工信部规范原文。红线项与 80% 合格线是建议值。");
    return L.join("\n");
  }
  var api = { STAGES: STAGES, ITEMS: ITEMS, PROBLEMS: PROBLEMS, SCENES: SCENES, summarize: summarize, toCSV: toCSV, toMd: toMd };
  if (typeof module !== "undefined") module.exports = api; else root.CheckCore = api;
})(this);
