# 对话 14｜适老服务体验检查表：非医疗场景的六个环节

在线页面：https://wulinjun007.github.io/chat-14-elder-ux-checklist/  
仓库：https://github.com/wulinjun007/chat-14-elder-ux-checklist  
原对话：https://grok.com/c/3fa0ad1d-754b-41e8-abf3-6c7b80078700

> 时间均为上海时间。检查项和多数问题来源：用户 Grok 对话，未独立核验；已核对的逐条写明。合格线、红线、超时天数是建议值，判断标推断。

> 缺失说明：Grok 回复末尾标了「64 sources」，但 64 个来源的标题和链接都没有随对话导出，本站无法逐条复查。回复之后页面出现「Too many in progress」提示（当时没有点重试）。回复正文本身看起来完整，以一句追问收尾。Grok 没有生成界面图，只给了 4 段文字方向；本站 4 张线框是按这些文字画的，不是原图。

> 改版说明（2026-12-18）：整体换成发布会幻灯片式的格子版式，新增「GitHub 设计系统前 50 名」「同一件事，各地怎么规定」两节和右上角「长辈版」开关。3 张 AI 生成照片已去掉，换成用代码画的图表。

## 01 需求：专家 4 问，再用 ① 到 ⑤ 重写

用户在 Grok 里的原需求（资产 41）：从公开无障碍报告、投诉案例和官方服务指南中，研究老年用户在预约、确认、支付、取消、联系家属和理解服务内容时遇到的问题，建立非医疗服务体验检查表和原创界面案例。

Grok 给了三块内容：6 个环节的问题汇总、17 项检查表、4 个界面案例方向。以下内容来源：用户 Grok 对话，未独立核验，除非写明「已核对」。

| 问题 | 回答 |
|---|---|
| 检查表给谁用？产品经理自查，还是第三方评审？ | 先给产品和设计自查。每项有合格标准和常见失分点，不需要专业无障碍背景就能打勾。第三方评审需要证据留存，⑤ 里写了。 |
| 「问题」的证据有多硬？ | 不均匀。江苏省消保委的调查数字已核对到报道原文；工信部规范的字号、对比度、热区已核对原文；其余多数只有对话里的概括，64 个来源没导出。页面逐条标了证据状态。 |
| 检查表和国家规范什么关系？ | 部分重合。字号、对比度、长辈版入口来自工信部规范；「不超过 5 步」在规范原文里没找到；对话写「点击区不小于 44dp」，规范对适老版主要组件要求 60×60dp/pt。本站已按规范原文改正。 |
| 怎么算合格？ | 对话没给分数线。本站用「不含不适用项的通过率不低于 80%，且没有红线项不通过」判为基本合格，这是建议值。红线项选了 4 个：线下兜底、自助取消、授权可解除、无诱导，也是建议值。 |

重写后的需求：

① 范围：旅游景区、政务、生活缴费、出行、消费预订、社区服务 6 类非医疗场景，覆盖预约、确认、支付、取消、联系家属、理解内容 6 个环节。  
② 产出：一张能直接打勾的 17 项检查表（含合格标准、失分点、依据、改法），一个可筛选的问题库，4 个界面案例线框。  
③ 证据规则：每条问题和每个检查项都标出处状态；能核对原文的核对，核不到的标「来源：用户 Grok 对话，未独立核验」。  
④ 计分规则：通过、不通过、不适用三态；分环节和总通过率；红线项单独提示；合格线是建议值。  
⑤ 不做什么：不涉及医疗服务；不替代正式的无障碍测评或适老化认证；不收集被评审产品的用户数据，评审记录只存在本机浏览器。

## 02 年薪分层 AI 思维（推断）

以下四档全部是推断，没有调研数据支撑。只用来说明不同层级的人会怎样用 AI 做「适老化界面验收清单」这件事。

| 年薪层级（推断） | 怎么用 AI 做这件事 | 评估闭环 | 对抗检查 | 目标函数 |
|---|---|---|---|---|
| 30–80w | 让 AI 按环节列检查项、写初稿文案，自己逐条对照规范改 | 每条检查项回查到具体规范条款（字号、对比度、点击区）再入表 | 问 AI「这条和哪个标准冲突」，例如本对话的 44dp 与 60dp | 一次评审能用、条款不出错 |
| 100–300w | 用 AI 汇总问题并分级，自己定红线和计分规则，接进需求和验收流程 | 用 3 到 5 个真实页面试跑清单，看通过率是否和人工判断一致，不一致就调规则 | 让 AI 扮演「想让检查通过的人」找规则漏洞，比如大量标「不适用」抬高分数 | 清单在团队里复用、返工次数下降 |
| 500w–千万 | 把验收清单做成产品线的质量门槛，AI 负责持续抽检和报告 | 按版本跟踪红线问题数和老年用户投诉，季度复盘清单是否失效 | 找外部老年用户或机构做盲测，对照清单结论 | 降低适老化合规风险、保住老年用户留存 |
| 上亿 | 把适老化当成战略能力，AI 只是放大器，重点是组织和标准话语权 | 看行业标准、监管口径变化，判断投入是否该加码 | 假设竞争对手或监管发布更严标准，现有产品还剩多少能过 | 在适老化方向形成可持续的标准和品牌优势 |

**提醒**：对话列的 64 个来源没有导出，上表任何数字都不是来自调研。来源：用户 Grok 对话，未独立核验。

## 03 GitHub 仓库：11 个，逐个核验

核验方式：2026-12-17 15:30 至 15:45 用 GitHub API 逐个读取仓库信息和默认分支最新提交，许可证识别不出的读 LICENSE 原文确认。2026-12-18 00:20（上海时间）GitHub API 读数重新读了一遍，提交没有变化，Star 为新的读数。

评分按「做适老化体验评审」这个用途打，属于推断。对话本身没有提到任何仓库。

| 排名 | 仓库 | 最新提交（上海时间） | 许可证 | Star | 适配 | 协同 | 追踪恢复 | 维护许可 | 总分 | 标注 | 用途 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | 2c38c3e · 2026-12-15 22:45 | MPL-2.0 | 8,036 | 34 | 24 | 14 | 9 | **81** | 实测通过 | 无障碍规则引擎，能把检查表里的对比度、标签、热区部分自动化 |
| 2 | [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) | 4e27b45 · 2026-12-17 13:33 | Apache-2.0 | 31,387 | 30 | 22 | 14 | 9 | **75** | 实测通过 | 页面审计，含无障碍得分，可做评审前的自动预检 |
| 3 | [IBMa/equal-access](https://github.com/IBMa/equal-access) | 0e8104c · 2026-12-12 04:56 | Apache-2.0 | 790 | 30 | 21 | 13 | 9 | **73** | 实测通过 | IBM 无障碍检查器，规则按 WCAG 与 IBM 要求分级 |
| 4 | [microsoft/accessibility-insights-web](https://github.com/microsoft/accessibility-insights-web) | d755afc · 2026-12-10 14:16 | MIT | 964 | 30 | 20 | 13 | 9 | **72** | 源码或文档可见 | 浏览器扩展：自动检查加人工检查引导，和本表的人工评审最像 |
| 5 | [pa11y/pa11y](https://github.com/pa11y/pa11y) | 5c3b418 · 2026-11-02 07:26 | LGPL-3.0 | 4,615 | 30 | 20 | 14 | 7 | **71** | 源码或文档可见 | 命令行检查，可定时跑，适合上线后回归 |
| 6 | [nocodb/nocodb](https://github.com/nocodb/nocodb) | df0c0d0 · 2026-12-16 13:14 | Sustainable Use License（非 OSI 开源） | 65,749 | 28 | 22 | 14 | 6 | **70** | 源码或文档可见 | 表格数据库，可托管问题库和评审记录 |
| 7 | [teableio/teable](https://github.com/teableio/teable) | 3baf432 · 2026-12-17 11:36 | AGPL 核心 + 部分包 MIT | 22,109 | 28 | 22 | 14 | 5 | **69** | 源码或文档可见 | 类似多维表格的开源数据库，适合团队共享评审结果 |
| 8 | [w3c/wcag](https://github.com/w3c/wcag) | 0d5a559 · 2026-12-17 02:09 | W3C 文档许可（LICENSE.md 原文） | 1,547 | 28 | 16 | 10 | 10 | **64** | 源码或文档可见 | WCAG 标准原文与理解文档，检查项的上游依据 |
| 9 | [directus/directus](https://github.com/directus/directus) | da8aba0 · 2026-12-17 03:12 | MSCL-1.0 + GPL（LICENSE 原文） | 39,011 | 26 | 20 | 13 | 5 | **64** | 源码或文档可见 | 数据后台，可把问题库做成带权限的数据接口 |
| 10 | [alphagov/govuk-frontend](https://github.com/alphagov/govuk-frontend) | a773f71 · 2026-12-15 23:33 | MIT | 1,491 | 26 | 18 | 8 | 10 | **62** | 源码或文档可见 | 政府设计系统，取消、确认、错误页写法可直接参考 |
| 11 | [a11yproject/a11yproject.com](https://github.com/a11yproject/a11yproject.com) | db739f2 · 2026-11-09 09:19 | Apache-2.0 | 3,917 | 24 | 16 | 9 | 10 | **59** | 源码或文档可见 | 无障碍检查清单与文章，适合写评审说明 |

三分支图：评审发现不通过后有三条路。

- 正常：提交整改，复查通过，归档。
- 超时：提交整改后 7 天未处理，提醒负责人，升级产品负责人。阈值 7 天是建议值。
- 人工退回：整改方不同意，写明理由，评审人复核后记为已知问题。

Top 3 试跑（2026-12-17）：

| 仓库 | 结果 | 做了什么 |
|---|---|---|
| axe-core | **实测通过** | npm 装 axe-core 4.14.1，用 Playwright 注入本站页面，按 WCAG 2 A 和 AA 规则检查。第一次跑出 color-contrast 违规 17 处，改成深绿后复查：初始页面和打勾后的页面都是 0 违规。 |
| Lighthouse | **实测通过** | npm 装 lighthouse 13.9.0，用无头 Chromium 对本地服务跑无障碍、最佳实践、SEO 三类。第一次最佳实践 96，扣分项是缺 favicon 导致的 404；加内嵌 favicon 后三类都是 100。 |
| IBM equal-access | **实测通过** | npm 装 accessibility-checker 4.0.36。第一次违规 1 处（结果侧栏没有名称），潜在问题 175 处。给侧栏加名称、把三态按钮从 radio 改为 aria-pressed、备注框加可见标签后：违规 0，潜在问题 124 处，需人工复核。 |

改版后三项又各跑了一遍：axe-core 0 违规、Lighthouse 三项 100、IBM 0 违规。数字见第 10 节。

复现命令：

```bash
# axe-core
npm i axe-core playwright && npx playwright install chromium
# 页面里注入 node_modules/axe-core/axe.min.js 后执行 axe.run()，脚本见 trials/axe14_trial.mjs

# Lighthouse（先在站点目录起本地服务）
python3 -m http.server 8714 &
CHROME_PATH=/path/to/chrome npx lighthouse http://127.0.0.1:8714/ \
  --only-categories=accessibility,best-practices,seo \
  --chrome-flags="--headless=new"

# IBM equal-access
npm i accessibility-checker
npx achecker --outputFormat json --outputFolder ./out \
  --reportLevels violation,potentialviolation http://127.0.0.1:8714/
```

最值得移植的机制：Accessibility Insights 的「自动检查加人工引导」两段式。规则能判的交给引擎，判不了的列成带说明的人工步骤。

本站评审表就是第二段。下一步把 axe-core 的结果直接预填到字号、对比度那几项，人工只看流程类项。这一条属于推断，未实施。

可以借用的开源工具（2026-12-18 00:20（上海时间）GitHub API 读数）：

| 仓库 | Star | 许可证 | 最近推送 | 用途 |
|---|---|---|---|---|
| [uswds/uswds](https://github.com/uswds/uswds) | 7,262 | 需读 LICENSE | 2026-12-15 | 美国政府设计系统（USWDS），带完整的无障碍指南 |
| [jsx-eslint/eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) | 3,631 | MIT | 2026-01-06 | 在 ESLint 里检查 React 代码里的无障碍问题 |
| [nvaccess/nvda](https://github.com/nvaccess/nvda) | 2,713 | 需读 LICENSE | 2026-12-17 | Windows 开源读屏软件，可用来实测读屏（原站待办项） |
| [w3c/aria-practices](https://github.com/w3c/aria-practices) | 1,376 | 需读 LICENSE | 2026-12-16 | WAI-ARIA 作者实践指南（APG）：常用组件的键盘操作与语义写法 |
| [w3c/aria](https://github.com/w3c/aria) | 761 | 需读 LICENSE | 2026-12-16 | ARIA 规范本体 |
| [microsoft/accessibility-insights-windows](https://github.com/microsoft/accessibility-insights-windows) | 556 | 需读 LICENSE | 2026-12-04 | Accessibility Insights 的 Windows 桌面版 |
| [google/Accessibility-Test-Framework-for-Android](https://github.com/google/Accessibility-Test-Framework-for-Android) | 532 | Apache-2.0 | 2024-04-03 | Android 自动化测试里的无障碍检查 |
| [alphagov/guide-to-wcag](https://github.com/alphagov/guide-to-wcag) | 152 | MIT | 2026-12-17 | 英国政府数字服务局的 WCAG 入门指南（原 wcag-primer） |
| [w3c/coga](https://github.com/w3c/coga) | 85 | 需读 LICENSE | 2026-01-19 | 认知与学习障碍无障碍任务组的成果仓库（API 描述原文） |
| [googlefonts/atkinson-hyperlegible-next](https://github.com/googlefonts/atkinson-hyperlegible-next) | 74 | OFL-1.1（已归档） | 2025-06-10 | 为低视力读者设计的开源字体 Atkinson Hyperlegible 第二版（API 描述原文） |
| [w3c/adapt](https://github.com/w3c/adapt) | 53 | 需读 LICENSE | 2026-11-20 | WAI-Adapt 规范草案仓库（原 Personalization Semantics） |

一个发现：在 GitHub 上搜「适老化」「elder-friendly」「senior-friendly UI」，相关仓库最高只有个位数星。没有成熟的开源适老化组件库，能借用的都是通用无障碍工具。

## 04 GitHub 设计系统前 50 名与本站照做的 10 条

按 Star 排序；只收提供界面组件或组件样式的设计系统、组件库和 CSS 组件框架。清单、Agent 技能、设计工具、图标包、只提供工具类的样式引擎不计。共核对 114 个候选仓库，Star 为 2026-12-17 23:25（上海时间）GitHub API 读数。进入前 50 的门槛是 10,668 星。

| # | 仓库 | Star | 类别 | 维护状态 | 许可证 | 可取之处 |
|---|---|---|---|---|---|---|
| 1 | [twbs/bootstrap](https://github.com/twbs/bootstrap) | 175,211 | CSS 框架 | 维护中 | MIT | 5.3 起 data-bs-theme 一键换深浅色 |
| 2 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130,869 | 通用组件库 | 维护中 | MIT | 语义色 CSS 变量（background / foreground / border） |
| 3 | [ant-design/ant-design](https://github.com/ant-design/ant-design) | 100,628 | 企业设计系统 | 维护中 | MIT | 设计令牌 + 深色算法 |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,500 | 通用组件库 | 维护中 | MIT | 主题对象 + CssBaseline 统一基线 |
| 5 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 54,434 | 通用组件库 | 维护中 | 需读 LICENSE | 纯前端动效组件，许可证要读 LICENSE 原文 |
| 6 | [ElemeFE/element](https://github.com/ElemeFE/element) | 53,941 | 通用组件库 | 已停更 | MIT | Vue 2 时代的组件库，由 Element Plus 接替 |
| 7 | [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) | 52,818 | 移动端 | 维护中 | MIT | iOS / Material 两套平台外观可切换 |
| 8 | [Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI) | 50,974 | CSS 框架 | 已停更 | MIT | 类名按语义命名（ui primary button） |
| 9 | [jgthms/bulma](https://github.com/jgthms/bulma) | 50,013 | CSS 框架 | 维护中 | MIT | 只用类名、不带 JavaScript 的 CSS 框架 |
| 10 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,212 | CSS 框架 | 维护中 | MIT | data-theme 换肤 + base / primary 语义色 |
| 11 | [tabler/tabler](https://github.com/tabler/tabler) | 42,268 | CSS 框架 | 维护中 | MIT | 基于 Bootstrap 的后台界面套件 |
| 12 | [vuetifyjs/vuetify](https://github.com/vuetifyjs/vuetify) | 41,058 | 通用组件库 | 维护中 | 需读 LICENSE | Material Design 的 Vue 实现 |
| 13 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,806 | 通用组件库 | 维护中 | MIT | 样式属性 + usePrefersReducedMotion |
| 14 | [mantinedev/mantine](https://github.com/mantinedev/mantine) | 32,123 | 通用组件库 | 维护中 | MIT | 组件 + Hooks，含 useReducedMotion |
| 15 | [heroui-inc/heroui](https://github.com/heroui-inc/heroui) | 31,449 | 通用组件库 | 维护中 | Apache-2.0 | Tailwind + React Aria，原 NextUI |
| 16 | [layui/layui](https://github.com/layui/layui) | 30,601 | 通用组件库 | 维护中 | MIT | 经典文档站式的 UI 组件库 |
| 17 | [foundation/yeti](https://github.com/foundation/yeti) | 29,825 | CSS 框架 | 维护中 | 需读 LICENSE | Foundation for Sites，响应式栅格 |
| 18 | [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | 28,864 | 无样式组件 | 维护中 | MIT | 无样式、键盘可用的交互组件 |
| 19 | [element-plus/element-plus](https://github.com/element-plus/element-plus) | 27,903 | 通用组件库 | 维护中 | MIT | Vue 3 组件库 |
| 20 | [quasarframework/quasar](https://github.com/quasarframework/quasar) | 27,198 | 通用组件库 | 维护中 | MIT | 一套代码出网页、移动和桌面端 |
| 21 | [react-native-elements/react-native-elements](https://github.com/react-native-elements/react-native-elements) | 25,872 | 移动端 | 维护中 | MIT | React Native 跨平台组件 |
| 22 | [angular/components](https://github.com/angular/components) | 25,057 | 通用组件库 | 维护中 | MIT | Angular Material 官方组件 |
| 23 | [youzan/vant](https://github.com/youzan/vant) | 24,432 | 移动端 | 维护中 | MIT | 移动端 Vue 组件库 |
| 24 | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | 24,278 | 通用组件库 | 维护中 | MIT | 可复制的动效组件 |
| 25 | [iview/iview](https://github.com/iview/iview) | 23,728 | 通用组件库 | 已停更 | 需读 LICENSE | 由 View UI 接替，2024 年后无提交 |
| 26 | [palantir/blueprint](https://github.com/palantir/blueprint) | 22,300 | 企业设计系统 | 维护中 | Apache-2.0 | 面向数据密集型界面 |
| 27 | [microsoft/fluentui](https://github.com/microsoft/fluentui) | 20,474 | 企业设计系统 | 维护中 | 需读 LICENSE | 令牌 + 动效规范 |
| 28 | [GeekyAnts/NativeBase](https://github.com/GeekyAnts/NativeBase) | 20,360 | 移动端 | 维护中 | MIT | React Native 与 Web 通用的组件 |
| 29 | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,828 | 无样式组件 | 维护中 | MIT | 交互原语；Toggle 用 aria-pressed |
| 30 | [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 18,644 | 通用组件库 | 维护中 | MIT | Vue 3，主题可定制 |
| 31 | [uikit/uikit](https://github.com/uikit/uikit) | 18,536 | CSS 框架 | 维护中 | MIT | 轻量 CSS / JS 组件 |
| 32 | [material-components/material-components-web](https://github.com/material-components/material-components-web) | 17,019 | 企业设计系统 | 已归档 | MIT | Material Components for Web，已归档 |
| 33 | [picocss/pico](https://github.com/picocss/pico) | 16,788 | CSS 框架 | 已归档 | MIT | 不给类名也能出样式的语义化 CSS，已归档 |
| 34 | [ElemeFE/mint-ui](https://github.com/ElemeFE/mint-ui) | 16,407 | 移动端 | 已停更 | MIT | Vue 2 移动端组件，2022 年后无提交 |
| 35 | [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16,144 | 企业设计系统 | 维护中 | Apache-2.0 | Adobe Spectrum，无障碍优先 |
| 36 | [callstack/react-native-paper](https://github.com/callstack/react-native-paper) | 14,515 | 移动端 | 维护中 | MIT | React Native 的 Material Design |
| 37 | [primefaces/primevue](https://github.com/primefaces/primevue) | 14,448 | 通用组件库 | 维护中 | MIT | Vue 组件库 + 可切换主题 |
| 38 | [tamagui/tamagui](https://github.com/tamagui/tamagui) | 14,340 | 移动端 | 维护中 | MIT | React Native 与 Web 统一样式 |
| 39 | [mdbootstrap/TW-Elements](https://github.com/mdbootstrap/TW-Elements) | 13,197 | CSS 框架 | 维护中 | MIT | Bootstrap 与 Tailwind 结合的组件 |
| 40 | [primer/css](https://github.com/primer/css) | 13,065 | 企业设计系统 | 维护中 | MIT | GitHub 设计系统，fg / bg / border 功能色变量 |
| 41 | [segmentio/evergreen](https://github.com/segmentio/evergreen) | 12,427 | 通用组件库 | 维护中 | MIT | Segment 出品的 React 组件框架 |
| 42 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,293 | CSS 框架 | 维护中 | MIT | Tailwind 组件集合 |
| 43 | [ant-design/ant-design-mobile](https://github.com/ant-design/ant-design-mobile) | 12,133 | 移动端 | 维护中 | MIT | Ant Design 的移动端版本 |
| 44 | [mui/base-ui](https://github.com/mui/base-ui) | 11,666 | 无样式组件 | 维护中 | MIT | MUI 的无样式组件 Base UI |
| 45 | [material-components/material-web](https://github.com/material-components/material-web) | 11,551 | 企业设计系统 | 维护中 | Apache-2.0 | Material Web Components |
| 46 | [cosscom/ui](https://github.com/cosscom/ui) | 11,354 | 通用组件库 | 维护中 | MIT | 可复制组件集，原 Origin UI |
| 47 | [unovue/shadcn-vue](https://github.com/unovue/shadcn-vue) | 10,921 | 通用组件库 | 维护中 | MIT | shadcn/ui 的 Vue 版本 |
| 48 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,849 | 企业设计系统 | 维护中 | 需读 LICENSE | 抖音前端的企业级设计系统 |
| 49 | [MudBlazor/MudBlazor](https://github.com/MudBlazor/MudBlazor) | 10,686 | 通用组件库 | 维护中 | MIT | Blazor 的 Material 组件 |
| 50 | [akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten) | 10,668 | 移动端 | 维护中 | MIT | 基于 Eva Design System 的 React Native 组件 |

第 51 到 60 名（未进前 50）：

- carbon-design-system/carbon（9,704）
- microsoft/fast（9,703）
- themesberg/flowbite（9,419）
- NG-ZORRO/ng-zorro-antd（9,202）
- uber/baseweb（9,047）
- radix-ui/themes（8,937）
- rsuite/rsuite（8,700）
- ariakit/ariakit（8,687）
- grommet/grommet（8,350）
- primefaces/primereact（8,309）

没有计入的候选（按 Star 从高到低）：tailwindlabs/tailwindcss（99,215，只提供工具类，不带组件）；storybookjs/storybook（91,981，组件开发与文档工具，不是组件库）；unocss/unocss（18,992，只提供工具类，不带组件）；angular/material（16,366，AngularJS 旧版，已归档，用 angular/components 代替）；stenciljs/core（13,168，构建 Web Components 的工具链）；tachyons-css/tachyons（11,731，只提供工具类，不带组件）；jdan/98.css（11,669，仿古风格皮肤）；vanilla-extract-css/vanilla-extract（10,459，样式方案工具）；rebassjs/rebass（7,898，2023 年后无提交，不纳入排名）；styled-system/styled-system（7,851，样式属性工具）。完整名单见 data/design-systems.json。

维护状态按最近一次推送判断：12 个月内为维护中，1 到 2 年为放缓，超过 2 年为已停更。前 50 名里 44 个维护中，4 个已停更（Element、Semantic UI、iView、Mint UI），2 个已归档（MDC Web、Pico CSS）。

改版时逐个看了这些仓库的做法，下面 10 条是本站实际照做的：

| # | 规则 | 本站怎么做 | 参照 |
|---|---|---|---|
| 01 | 颜色走语义令牌 | 背景、前景、边框各是一个 CSS 变量，换深浅色只改变量的值 | shadcn-ui/ui、primer/css |
| 02 | 字号按 rem 排刻度 | 根字号一改，全站文字一起放大，行高用倍数不写死 | Apple HIG 的 Dynamic Type、mui/material-ui |
| 03 | 三态按钮用 aria-pressed | 它是「按下与否」的开关，不用 radio 角色去伪装 | radix-ui/primitives、tailwindlabs/headlessui |
| 04 | 动效只动透明度和位移 | 滚动进入 500 毫秒、位移 12 像素，同一条缓动曲线贯穿全站 | microsoft/fluentui 的动效令牌、Apple HIG 动效 |
| 05 | 尊重「减少动态效果」 | 系统开了就关动效，站内也能手动关 | chakra-ui/chakra-ui、mantinedev/mantine |
| 06 | 深浅色用 data 属性切换 | 一个 data-theme 属性管整套主题，首屏前读回设置，避免闪一下 | twbs/bootstrap、saadeghi/daisyui |
| 07 | 点击区留够 | 评审按钮标准字号下高 60 像素，字号放大后跟着变大，按钮之间留 8 像素 | Material 的 48dp、alphagov/govuk-frontend、工信部规范的 60dp |
| 08 | 数字右对齐、等宽 | 表格里的星数、分数、百分比用等宽数字，上下能对齐 | carbon-design-system/carbon |
| 09 | 圆角走刻度 | 只用 10、14、22、28 像素四档，不随手写数 | microsoft/fluentui、apple.com.cn |
| 10 | 提示语直接说要做什么 | 「先填产品或服务名称。」比「输入有误」清楚 | alphagov/govuk-frontend 的错误信息写法 |

没有照搬的一条：不少组件库用渐变和玻璃拟态做卡片。本站只在提示卡用纯色底，其余全部实色，方便自动检查对比度。

## 05 同一件事，各地怎么规定

2026-12-18 00:00–00:20（上海时间）逐条打开一手来源核对。连不上或没打开原文的条目标了「找到标题」或「未核验」。

| 数字 | 含义 | 来源 |
|---|---|---|
| 23.0% | 中国 60 周岁及以上人口占比（2025 年末 32338 万人） | 国家统计局 2025 年统计公报 |
| 53.7% | 中国 60 岁及以上互联网使用率（截至 2025 年 12 月，网民共 11.25 亿） | CNNIC 第 57 次统计报告 |
| 14亿 | 2030 年全球 60 岁及以上人口（每 6 人中有 1 人；2050 年到 21 亿） | WHO 实况报道 2025-10-01 |
| 0.8% | 25 到 60 岁间使用网站能力的年均降幅（NN/g 测试结论，2019-09-08 更新） | Nielsen Norman Group |

点击区要多大：

| 尺寸 | 单位 | 出处 |
|---|---|---|
| 24 | 24×24 CSS px | WCAG 2.2 AA 下限（2.5.8） |
| 44 | 44×44 | 工信部 · 其他页面 / WCAG AAA / iOS 默认（2.1 / 2.5.5 / HIG） |
| 48 | 48×48dp | Material 触控目标（m2 无障碍页） |
| 60 | 60×60dp/pt | 工信部 · 适老版界面主要组件（2.1） |

四份规范对照：

| 事项 | 工信部（APP 规范 2021） | WCAG 2.2 | Apple HIG 无障碍 | Material 无障碍指南 |
|---|---|---|---|---|
| 字号 | 字号可随系统设置或应用内设置调整；主要功能与主要界面的文字最大不小于 30dp/pt；适老版界面及单独适老版 APP 的主要文字不小于 18dp/pt。 | 不规定最小字号。文字不用辅助技术也要能放大到 200% 且不丢内容和功能（1.4.4，AA）。 | 支持放大字号，建议采用 Dynamic Type（系统级字号设置）。 | 文字用 sp 单位，随系统字号缩放；给大字号和外语字体留足空间。 |
| 行距 | 段落内行距至少 1.3 倍，段落间距至少比行距大 1.3 倍。 | 行距设为 1.5 倍时不丢内容和功能（1.4.12，AA）。 | 本次未在页面核到具体倍数。 | 本次未在页面核到具体倍数。 |
| 对比度 | 文本、文本图像、图标等元素间至少 4.5:1；字号大于 18dp/pt 时文本及文本图像至少 3:1。 | 普通文字 4.5:1；大字 3:1（1.4.3，AA）。 | 小于 17pt 的文字 4.5:1；18pt 及以上 3:1；粗体 3:1。支持深色模式时，两种外观都要检查。 | 小字 4.5:1；大字（14pt 粗体或 18pt 常规起）与图形 3:1。 |
| 触控目标 | 适老版界面主要组件不小于 60×60dp/pt；其他页面 44×44dp/pt；单独适老版 APP 首页 48×48dp/pt。 | 24×24 CSS px（2.5.8，AA，新增）；44×44 CSS px（2.5.5，AAA）。 | iOS 与 iPadOS 默认控件 44×44pt，最小 28×28pt。 | 触控目标至少 48×48dp，约 9mm；鼠标与触控笔目标 44×44dp。 |
| 不能只靠颜色 | 颜色不是传达信息、表明动作、提示响应的唯一手段，例如密码错误要用文字或语音提示。 | 颜色不是传达信息、表示动作的唯一视觉手段（1.4.1，A）。 | 用颜色之外的方式传达信息；红绿、蓝橙这类配色对色盲不友好，另加形状或图标。 | 本次未在页面核到对应条文。 |
| 动效与操作时间 | 限时不是必要部分且不涉及法律承诺或财务交易时，用户操作完毕前界面不发生变化。 | 限时可关闭、调整或延长（2.2.1，A）；交互触发的动画可关闭（2.3.3，AAA）。 | 动效要有目的，不为动而动；动效可选，不当唯一的信息手段；可被打断；开启 Reduce Motion 后减少自动和重复动画。 | 本次未在页面核到对应条文。 |
| 广告与诱导 | 适老版界面严禁广告内容及插件，不出现临时广告弹窗；全应用无诱导下载、诱导付款类按键。 | 无对应条文。 | 本次未在页面核到对应条文。 | 无对应条文。 |
| 入口与称呼 | 首页有显著入口，或首次进入时显著提示；「设置」里有「长辈版」入口；「长辈版」为标准功能名，可搜索直达。 | 多个页面重复出现的帮助机制保持相对顺序一致（3.2.6，A，新增）。 | 本次未在页面核到对应条文。 | 无对应条文。 |
| 登录与验证码 | 非文本验证码要提供文字或语音等替代表现形式。 | 登录不得强制做认知测试（如记密码、解谜题），除非提供替代方式、机制或对象识别（3.3.8，AA，新增）。 | 支持 Voice Control，可全程用语音操作和输入。 | 本次未在页面核到对应条文。 |
| 辅助技术 | 不得禁止或限制已适配的辅助设备（如读屏软件）接入；辅助工具开启时所有功能组件正常工作。 | 所有功能都能通过键盘界面操作（2.1.1，A）。 | 为 VoiceOver 描述界面与内容；支持 AssistiveTouch、Full Keyboard Access、Pointer Control、Switch Control。 | 本次未在页面核到对应条文。 |

来源清单：

| 地区 | 名称 | 机构 | 年份 | 核验状态 | 链接 | 要点 |
|---|---|---|---|---|---|---|
| 中国 | 移动互联网应用（APP）适老化通用设计规范 | 工业和信息化部办公厅 | 2021-04-06 | 已核对原文 | [原文](https://www.gov.cn/zhengce/zhengceku/2021-04/13/content_5599225.htm) | 共 5 类 13 条：可感知性 5 条、可操作性 4 条、可理解性 1 条、兼容性 1 条、安全性 2 条。；避免需要 3 个或以上手指的复杂手势。；浮窗的关闭按钮只可在左上、右上、中央底部，点击响应区不小于 44×44dp/pt。；个人信息处理遵循最小必要原则。 |
| 中国 | 互联网应用适老化及无障碍改造专项行动方案 | 工业和信息化部 | 2020-12-24 成文 | 已核对原文 | [原文](https://www.gov.cn/zhengce/zhengceku/2020-12/26/content_5573472.htm) | 2021 年 4 月的跟进通知要求首批改造在 2021-09-30 前完成，评测在 2021-10-31 前完成。；APP 由中国信息通信研究院负责指导与评测，网站由中国互联网协会负责。；通过评测授予信息无障碍标识，有效期两年。 |
| 中国 | 关于切实解决老年人运用智能技术困难的实施方案 | 国务院办公厅 | 2020-11-15 成文，11-24 发布 | 已核对原文 | [原文](http://www.gov.cn/zhengce/content/2020-11/24/content_5563804.htm) | 「坚持传统服务方式与智能化服务创新并行」。；「在各类日常生活场景中，必须保留老年人熟悉的传统服务方式」。；「坚持线上服务与线下渠道相结合」。 |
| 中国 | 中华人民共和国无障碍环境建设法 | 全国人民代表大会常务委员会 | 2023-06-28 通过 | 已核对原文 | [原文](http://www.npc.gov.cn/npc/c2/c30834/202306/t20230628_430340.html) | 第三十二条：利用财政资金建立的网站、服务平台、APP 应逐步符合无障碍网站设计标准和国家信息无障碍标准；鼓励新闻资讯、生活购物、金融服务、交通出行等领域逐步符合。；第三十三条：移动智能终端应逐步具备语音、大字等无障碍功能；大型景区等的自助公共服务终端应具备语音、大字、盲文功能。；第三十九条：涉及金融业务、生活缴费等服务事项的公共服务场所，应保留现场指导、人工办理等传统服务方式。 |
| 中国 | GB/T 37668 信息技术 互联网内容无障碍可访问性技术要求与测试方法 | 国家市场监督管理总局、国家标准化管理委员会 | 2019 版 2020-03-01 实施；2026 版 2026-10-30 发布，2027-02-01 实施 | 已核对原文 | [原文](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=CD3E869921BDEB5DD4BB5274B5DADC52) | 2026 年 10 月 30 日发布了同名修订版，2027 年 2 月 1 日起实施。；工信部 2021 年通知把它列为网站和 APP 改造都要参照的国家标准。 |
| 中国 | 中华人民共和国 2025 年国民经济和社会发展统计公报 | 国家统计局 | 2026-02-28 | 已核对原文 | [原文](https://www.stats.gov.cn/sj/zxfbhjd/202602/t20260228_1962662.html) | 年末全国人口 140489 万人。；60 周岁及以上 32338 万人，占 23.0%。；65 周岁及以上 22365 万人，占 15.9%。 |
| 中国 | 第 57 次《中国互联网络发展状况统计报告》 | 中国互联网络信息中心（CNNIC） | 2026-03-04 发布 | 已核对原文 | [原文](https://www.cnnic.cn/n4/2026/0304/c88-11549.html) | 截至 2025 年 12 月，网民规模 11.25 亿人。；互联网普及率 80.1%，农村 69.5%。；60 岁及以上网民互联网使用率 53.7%。 |
| 国际 | Web 内容无障碍指南 WCAG 2.2 | 万维网联盟（W3C） | 现行版 2024-12-12 | 已核对原文 | [原文](https://www.w3.org/TR/WCAG22/) | 比 2.1 新增 9 条成功准则：AA 级 4 条、A 级 2 条、AAA 级 3 条。；2.5.8 触控目标（最低）：24×24 CSS px。；3.3.8 无障碍身份验证（最低）：登录不强制做认知测试。；2.4.11 焦点不被遮挡（最低）、2.5.7 拖动动作、3.2.6 一致的帮助、3.3.7 冗余输入。 |
| 国际 | 让认知与学习障碍人群能使用内容（COGA 可用性文档） | W3C Working Group Note | 2021-04-29 | 已核对原文 | [原文](https://www.w3.org/TR/coga-usable/) | 文档状态是 W3C 工作组备忘，不是推荐标准。；面向认知障碍人群，是「理解内容」环节最直接的上游材料。 |
| 国际 | 老龄化与健康（实况报道） | 世界卫生组织（WHO） | 2025-10-01 | 已核对原文 | [原文](https://www.who.int/news-room/fact-sheets/detail/ageing-and-health) | 2030 年全球每 6 人中有 1 人年满 60 岁。；60 岁及以上人口从 2020 年的 10 亿增至 2030 年的 14 亿，2050 年翻倍到 21 亿。；2050 年 80% 的老年人生活在中低收入国家。；2021 到 2030 年是联合国健康老龄化十年。 |
| 国际 | ISO/IEC 40500 | 国际标准化组织 | 2025-09 修订 | 找到标题 | [原文](https://waic.jp/resource/what-is-jis-x-8341-3/) | 日本 WAIC 的解说页写明：这是把 WCAG 做成 ISO 规范的版本，ISO 于 2025 年 9 月修订。本次没有打开 ISO 原文。 |
| 欧盟 | 欧洲无障碍法案（EAA） | 欧洲联盟委员会 | 成员国 2022 年 6 月前转为国内法 | 已核对原文 | [原文](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en) | 覆盖范围含智能手机、ATM 与售票值机设备、电话服务、客运服务、银行服务、电子书、电子商务。；自 2025-06-28 起适用：这条只在检索结果标题里见到，未打开原文。 |
| 欧盟 | EN 301 549 信息通信技术产品与服务的无障碍要求 | 欧洲电信标准化协会（ETSI） | 2026-09 | 已核对原文 | [原文](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) | 封面写明「HARMONISED EUROPEAN STANDARD」，即欧洲无障碍法案下的协调标准。；ETSI 官网目录里它是最新版本（目录 04.01.01），此前依次有 V4.1.0 和 V3.2.1。 |
| 美国 | ADA 第二编：网页与移动应用无障碍最终规则 | 美国司法部（DOJ） | 2024-04-24 公布 | 已核对原文 | [原文](https://www.ada.gov/resources/2024-03-08-web-rule/) | 州和地方政府网页与移动应用的技术标准是 WCAG 2.1 AA。；2026-04-20 发布临时最终规则，把合规期限推迟：人口 5 万及以上的实体到 2027-04-26，不足 5 万或特区到 2028-04-26。 |
| 英国 | 理解残障与损伤：用户画像 | 英国政府数字服务局（GDS） | 2017-10-25 | 已核对原文 | [原文](https://www.gov.uk/government/publications/understanding-disabilities-and-impairments-user-profiles) | 画像里有「Ron：有多种疾病的老年用户」，适合评审时当对照人物。；Service Manual 里原来的「为老年人设计」页面在 2026-12-18 访问时返回 404。 |
| 日本 | JIS X 8341-3:2016 | 日本规格协会；解说来自 WAIC（网页无障碍基础委员会） | 2016 年版；预计 2027 至 2028 年改订 | 已核对原文 | [原文](https://waic.jp/resource/what-is-jis-x-8341-3/) | WAIC 解说写明：现行 2016 年版与 ISO/IEC 40500、WCAG 2 技术上一致，以 2012 年版 ISO 为基础。；ISO 在 2025 年 9 月修订后，JIS 预计 2027 年、最迟 2028 年改订。；达级分 A、AA、AAA 三级，AA 是日本公共机构普遍被要求的级别。 |
| 韩国 | 高龄亲善优秀产品 S 标 | 高龄亲善产业支援中心（韩国保健产业振兴院 KHIDI） | 访问于 2026-12-18 | 已核对原文 | [原文](https://www.khidi.or.kr/esenior) | 官网说明：「S 标是授予照顾高龄者的高龄亲善优秀产品的标志」。；KS X 9000 系列标准与韩国型网页内容无障碍指针 KWCAG 2.1：本次只找到标题，未核到条文。 |
| 企业指南 | 人机界面指南 · 无障碍 | Apple | 访问于 2026-12-18 | 已核对原文 | [原文](https://developer.apple.com/design/human-interface-guidelines/accessibility) | 小于 17pt 的文字对比度 4.5:1，18pt 及以上 3:1。；iOS 与 iPadOS 默认控件 44×44pt，最小 28×28pt；macOS 默认 28×28pt。；支持深色模式时，两种外观都要检查最小对比度。；VoiceOver 是系统自带的读屏功能；Voice Control 可全程语音操作。 |
| 企业指南 | 人机界面指南 · 动效 | Apple | 访问于 2026-12-18 | 已核对原文 | [原文](https://developer.apple.com/design/human-interface-guidelines/motion) | 「Add motion purposefully」，「Don't add motion for the sake of adding motion」。；「Make motion optional」，动效不能是传达重要信息的唯一方式。；「Let people cancel motion」，别让人等动画播完才能操作。；频繁发生的界面交互一般不加动效。 |
| 企业指南 | Material Design 无障碍指南 | Google | Material 2 版页面 | 已核对原文 | [原文](https://m2.material.io/design/usability/accessibility.html) | 触控目标至少 48×48dp，约 9mm；触屏元素的推荐目标尺寸是 7 到 10mm。；鼠标与触控笔目标至少 44×44dp。；小字 4.5:1；大字与图形 3:1。 |
| 企业指南 | 包容性设计 | Microsoft | 访问于 2026-12-18 | 已核对原文 | [原文](https://inclusive.microsoft.design/) | 三条原则：Recognize exclusion（识别排斥）、Learn from diversity（向多样性学习）、Solve for one, extend to many（为一人解决，惠及所有人）。；为永久性残障设计的产品，结果会让所有人受益。 |
| 企业指南 | Carbon 无障碍指南 | IBM | 页面更新于 2026-09-25 | 已核对原文 | [原文](https://carbondesignsystem.com/guidelines/accessibility/overview/) | 「视力从 40 岁左右开始逐渐变差，好的对比度能帮到这个非常大的群体」。；户外强光下看不清屏幕的人也受益于更高的对比度。；放大页面时信息之间的相对位置会变化，设计时要考虑。 |
| 企业指南 | 美国网页设计系统（USWDS）无障碍页 | 美国政府 | 访问于 2026-12-18 | 已核对原文 | [原文](https://designsystem.digital.gov/documentation/accessibility/) | 遵循无障碍四原则（可感知、可操作、可理解、健壮）。；回应用户需求。；在流程的每个阶段都纳入无障碍。 |
| 研究 | 高龄网民的可用性：有改进，仍不够 | Nielsen Norman Group（Jakob Nielsen） | 2019-09-08 更新 | 已核对原文 | [原文](https://www.nngroup.com/articles/usability-for-senior-citizens/) | 测试显示，25 到 60 岁之间使用网站的能力每年下降 0.8%。；40 多岁的人已经需要比 20 多岁的设计师更大的字号。；文中引皮尤研究中心数据：2019 年 65 岁以上人群 73% 上网。 |
| 研究 | 读屏用户调查第 10 次 | WebAIM | 2023-12 至 2024-01 调查 | 已核对原文 | [原文](https://webaim.org/projects/screenreadersurvey10/) | 收到 1539 份有效回答。；60 岁及以上 308 人，占 20.0%；41 到 60 岁占 35.9%。；样本未经控制，不一定代表所有读屏用户。 |

这次核对的三个发现：

- 在 GitHub 上搜「适老化」「elder-friendly」「senior-friendly UI」，相关仓库最高只有个位数星；没有成熟的开源适老化组件库，能借用的都是通用无障碍工具。
- Service Manual 的「为老年人设计」页面已不可访问，英国这边可用的只剩用户画像和写作规范。
- ISO/IEC 40500 原文、韩国 KS X 9000 与 KWCAG 2.1、欧洲无障碍法案的适用日期条文，本次没有打开原文。


## 06 第一性原理 7 问

| # | 问题 | 回答 |
|---|---|---|
| 1 | 老人在服务里真正怕什么？ | 怕做错、怕被扣钱、怕取消不了、怕看不懂签了亏。对话里的问题汇总基本都落在这四种担心上。 |
| 2 | 检查表的最小单位是什么？ | 一个可观察的行为，比如「能不能自己一键取消」。不能观察的（「体验友好」）不进表。 |
| 3 | 哪些问题是界面能解决的，哪些不是？ | 字号、步骤、按钮能改；窗口号源少、预付卡商家失联是运营和监管问题。本表只管前者，后者放进问题库提醒。 |
| 4 | 为什么要「不适用」？ | 社区服务可能没有支付环节。不设不适用，分数会被冤枉地拉低。 |
| 5 | 红线为什么只选 4 个？ | 这 4 个不通过时，老人会被卡住或受损，其他项不通过只是难用。数量是建议值。 |
| 6 | 证据不够时怎么办？ | 照样列出问题，但标清楚证据状态，让评审人自己判断要不要采信。 |
| 7 | 做完检查表之后呢？ | 不通过项要变成整改单，整改要能复查。03 节写了整改的正常、超时和退回三种走向。 |

四种担心对应四个环节：怕做错对应预约与确认，怕被扣钱对应支付，怕取消不了对应取消，怕看不懂对应理解内容和联系家属。

**结论**：检查表要拆到能打勾、能复查的行为，每条写清依据，依据不足就直说。  
**行动**：① 用本站工具评一个自己负责的产品，导出 Markdown；② 把红线项不通过的部分写成整改单；③ 每季度用 axe-core 或 Lighthouse 跑一次自动预检，人工项再用本表复查。

## 07 本站怎么做：版式、长辈版与动效

包装思路：发布会的幻灯片本身就是一次适老化表达，字大、对比高、一屏一件事。版式参照 appleslides.com 收录的 Apple 发布会幻灯片：近黑底色、大圆角卡片、一个格子只放一个数字或一句话。

站内分 13 块。前 8 块是评审表、需求、年薪分层、GitHub 仓库、设计系统前 50、各地规范、第一性原理、本站做法。后 5 块是 100×、风险、心智模型、去 AI 味、验证。

### 长辈版与显示设置

- 右上角常驻「显示」菜单和「长辈版」开关，不用翻菜单就能看到。这对应检查表 A1 项「首页显著入口，重启后记忆」。
- 「显示」里可以单独调四项：外观（跟随系统、深色、浅色）、字号（标准 17px、大 21px、特大 24px）、对比度（标准、增强）、动效（标准、减少）。
- 「长辈版」是一次性把字号调到 21px、对比度调到增强、动效调到减少。设置存在本机浏览器，刷新和下次打开都生效。
- 行高用倍数，点击区用 rem，所以字号放大后按钮和输入框跟着变大。评审按钮标准字号下高 60 像素，长辈版下约 75 像素。
- 首屏前读回设置，避免先闪一下错误的主题。系统开了「减少动态效果」且用户没手动选过时，默认关闭动效。

### 颜色与对比度

- 深色为默认，浅色、跟随系统、增强对比都由 html 元素上的 data 属性驱动。
- 六个环节各有一个颜色，只用来区分环节，不表达通过或不通过。结果色只用红和绿，同时配勾叉图标和文字，不只靠颜色。
- 对比度不全靠工具碰运气。tests/tokens.test.js 从 styles.css 读出令牌，按 WCAG 相对亮度公式逐对计算 6 套主题。
- 文字 32 对、按钮文字 2 对都不低于 4.5:1，边框与焦点环 10 对不低于 3:1，18 组全部通过。

### 动效规范

| 用途 | 时长 | 缓动 | 触发 | 减少动效时 |
|---|---|---|---|---|
| 滚动进入 | 500ms，位移 12px | cubic-bezier(.32,.72,0,1) | 进入视口，只触发一次 | 直接显示，不位移 |
| 格子交错 | 每格延后 40ms，最多 240ms | 同上 | 同一行格子按顺序 | 无延迟 |
| 数字滚动 | 800ms | 三次方缓出 | 进入视口，只触发一次 | 直接显示最终值 |
| 悬停 | 200ms，上移 2px | 同上 | 仅限鼠标设备 | 不上移 |
| 按下 | 100ms，缩到 97% | 同上 | 按钮按下 | 保留 |
| 计分环 | 500ms | 同上 | 分数变化 | 直接跳到结果 |
| 换主题 | 300ms 颜色过渡 | 线性 | 切换外观 | 直接切换 |

这些取舍对照了 Apple HIG 动效页的原话：动效要有目的，不为动而动；动效可选，不能是传达重要信息的唯一方式；别让人等动画播完才能操作；频繁发生的界面交互一般不加动效。

### 图片与图表

- 页面上没有照片，img 标签为 0。旧版 3 张 AI 生成示意图已去掉，换成用代码画的图表。
- 图表包括：六环节旅程条、两张排行条、11 个仓库的评分条、触控目标方块图、三分支流程、对比度图谱、风险等级条、4 张手机线框。
- 4 张线框用内联 SVG 生成，写成 iPhone 样式，带 role=img 和完整文字说明。它们是本站绘制的，不是 AI 生成，也不是对话原图。

### 代码、构建与部署

- 零依赖原生 JavaScript，没有构建框架。lib/check-core.js 放检查项、问题库、计分、导出，可在 Node 里单独测试。
- index.html 不是手写的，由 node tools/build.mjs 从 src/index.template.html 和 data/*.json 生成。表里的数字能追溯到 API 快照。
- data/design-systems.json、data/a11y-repos.json、data/global-refs.json、data/verify.json 四个数据文件进仓库。tools/fetch-github.mjs 可以重新拉取 GitHub 读数。
- 部署：public 仓库 chat-14-elder-ux-checklist。main 放源码，gh-pages 放站点，Pages 只从 gh-pages 分支提供，根目录有 .nojekyll。

## 08 100× 分析、20 个风险与 20 个心智模型

100× 分析（只分析，不改代码）：

| 方面 | 现在 | 放大 100 倍（上百个产品、多个评审人） | 建议改法（未实施） |
|---|---|---|---|
| 存储 | 本机浏览器 localStorage | 评审结果需要共享和留档 | 存到 NocoDB 或 Teable 这类表格数据库，按产品建表 |
| 评审人差异 | 一个人打勾 | 两个人对同一项判断不同 | 关键项双人评审，不一致时第三人裁决 |
| 证据 | 只有文字备注 | 需要截图、录屏佐证 | 每项附截图，导出时打包 |
| 自动化 | 全部人工 | 人工成本高 | 对比度、标签、热区先用 axe-core 或 Lighthouse 预检，人工只看流程类项 |
| 检查项版本 | 写死 17 项 | 规范更新、场景扩展 | 检查项做成带版本号的配置，导出时写明版本 |
| 合格线 | 统一 80%（建议值） | 不同场景风险不同 | 按场景配置合格线和红线 |
| 问题库 | 17 条，多数未核验 | 证据需要持续补充 | 每条问题挂原始链接和核验日期 |

对照 HMI 主线的 20 个风险：

| # | 风险 | 级别 | 应对 |
|---|---|---|---|
| 1 | 适老服务和智能座舱 HMI 看起来不相关 | 高 | 讲「高龄驾驶者和乘客」：大字、语音、少步骤在车机里同样适用 |
| 2 | 投入时间过多，挤占座舱作品 | 高 | 本项目收在检查表加 4 张线框，不再扩展 |
| 3 | 被问「数据从哪来」答不上 | 高 | 页面逐条标证据状态，能说清哪些核对过 |
| 4 | 把对话里的 44dp 当规范 | 中 | 已按规范原文改成适老版 60×60 |
| 5 | 被追问用这张表评过什么产品 | 中 | 如实说只做了工具，下一步评 2 到 3 个真实 App |
| 6 | 线框太简单，显得设计能力弱 | 中 | 定位为评审案例，不当视觉作品 |
| 7 | 64 个来源缺失导致可信度存疑 | 中 | 主动说明缺失，并列出已核对的部分 |
| 8 | 合格线 80% 被当成行业标准 | 中 | 处处标建议值 |
| 9 | 车机场景不能照搬手机检查项 | 中 | 车机需加驾驶分心、语音优先、触控距离等项 |
| 10 | 与座舱面试的时长冲突 | 中 | 30 分钟作品集里最多讲 2 分钟 |
| 11 | 被误认为做过医疗适老 | 低 | 范围写明非医疗 |
| 12 | 投诉案例引用不当引发争议 | 低 | 只引用已公开报道，不点名具体企业 |
| 13 | localStorage 数据被清掉 | 低 | 提醒导出 Markdown 或 CSV |
| 14 | 视觉风格显得不专业 | 低 | 改版已去掉装饰性风格，工具区保持高对比和清晰字号 |
| 15 | 语音、读屏只做了基础支持 | 低 | 用 axe-core 查过，读屏实测未做，写进待办 |
| 16 | 检查项和 WCAG 条款没对编号 | 低 | 05 节的对照表已按事项对了一遍，逐项编号仍待做 |
| 17 | 江苏消保委数字被转引错 | 低 | 已核对报道原文，并写明对话里的近似值 |
| 18 | 被问能否商用 | 低 | 代码 MIT；检查项内容来自对话，商用前需重新核验 |
| 19 | 场景选择太宽，评审不聚焦 | 低 | 工具里先选场景，导出时带上 |
| 20 | 后续维护没人管 | 低 | 只作为作品集的方法展示，不承诺更新 |

20 个心智模型：

| # | 模型 | 用在这里 |
|---|---|---|
| 1 | 可观察性 | 只收能看到、能复现的检查项 |
| 2 | 三态判断 | 通过、不通过、不适用，避免硬塞 |
| 3 | 红线优先 | 先看会卡住老人的项 |
| 4 | 证据分级 | 已核对、找到标题、未核验分开写 |
| 5 | 防错设计 | 支付默认关闭自动续费 |
| 6 | 可逆性 | 取消和解除授权都要能自己做 |
| 7 | 兜底通道 | 线上失败时总有人工或电话 |
| 8 | 认知负荷 | 一屏只放关键信息，费用和取消规则前置 |
| 9 | 多通道冗余 | 大字、语音、回执同时给 |
| 10 | 最小权限 | 家属授权有边界，可单方解除 |
| 11 | 知情同意 | 老人看得到家属做的每一步 |
| 12 | 暗模式识别 | 营销浮窗和诱导续费算失分 |
| 13 | 帕累托 | 先改红线和高频投诉项 |
| 14 | 基准对照 | 对话目标和规范原文并列 |
| 15 | 可复查 | 导出记录，下次评同一产品能对比 |
| 16 | 场景化 | 同一检查项在不同场景可能不适用 |
| 17 | 反向检查 | 问「老人在哪一步会放弃」 |
| 18 | 自动加人工 | 规则类交给工具，流程类靠人 |
| 19 | 诚实标注 | 缺失的来源直接写缺失 |
| 20 | 闭环整改 | 发现、整改、复查、归档 |

额外两个：**家属代理困境**，家属帮忙越多，老人越少自己做决定，所以授权页要写清楚家属不能做的事。**放大检验**，把检查项放到 200% 字号再看一遍，大多数截断问题就会暴露。

## 09 去 AI 味：五轮加一次改版

每一轮先用脚本或截图找问题，再改，再复查。完整记录在 iterations/ROUND_LOG.md。

| 轮次 | 发现的问题 | 怎么改的 | 改前 → 改后 |
|---|---|---|---|
| R1 | 手机端三态按钮被挤成竖排；页首像素图案看不出意思；说明写「4 处已对照规范」，实际是 2 个检查项 | 窄屏改成勾选框在上、文字在下；说明改成「A1、A3 两项」 | 竖排按钮 51 → 0 |
| R2 | axe-core 报对比度不够：问题库和环节标签用柳绿底白字 | 标签底色换成深绿 #3f6e37 | 违规 17 → 0 |
| R3 | IBM equal-access 报结果侧栏没有名称；三态按钮用了 radio 角色却没有方向键操作；备注框只有占位文字 | 侧栏加名称；按钮改为 aria-pressed 开关；备注框加可见标签 | 违规 1 → 0，潜在问题 175 → 124 |
| R4 | 评分卡上长仓库名压住分数、长许可证名被截断；线框里文字压到按钮；Lighthouse 因缺 favicon 报 404 | 卡片用短名；调整线框坐标；加内嵌 favicon | 版面问题 7 → 0，最佳实践 96 → 100 |
| R5 | 通读文案：页首一句是修辞，结论句「价值在于」像套话 | 改成直接说明能做什么、结论直说 | 修辞句 2 → 0 |
| R6 | 十字绣风格信息密度高、表格占满整页；3 张 AI 生成图片是画面里最像 AI 的部分 | 换成发布会幻灯片的格子版式；去掉 AI 图片，改画代码图表；新增设计参考和各地规范两节；加「长辈版」开关 | AI 生成图片 3 → 0 |

改版后又做了三件事：删掉图片说明里所有重复的「AI 生成」措辞；把装饰性图案全部换成承载信息的图表；把每一节的大标题改成一句说清内容的短句。

去 AI 味脚本 iterations/deai_check.py 扫了 report.md 和 index.html。套话 0 处、感叹号 0 处、破折号 0 处、超过 110 字的长句 0 处。

图片方面：缺 alt 的图片 0 张，残留的 base64 照片 0 处，线框 SVG 4 张，都带 role=img 和文字说明。

## 10 验证

检查时间：2026-12-18 01:00–03:00（上海时间）改版后复测。

| 检查项 | 结果 | 是否通过 |
|---|---|---|
| 仓库与分支 | main 放源码，gh-pages 放站点；Pages 只从 gh-pages 构建（pages-build-deployment），根目录有 .nojekyll。 | 通过 |
| 数据快照 | 设计系统 Top 50（121 个候选）、11 个仓库、25 条参考都写明快照时间和来源链接；抓取脚本在 tools/fetch-github.mjs，构建脚本在 tools/build.mjs。 | 通过 |
| 单元测试 | tests/core.test.js 18/18；tests/tokens.test.js 18/18（6 套主题，文字 32 对、按钮文字 2 对、边框与焦点环 10 对全部达标）。 | 通过 |
| 交互测试 | tests/ui.interact.mjs 23/23；tests/ui.enhance.mjs 23/23；控制台无报错。 | 通过 |
| axe-core 4.14.1 | 9 种状态 0 违规：默认、深色、浅色、增强对比、长辈版深浅、手机端、填答后、菜单展开。另有 53 至 56 处需人工确认，来自 SVG 线框文字和计分环叠层，HTML 文字已由令牌测试覆盖。 | 通过 |
| Lighthouse 13.9.0 | 无障碍 100、最佳实践 100、SEO 100，失败项 0。 | 通过 |
| IBM equal-access 4.0.36 | 默认、深色、长辈版浅色三种状态违规 0；潜在问题 275 处需人工复核，主要是焦点可见 105、标题层级 98、页签元素被遮挡 67。 | 通过 |
| 横向溢出 | 320、360、390、768、1440 宽度，标准与长辈版均无横向滚动。 | 通过 |
| 去 AI 味脚本 | 0 处问题（iterations/deai_check.py）。 | 通过 |
| 线上复核 | 推送后运行：首页 HTTP 200，线上 index.html 与 gh-pages 分支的 md5 一致。 | 通过 |

补充说明：

- 检测工具版本：axe-core 4.14.1、Lighthouse 13.9.0、accessibility-checker 4.0.36（规则包 2026.07.13）。
- axe 的 53 至 56 处待人工确认来自 SVG 线框内文字和计分环叠层，工具无法判定背景色。线框文字颜色是固定值，已人工核对；HTML 文字由令牌测试覆盖。
- IBM 的 275 处潜在问题主要是焦点可见 105、标题层级 98、页签元素被遮挡 67，属于工具无法自动判定的项，已人工抽查。
- 截图检查覆盖 1440 宽桌面与 390 宽手机，深色、浅色、长辈版、增强对比四种组合，以及手机端对照表堆叠后的版式。
- 页面上的「验证」表由构建脚本从 data/verify.json 写入，不用手改。
