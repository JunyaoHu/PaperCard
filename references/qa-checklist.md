# Visual & Copy QA Checklist

Inspect every rendered `output/card_NN.png` using image viewing before delivering the deck.

## 1. Visual & Layout Audit (Per Card)
- [ ] **Dimensions**: Every PNG is `1080 × 1440` (or configured `Width*Scale × Height*Scale`) and non-empty.
- [ ] **Zero clipping or overflow**: No text, chart labels, poster headers, or colophon items are cut off at card edges or inside `.img-box` / `.art-img` containers.
- [ ] **Zero overlapping text**: Corner captions (`.img-cap`), SVG bar numbers, and legends never collide with each other or obscure key visual subjects.
- [ ] **No single-character orphan wraps**: Check every `.sub` subtitle and `.takeaway` bar; tighten phrasing by 1–3 characters if 1–2 orphan characters wrap onto a new line.
- [ ] **Aspect ratio harmony**: Avoid thick ugly letterbox bars or distorted `object-fit: fill` stretching; match container backgrounds to edge colors when using `object-fit: contain`.
- [ ] **Balanced density**: No large dead whitespace gaps; `flex: 1` zones fill the vertical budget cleanly down to the `.colophon`.
- [ ] **Mobile legibility**: Zoom mentally to ~375px phone width; confirm all headlines, labels, and chart numbers remain effortlessly readable.

## 2. Copy & Factuality Audit
- [ ] **Strict third-person voice**: Search HTML and `caption.md` for `我们` / `our` and remove any accidental first-person voice when covering third-party work.
- [ ] **Source fidelity**: Every number, tool count, model name, and author/lab credit matches the actual source material.
- [ ] **Short title limit (≤ 20 chars)**: Verify every candidate title in `caption.md` is strictly **≤ 20 characters** (fits both Xiaohongshu and WeChat image-post title caps without truncation).
- [ ] **Colophon consistency**: Every card has the configured brand on the bottom-left and the original paper/blog/project name on the bottom-right (Card 01 has the swipe prompt).
