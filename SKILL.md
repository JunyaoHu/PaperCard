---
name: paper-card
description: Turn AI papers, arXiv preprints, research blogs, or GitHub projects into mobile-first 3:4 swipeable visual card decks (1080x1440 PNG) and ready-to-post captions for Xiaohongshu (RedNote), WeChat Official Account image posts (图片消息 / 小绿书), X, and LinkedIn. Use when the user asks to create paper cards, figure cards, 小红书图文卡片, 公众号图片消息, 论文分享卡片, 知识卡片, swipeable carousels, or convert a paper, blog, or repository URL into visual summary cards.
---

# PaperCard

Create publication-grade, mobile-first 3:4 swipeable card decks (`1080x1440` PNG) and platform-ready captions from papers, research blogs, or open-source repositories — natively tailored for **Xiaohongshu (小红书 / RedNote)**, **WeChat Official Account image posts (公众号图片消息 / 小绿书)**, **Jike**, **X**, and **LinkedIn carousels**.

## Workflow Checklist

Follow these 6 steps in order:

- [ ] **Step 1: Inspect source & brand config** — Read the paper/blog/repo thoroughly. Check for `brand.json` (or workspace `AGENTS.md` / user instructions) to resolve brand name, platform tag (e.g., `小红书`, `公众号`, or empty), optional SVG logo, and accent colors; default to clean text branding if none is provided.
- [ ] **Step 2: Collect authentic media** — Download real figures, comparison frames, UI screenshots, or diagrams from the source into `posts/YYYY-MM-DD-<slug>/media/`. Never fabricate benchmark numbers or fake screenshots. If an overview figure contains sub-panels (e.g., before/after strips), crop cleanly rather than shrinking unreadable text.
- [ ] **Step 3: Plan card arc (6–8 cards)** — Structure the deck with:
  - **Card 01 (Cover)**: Eyebrow, punchy headline (`28–33px`), 1-line objective lead-in, 2-line `TL;DR` callout, and a 2×2 collage of real source visuals.
  - **Middle Cards (Evidence & Mechanics)**: Prioritize real source figures, side-by-side visual comparisons, and verified quantitative SVG charts paired with concise takeaway bars.
  - **Final Card (Synthesis)**: Fixed **Key Insights (3 items)** + **Future Directions (2×2 grid)** + source URL.
- [ ] **Step 4: Author HTML & caption** — Copy patterns from [templates/paper_card_base.html](templates/paper_card_base.html) and [references/design-system.md](references/design-system.md) into `posts/YYYY-MM-DD-<slug>/render_cards.html`. Write `posts/YYYY-MM-DD-<slug>/caption.md` with candidate titles strictly **≤ 20 characters** (satisfying both Xiaohongshu and WeChat image-post title caps), concise bullet summary, optional hashtags, and source link.
- [ ] **Step 5: Render 1080×1440 PNGs** — Run the cross-platform renderer:
  ```bash
  node scripts/render_cards.mjs --post posts/YYYY-MM-DD-<slug> --count 8
  ```
- [ ] **Step 6: Visual QA & refine** — Open and visually inspect **every** rendered `output/card_NN.png` against [references/qa-checklist.md](references/qa-checklist.md). Fix any orphan line wraps, cropped labels, overlapping text, or dead whitespace, then re-render affected cards (`--cards 2,5`) and verify again.

## Hard Rules

### Visual & Layout
- **Canvas**: Logical `540 × 720` @ 2x device scale → exported **`1080 × 1440` PNG** (universal 3:4 portrait for Xiaohongshu, WeChat image posts, and social carousels).
- **Warm Paper Editorial Palette**: Unified light ground `#FAF9F6` across all cards (including cover), ink `#141413`, card white `#FFFFFF`, semantic dual accents `#1B6B4A` (method/code) and `#C45D28` (contrast/outlook). Avoid dark gradient banners, rainbow pills, and emoji clutter.
- **375px Mobile Readability Floor**: Headlines `26–33px`; body text, captions, and SVG chart labels `≥ 12–14.5px`. Avoid unreadable micro-text.
- **Full-Bleed Compact Density**: Use `display: flex; flex-direction: column; gap: 10px;` with `flex: 1; min-height: 0;` on primary visual/chart zones and `margin-top: auto;` only on the bottom colophon. Never use `justify-content: space-between` on the outer `.card` container.

### Copy & Attribution
- **Objective Third-Person Voice**: Never write "we / 我们" when summarizing others' work. Explicitly credit the real authors, lab, or repository.
- **Short Title Limit (≤ 20 Characters)**: Every candidate title in `caption.md` must be **≤ 20 characters** (counting Chinese characters, ASCII letters, digits, and punctuation) so it publishes cleanly without truncation on both Xiaohongshu and WeChat image posts.
- **Brand Colophon Footer**: Left side renders the configured brand SVG logo or typographic mark (`<BrandName> | <Tag>`); right side displays the **original paper/blog/project title** (Card 01 uses `左滑查看 N 张解读 →`).

## Output Directory Convention

```text
posts/YYYY-MM-DD-<slug>/
├── media/              # Authentic downloaded/cropped figures from the source
├── render_cards.html   # Self-contained HTML/CSS/SVG card deck renderer
├── output/             # Exported card_01.png .. card_NN.png (1080x1440)
└── caption.md          # <=20-char titles, post body, hashtags, and source URL
```

## Rendering Commands

Preferred cross-platform command (Windows, macOS, Linux; Node.js 18+, zero npm dependencies):

```bash
# Render cards 1..8 (or omit --count to auto-detect)
node scripts/render_cards.mjs --post posts/YYYY-MM-DD-<slug> --count 8

# Re-render only specific cards during QA
node scripts/render_cards.mjs --post posts/YYYY-MM-DD-<slug> --cards 2,5,7

# Specify a custom Chrome/Edge/Chromium binary if auto-detection fails
node scripts/render_cards.mjs --post posts/YYYY-MM-DD-<slug> --count 8 --browser "/path/to/chrome"
```

Platform wrappers are also included:
- Windows PowerShell: `scripts/render_cards.ps1`
- macOS / Linux Bash: `scripts/render_cards.sh`

> **Sandbox note**: Headless Chromium/Edge may fail or hang inside strict OS sandboxes. Run the render script outside the sandbox if headless browser launch times out or writes no PNG files.

## Brand Customization

Check for a `brand.json` file at the workspace root (schema in [brand.example.json](brand.example.json)). If absent, use a neutral text brand or the user's stated account name. Never hardcode another organization's logo unless explicitly requested or configured.

## Additional References

- Visual tokens, typography scale, and card layout blueprints: [references/design-system.md](references/design-system.md)
- Pre-delivery visual and copy QA checklist: [references/qa-checklist.md](references/qa-checklist.md)
- Reusable starter HTML template: [templates/paper_card_base.html](templates/paper_card_base.html)
- Brand configuration template: [brand.example.json](brand.example.json)
