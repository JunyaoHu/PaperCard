<h1 align="center">PaperCard</h1>

<p align="center">
  <strong>An Agent Skill that turns AI papers, research blogs, and GitHub projects into mobile-first 3:4 swipeable card decks (<code>1080×1440</code> PNG) for Xiaohongshu (RedNote), WeChat Official Account image posts, X, and LinkedIn.</strong><br>
  一个开箱即用的开源 Agent Skill：把前沿论文、arXiv 预印本、研究博客或开源项目，一键转化为适配<strong>小红书、微信公众号「图片消息 / 小绿书」、即刻、X / LinkedIn</strong> 的 3:4 高清纸媒风卡片与合规配文。
</p>

<p align="center">
  <a href="#showcase--成图效果展示">Showcase · 成图展示</a> ·
  <a href="#features--核心特点">Features · 核心特点</a> ·
  <a href="#install--安装">Install · 安装</a> ·
  <a href="#quick-start--快速上手">Quick Start · 快速上手</a> ·
  <a href="#brand-customization--品牌自定义">Brand · 品牌定制</a> ·
  <a href="#cross-platform-rendering--跨平台渲染">Render · 跨平台渲染</a>
</p>

---

## Showcase · 成图效果展示

### Case 1: Can LLMs Replace Video Diffusion Models? (NVIDIA Research · Sana)

<table>
  <tr>
    <td><img src="posts/2026-12-14-can-llms-replace-video-diffusion/output/card_01.png" width="210" alt="Cover card"></td>
    <td><img src="posts/2026-12-14-can-llms-replace-video-diffusion/output/card_03.png" width="210" alt="Comparison chart card"></td>
    <td><img src="posts/2026-12-14-can-llms-replace-video-diffusion/output/card_05.png" width="210" alt="Scaling curve card"></td>
    <td><img src="posts/2026-12-14-can-llms-replace-video-diffusion/output/card_08.png" width="210" alt="Key insights card"></td>
  </tr>
  <tr>
    <td align="center"><sub>01 · 封面 + TL;DR</sub></td>
    <td align="center"><sub>03 · 实测对比 + 定量图</sub></td>
    <td align="center"><sub>05 · 算力扩展曲线</sub></td>
    <td align="center"><sub>08 · 核心洞察与未来方向</sub></td>
  </tr>
</table>

### Case 2: Code2Image Master (Open-Source Agent Skill)

<table>
  <tr>
    <td><img src="posts/2026-12-14-code2image-master/output/card_01.png" width="210" alt="Code2Image cover"></td>
    <td><img src="posts/2026-12-14-code2image-master/output/card_03.png" width="210" alt="Computational drawing"></td>
    <td><img src="posts/2026-12-14-code2image-master/output/card_06.png" width="210" alt="Interactive workbench"></td>
    <td><img src="posts/2026-12-14-code2image-master/output/card_08.png" width="210" alt="Insights and outlook"></td>
  </tr>
  <tr>
    <td align="center"><sub>01 · 封面 + 2×2 原作</sub></td>
    <td align="center"><sub>03 · 6 项计算绘制实图</sub></td>
    <td align="center"><sub>06 · 交互式工作台拆解</sub></td>
    <td align="center"><sub>08 · 核心洞察与未来方向</sub></td>
  </tr>
</table>

> *Note: Showcase decks above use `Vision AIGC` as an example account brand. The starter template and Skill are brand-neutral and fully customizable for your own Xiaohongshu, WeChat, or personal blog via [`brand.example.json`](brand.example.json).*

---

## Features · 核心特点

- **Universal 3:4 Social Format · 一图多平台原生适配**：逻辑画布 `540 × 720` @ 2x 导出 **`1080 × 1440` PNG**，直接适配 **小红书图文、微信公众号图片消息（小绿书）、即刻、X / LinkedIn Carousel**，无需二次裁切。
- **Warm Paper Editorial System · 统一浅米白纸媒风**：底色 `#FAF9F6`、主墨 `#141413`、卡片白 `#FFFFFF` 与语义双色 `#1B6B4A` / `#C45D28`，拒绝深色渐变头图、彩虹胶囊与 AI 模板感。
- **375px Mobile Readability First · 手机竖屏大字号规范**：标题 `26–33px`、正文与图表标签 `≥ 12–14.5px`，单手滑动清晰不费眼。
- **Evidence-Grounded Storytelling · 重实证与客观视角**：自动抓取原论文/项目真实原图、对比帧与真实数据，第三人称客观叙述，固定「封面 `TL;DR` → 实证与图表 → 末页 `Key Insights + Future Directions`」叙事闭环。
- **Built-In Visual QA Loop · 强制视觉质检闭环**：导出后逐张看图检查孤字换行、裁切溢出、文字重叠与死白，支持 `--cards 2,5` 局部极速重渲。
- **Zero-Dependency Cross-Platform Renderer · 零依赖跨平台渲染**：纯 Node.js（v18+）驱动本地 Chrome / Edge / Chromium 无头截图，无需安装 Puppeteer 或 Playwright，支持 **Windows / macOS / Linux**。
- **Platform-Ready Captions · 多平台合规配文**：自动生成严格 **≤ 20 字** 的备选标题（同时满足小红书与公众号图片消息的标题字数上限）、精炼要点配文与原文链接（`caption.md`）。

---

## Install · 安装

### Option 1: Install via Coding Agent · 一句话交给 Agent 安装

Paste this prompt into **Codex**, **Claude Code**, **Cursor**, or **Antigravity**:

```text
Clone https://github.com/JunyaoHu/PaperCard and register it as a local skill named paper-card.
```

### Option 2: Manual Install · 手动注册 Skill

Requires **Node.js 18+** and a local **Chrome / Edge / Chromium** browser (no `npm install` needed):

```bash
git clone https://github.com/JunyaoHu/PaperCard.git
cd PaperCard

# Codex / Antigravity (~/.agents/skills)
mkdir -p ~/.agents/skills
ln -s "$PWD" ~/.agents/skills/paper-card

# Claude Code (~/.claude/skills)
mkdir -p ~/.claude/skills
ln -s "$PWD" ~/.claude/skills/paper-card
```

On Windows PowerShell (run as Administrator or with Developer Mode enabled):

```powershell
New-Item -ItemType Directory -Force -Path "$HOME\.agents\skills" | Out-Null
New-Item -ItemType SymbolicLink -Path "$HOME\.agents\skills\paper-card" -Target (Get-Location).Path
```

---

## Quick Start · 快速上手

Simply send a paper URL, arXiv link, blog post, or GitHub repository to your Coding Agent:

```text
用 paper-card 把这篇论文做成 8 张 3:4 滑动分享卡片（发小红书 / 公众号图片消息）：
https://arxiv.org/abs/xxxx.xxxxx
```

The agent will automatically:
1. Read the source material and download authentic figures into `posts/YYYY-MM-DD-<slug>/media/`
2. Generate `render_cards.html` and compliant `caption.md` (titles strictly ≤ 20 chars)
3. Batch-render `output/card_01.png` .. `card_NN.png` (`1080 × 1440`)
4. Visually inspect every PNG and refine any cropping, wrapping, or spacing issues

---

## Brand Customization · 品牌自定义

Copy [`brand.example.json`](brand.example.json) to `brand.json` in your workspace root and edit your own account info:

```json
{
  "brandName": "Your Brand",
  "brandTag": "小红书",
  "logoSvgPath": "assets/brand/your_logo.svg",
  "logoHeight": 12.5,
  "accentPrimary": "#1B6B4A",
  "accentSecondary": "#C45D28",
  "swipePrompt": "左滑查看 {count} 张解读 →"
}
```

- Set `brandTag` to `"小红书"`, `"公众号"`, `"X / Blog"`, or `""` (empty) to hide the divider tag.
- Leave `logoSvgPath` empty to render a clean typographic brand mark (`Your Brand | 小红书`), or supply your own SVG logo for retina vector rendering.

---

## Cross-Platform Rendering · 跨平台渲染

`scripts/render_cards.mjs` auto-detects Chrome, Edge, or Chromium across **Windows, macOS, and Linux**:

```bash
# Render all cards (count auto-detected from render_cards.html)
node scripts/render_cards.mjs --post posts/2026-12-14-code2image-master

# Render cards 1..8 explicitly
node scripts/render_cards.mjs --post posts/2026-12-14-code2image-master --count 8

# Fast partial re-render during visual QA
node scripts/render_cards.mjs --post posts/2026-12-14-code2image-master --cards 2,5,7

# Custom browser binary path (or set CHROME_BIN env var)
node scripts/render_cards.mjs --post posts/2026-12-14-code2image-master --browser "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

Platform convenience wrappers:
- macOS / Linux: `bash scripts/render_cards.sh --post posts/<slug> --count 8`
- Windows PowerShell: `.\scripts\render_cards.ps1 -PostDir .\posts\<slug> -Count 8`

---

## Repository Structure · 目录结构

```text
PaperCard/
├── SKILL.md                    # Agent Skill entry point & workflow specification
├── README.md                   # Bilingual documentation & showcase previews
├── LICENSE                     # MIT License
├── brand.example.json          # Brand customization schema
├── references/
│   ├── design-system.md        # Color tokens, typography scale, and card blueprints
│   └── qa-checklist.md         # Visual & copy QA audit checklist
├── templates/
│   └── paper_card_base.html    # Brand-neutral paper-editorial HTML starter template
├── scripts/
│   ├── render_cards.mjs        # Zero-dependency cross-platform Node.js PNG renderer
│   ├── render_cards.sh         # macOS / Linux shell wrapper
│   └── render_cards.ps1        # Windows PowerShell renderer
└── posts/                      # Showcase examples with media, HTML, PNGs, and captions
    ├── 2026-12-14-can-llms-replace-video-diffusion/
    └── 2026-12-14-code2image-master/
```

## License

[MIT License](LICENSE)
