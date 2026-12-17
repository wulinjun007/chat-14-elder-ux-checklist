# 对话 14｜适老服务体验检查表：非医疗场景的六个环节

- 在线页面：https://wulinjun007.github.io/chat-14-elder-ux-checklist/
- 完整报告：[report.md](report.md)（十节：需求、分层思维、GitHub 仓库、第一性原理、建站、100×、HMI 风险、心智模型、去 AI 味、验证）
- 交互工具：适老服务体验评审表（17 项三态打勾、分环节计分、红线提示、本机保存、Markdown/CSV 导出、问题库筛选、4 张线框）
- 视觉风格：十字绣格布

## 本地运行

直接用浏览器打开 index.html 即可，无需安装依赖。

## 测试

```bash
node tests/core.test.js          # 核心逻辑单元测试
# 交互测试需 Playwright：tests/ui.interact.mjs 导出一个接收 page 的函数
```

## 说明

- 页面里 3 张照片为 AI 生成，已在图注标明；为了用 GitHub API 推送，图片以内嵌方式写进 index.html，assets/ 目录未入库。
- 对话末尾的 64 个来源未导出，回复后出现「Too many in progress」提示；4 张线框为本站绘制，页面已标明。
- 对话来的内容标「来源：用户 Grok 对话，未独立核验」；阈值是建议值，推断已标注。试跑脚本和输出在 trials/。
- 代码以 MIT 许可发布；第三方仓库信息仅为引用。
