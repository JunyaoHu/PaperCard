# Design System & Card Blueprints

This reference defines the warm paper editorial visual system optimized for 375px mobile portrait screens across Xiaohongshu (RedNote), WeChat Official Account image posts (图片消息), X, and LinkedIn carousels.

## Color Tokens

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas ground | `--bg-paper` | `#FAF9F6` | Full card background (including cover) |
| Card surface | `--bg-card` | `#FFFFFF` | Content boxes, chart panels, image frames |
| Callout tint | `--bg-callout` | `#EFECE6` | `TL;DR` and bottom `.takeaway` bars |
| Primary ink | `--ink-primary` | `#141413` | Headlines, key labels, strong text |
| Secondary ink | `--ink-secondary` | `#4A4742` | Subtitles, body copy, captions |
| Muted ink | `--ink-muted` | `#6B665F` | Topbar metadata, colophon, axis ticks |
| Hairline border | `--border-soft` | `#E5E2DC` | Card borders, topbar/colophon dividers |
| Primary accent | `--accent-primary` | `#1B6B4A` | Method, code, architecture, `TL;DR` border |
| Secondary accent | `--accent-secondary` | `#C45D28` | Baselines, contrasts, future directions |

## Typography Scale (540×720 Logical Viewport)

- **Font stack**: `"PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`
- **Monospace stack**: `"Cascadia Mono", "Consolas", ui-monospace, monospace` (`font-variant-numeric: tabular-nums`)
- **Cover headline**: `30–33px`, weight `800`, line-height `1.2`, letter-spacing `-0.3px`
- **Inner card headline**: `25–27px`, weight `800`, line-height `1.22`
- **Subtitle (`.sub`)**: `14px`, line-height `1.46` — keep to **1 clean line** (~30–34 CJK chars) whenever possible to avoid single-character orphan wraps.
- **Body / Takeaway / Card titles**: `12.5–14.5px`, line-height `1.42–1.50`
- **SVG chart labels**: `12–14px` (never smaller than `11px`)
- **Topbar & Colophon**: `11–12px`

## Standard Layout Blueprints

### 1. Cover Card (Card 01)
1. `.topbar`: Venue/org/category on left, `01 / NN` monospace on right.
2. `.head-block`: Eyebrow (`12px`, bold primary accent) + 2-line cover headline (`31–33px`) + 1–2 line objective subtitle.
3. `TL;DR` box: `#EFECE6` ground with `4px` left border in `#1B6B4A`, 2 lines max.
4. Hero visual (`flex: 1; min-height: 0`): 2×2 grid of real source figures with crisp dark corner badges (`.img-cap`), or a single high-impact teaser figure.
5. `.colophon`: Brand mark on left, `左滑查看 N 张解读 →` on right.

### 2. Mechanism / Before-After Pipeline Card
1. `.topbar` + `.head-block`
2. 3- or 4-step horizontal flow strip (`1fr auto 1fr ...`) in a `#FFFFFF` card.
3. Side-by-side real visual evolution (`Draft -> Final`, `Before -> After`, or `Method A vs Method B`) in a `flex: 1` container.
4. Two side-by-side explanation cards (`grid-template-columns: 1fr 1fr`) or takeaway strip.
5. `.colophon`

### 3. Gallery / Showcase Grid Card (2×2 or 2×3)
- For 16:9 landscape artworks/figures, a **2 columns × 3 rows** grid (`flex: 1; min-height: 0`) produces cells near `1.65–1.80` aspect ratio — matching 16:9 with minimal cropping.
- **Important**: For figures containing edge-aligned typography (charts, posters, blueprints, maps, UI screenshots), use `object-fit: contain` with a background color matched to the image edge so labels are never clipped.

### 4. Quantitative Chart Card
- Hand-craft clean inline SVG bar charts, grouped comparisons, or line plots inside `.box` with explicit `viewBox` and `width="100%"`.
- All numbers must come verbatim from the paper/blog/repo.
- Pair charts with a 4-column stat strip or bottom `.takeaway` bar.

### 5. UI / Interactive Tool Card
- Frame real UI screenshots at their natural aspect ratio (`object-fit: contain`) inside a clean `#FFFFFF` bordered bezel.
- Place a 2×2 feature grid (`flex: 1`) directly beneath the screenshot.

### 6. Synthesis & Outlook Card (Final Card)
- **Upper card**: `KEY INSIGHTS · 核心洞察` — 3 numbered takeaways (`01`, `02`, `03`) separated by hairline dividers.
- **Lower grid (`flex: 1`)**: `FUTURE DIRECTIONS · 未来研究方向` — 2×2 grid of numbered cards (`01`–`04`) accented with `#C45D28`.
- **Source line**: Compact monospace URL above `.colophon`.
