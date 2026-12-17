# 去 AI 味与事实标注检查：对生成后的 index.html 和 report.md 做规则扫描，输出问题计数和样例
# 用法：python3 iterations/deai_check.py <仓库根目录>
import re, sys, json, html as H
D = sys.argv[1]
rep = open(D + "/report.md", encoding="utf-8").read()
page = open(D + "/index.html", encoding="utf-8").read()
page_noscript = re.sub(r"<script[\s\S]*?</script>", " ", re.sub(r"<style[\s\S]*?</style>", " ", page))
text = re.sub(r"<[^>]+>", " ", page_noscript); text = H.unescape(text)
issues = {}
def add(k, sample):
    issues.setdefault(k, []).append(re.sub(r"\s+", " ", str(sample)).strip()[:80])
BANNED = ["赋能", "助力", "一站式", "全方位", "无缝", "打造", "极致", "颠覆", "重塑", "深度融合", "闭环生态", "抓手", "底层逻辑", "值得注意的是", "总而言之", "综上所述", "不仅", "让我们", "在当今", "飞速发展", "至关重要", "毋庸置疑", "轻松", "完美"]
for w in BANNED:
    for m in re.finditer(w, rep): add("套话:" + w, rep[max(0, m.start() - 15): m.end() + 15])
    for m in re.finditer(w, text): add("页面套话:" + w, text[max(0, m.start() - 15): m.end() + 15])
for m in re.finditer(r"[！!]", rep): add("感叹号", rep[max(0, m.start() - 20): m.end()])
for m in re.finditer(r"[！!]", text): add("页面感叹号", text[max(0, m.start() - 20): m.end()])
for m in re.finditer(r"——", rep): add("破折号", rep[max(0, m.start() - 15): m.end() + 15])
for m in re.finditer(r"——", text): add("页面破折号", text[max(0, m.start() - 15): m.end() + 15])
for para in rep.split("\n"):
    if para.startswith("|") or para.startswith("<") or para.startswith("```"): continue
    for s in re.split(r"[。；]", para):
        if len(s) > 110: add("长句>110字", s)
# 图片：新版不含照片，只有 4 张内联 SVG 线框
imgs = re.findall(r"<img [^>]*>", page)
for i in imgs:
    if 'alt="' not in i or 'alt=""' in i: add("图片缺 alt", i)
if imgs: add("出现 img 标签（新版应为 0 张照片）", str(len(imgs)))
if "data:image/jpeg" in page or "data:image/png" in page: add("残留 base64 照片", "data:image")
svgs = re.findall(r'<svg[^>]*role="img"[^>]*aria-label="[^"]+"', page)
if len(svgs) != 4: add("线框 SVG 数量不是 4", str(len(svgs)))
if page.count("不是 AI 生成") < 2: add("线框说明缺「不是 AI 生成」", str(page.count("不是 AI 生成")))
# 标注：来源与缺失
if "未独立核验" not in text: add("页面缺未独立核验标注", "")
if "64 个来源" not in text and "64 sources" not in text: add("页面缺 64 个来源缺失说明", "")
if "Too many in progress" not in text: add("页面缺 Too many in progress 说明", "")
if "已核对原文" not in text: add("页面缺核验状态说明", "")
# 报告里的金额要带来源或标注
for m in re.finditer(r"(\d+(?:\.\d+)?)\s*(元|万元|美元)", rep):
    ctx = rep[max(0, m.start() - 60): m.end() + 60]
    if not re.search(r"建议值|未独立核验|来源|自报|未核验|示例|虚构|对话", ctx): add("金额无来源/建议值标注", ctx)
for m in re.finditer(r"\b(leverage|seamless|robust|empower|cutting-edge|delve)\b", rep, re.I): add("英文套话", m.group(0))
# 结构：10 节顺序，验证在最后
heads = re.findall(r"^## (\d\d)", rep, re.M)
if heads != [f"{i:02d}" for i in range(1, 11)]: add("十节顺序不对", ",".join(heads))
if rep.strip().split("\n## ")[-1].split("\n")[0].find("验证") < 0: add("验证不在最后一节", "")
if re.search(r"(?<!\d)1[3-9]\d{9}(?!\d)", rep + page_noscript): add("疑似手机号", "")
out = {k: len(v) for k, v in issues.items()}
print(json.dumps({"total": sum(out.values()), "counts": out, "samples": {k: v[:3] for k, v in issues.items()}}, ensure_ascii=False, indent=1))
