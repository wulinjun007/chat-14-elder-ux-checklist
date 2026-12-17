# 对话 14｜适老服务体验检查表：非医疗场景的六个环节

- 在线页面：https://wulinjun007.github.io/chat-14-elder-ux-checklist/
- 完整报告：[report.md](report.md)（十节：需求、分层思维、GitHub 仓库、设计系统前 50、各地规范、第一性原理、本站做法、100× 与风险、去 AI 味、验证）
- 交互工具：适老服务体验评审表（17 项三态打勾、分环节计分、红线提示、本机保存、Markdown/CSV 导出、问题库筛选、4 张手机线框）
- 视觉风格：发布会幻灯片式格子版式（参考 appleslides.com），深色为默认，支持浅色、增强对比和字号三档
- 右上角「长辈版」开关：字号 17px 到 21px、对比度增强、点击区加大、动效减少，刷新后记得

## 页面上有什么

| 节 | 内容 |
|---|---|
| 00 评审表 | 17 项检查表、实时计分环、改法列表、问题库、4 张线框 |
| 01 需求 | 专家 4 问、重写后的需求 |
| 02 年薪分层 | 四档推断与对抗检查 |
| 03 GitHub 仓库 | 11 个仓库的评分条、三分支图、Top 3 试跑、11 个可借用的开源工具 |
| 04 设计参考 | GitHub 设计系统与组件库前 50 名（114 个候选、最新 Star 快照），本站照做的 10 条规则 |
| 05 全球规范 | 中国、国际、欧盟、美国、英国、日本、韩国、企业指南、研究共 25 条；四份规范对照；触控目标方块图 |
| 06 第一性原理 | 7 问与四种担心 |
| 07 本站做法 | 版式思路、显示设置、颜色与对比度、动效规范 |
| 08 100× | 放大一百倍后的瓶颈与建议 |
| 09 风险 | 对照 HMI 主线的 20 个风险 |
| 10 心智模型 | 20 个模型与两个额外模型 |
| 11 去 AI 味 | 五轮加一次改版的记录 |
| 12 验证 | 改版后的检测结果（由 data/verify.json 写入） |

## 本地运行

直接用浏览器打开 index.html 即可，无需安装依赖。也可以在仓库根目录起本地服务：

```bash
python3 -m http.server 8714
```

## 改页面

页面不是手写的，改完数据或模板后要重新生成：

```bash
node tools/build.mjs              # src/index.template.html + data/*.json → index.html
node tools/fetch-github.mjs       # 可选：用 gh CLI 刷新 data/a11y-repos.json 的 Star 与最新提交
```

- `lib/check-core.js`：检查项、问题库、场景、计分、导出（浏览器与 Node 通用）
- `data/design-systems.json`：设计系统前 50 名快照与剔除名单
- `data/global-refs.json`：各地规范对照、触控目标、统计数字、25 条参考
- `data/a11y-repos.json`：11 个已核验仓库与 11 个补充工具
- `data/verify.json`：验证表数据
- `src/index.template.html`：页面模板，`{{占位符}}` 由构建脚本填充
- `styles.css`：设计令牌与版式；`app.js`：显示设置、评审表、筛选、动效

## 测试

```bash
node tests/core.test.js           # 核心逻辑 18 项
node tests/tokens.test.js         # 6 套主题的令牌对比度 18 组
python3 iterations/deai_check.py .   # 去 AI 味与标注检查
# 交互测试需 Playwright：tests/ui.interact.mjs（23 项）、tests/ui.enhance.mjs（23 项）
# 各导出一个接收 Playwright page 的函数，渲染在本地服务上运行
```

## 说明

- 改版时间 2026-12-18（上海时间）。GitHub 读数、规范核验的抓取与核对时间写在页面和 report.md 里。
- 检查项和多数问题来源：用户 Grok 对话，未独立核验；A1、A3 两项已对照工信部规范原文。合格线、红线、超时天数是建议值。
- 对话末尾的 64 个来源未导出，回复后出现「Too many in progress」提示；4 张线框为本站绘制，页面已标明。
- 页面不含照片。旧版 3 张 AI 生成图片已去掉，图表全部用 HTML、CSS、内联 SVG 绘制。
- 代码以 MIT 许可发布；第三方仓库与规范信息仅为引用，各归其权利人。
- 部署：public 仓库 chat-14-elder-ux-checklist。main 放源码，gh-pages 放站点，Pages 只从 gh-pages 分支提供，根目录有 .nojekyll。
