# Homepage — IA & Design System Foundations

Source: Figma → Portfolio / Body (node `276:7`)
File: `6LeRNBjW5r78p0BQQEkKUy`
Canvas: `1440 × 2331` (content wrapper `650 × 2330`, padding `24`)

---

## 1. Section IA (top → bottom)

The page is a single centered column (`Wrapper` 650px wide, `p-24`) that stacks the following sections:

| # | Section | Node | Size | Purpose |
|---|---------|------|------|---------|
| 0 | **Header** | `276:39` | 602 × 26 | Fixed 3-col row: name · logo mark · role |
| 1 | **Hero** | `281:34` | 602 × 246 | Bilingual headline (EN + CN) |
| 2 | **Gallery placeholders** (`Frame 11`) | `334:2263` | 602 × 235 | 3-up placeholder tiles (likely rotating hero images / About glimpse) |
| 3 | **Project 01 — Intro** | `290:53` | 602 × 312 | Category chip · title + year · description |
| 4 | **Project 01 — Preview** | `293:76` | 602 × 432 | Full-bleed dashboard mockup card (Subflow) |
| 5 | **Project 02 — Intro** | `293:80` | 602 × 260 | Category chip · client + year range · description |
| 6 | **Project 02 — Gallery** | `293:85` | 602 × 263 | 3-up thumbnail row (AdTactics work) |
| 7 | **Carousel controls** | `326:2221` | 80 × 64 | Prev / next chevron buttons for gallery |
| 8 | **Section 03 — Skills & Tools** | `293:93` | 602 × 368 | Category chip · title · logo row (Figma, Ai, Ps, Ae, Pr, Claude, Codex, Cursor) |
| 9 | **Footer** | `312:572` | 602 × 76 | Email + copyright |

### IA notes
- Rhythm is driven by **`pt-128 pb-32 px-10`** on each "Hero-style" section (`281:34`, `290:53`, `293:80`, `293:93`) — top padding of 128 acts as the section divider instead of explicit rules or backgrounds.
- Sections `01`, `02`, `03` all use a **chip → (title-row → body) → media** pattern, with an outer `gap-32` between the chip and the text group, and an inner `gap-16` between the title-row and the body copy. (Auto-layout nesting confirmed on `357:11` / `357:12`.)
- Project 01 uses a single hero mockup; Project 02 uses a 3-thumbnail carousel; Skills uses an 8-tile logo row. All three are the same underlying "labeled section + media" block.
- Placeholder `Frame 11` sits between the hero and the first labeled project — its role is not yet defined in the Figma (empty grey tiles). Decide before build: About / Featured shots / rotating hero?

---

## 2. Layout & Grid

- **Container:** centered column, `max-width: 650px` (incl. 24px padding → 602px content width).
- **Alignment:** all content is center-aligned within the column; sections use `align-items: start` for text and `align-items: center` for media.
- **Inner section padding:** `px-10` (10px) for text-bearing sections.
- **Section vertical rhythm:** `padding-top: 128px`, `padding-bottom: 32px` on labeled sections.
- **Grid units used:**
  - 2-col + gaps: n/a
  - 3-col gallery: `Frame 11` (gap 10), `Frame 3` project 02 (gap 16)
  - 8-tile logo row: gap 16, `py-32`

---

## 3. Color Foundations

Colors are used inline (no full token library yet). Extracted set:

### Neutrals
| Token | Hex | Usage |
|-------|-----|-------|
| `bg/base` | `#FFFFFF` | Page background |
| `text/primary` | `#2A2A2A` | Headlines (H1/H2) |
| `text/muted` | `#898989` | Body copy, header labels, footer |
| `surface/subtle` | `#F7F7F7` | Placeholder tiles (`Frame 11`) |
| `surface/card` | `#EEEEEE` | Media card backgrounds (dashboard wrap, thumbnails) |
| `border/card` | `#E8E8E8` | Thumbnail card border |
| `border/button` | `#D5D7DA` (Gray/300) | Button border |

### Category chips (badge + border)
| Section | Text | Fill | Border |
|---------|------|------|--------|
| 01 产品设计 | `#0D99FF` | `#E5F4FF` | `#EFF8FF` |
| 02 网页设计 | `#9747FF` | `#F1E5FF` | `#F7F0FF` |
| 03 技能与工具 | `#14AE5C` | `#CFF7D3` | `#F0FFF1` |

### Brand tints on tool tiles
- Claude tile background `#F0EEE5`
- Other tool tiles `#FFFFFF` with rounded 12

### Effects
- `Shadow/xs` — drop shadow `#0A0D120D`, offset `(0, 1)`, blur `2`, spread `0` (used on button `_Button base`)

---

## 4. Typography

Two families, both already used in the current portfolio site:

### Font families
- **Latin display / UI:** `Plus Jakarta Sans` — SemiBold
- **Chinese (primary):** `PingFang SC` — Heavy, Medium

### Type scale (as observed)
| Role | Family / Weight | Size | Line-height | Tracking | Example |
|------|-----------------|------|-------------|----------|---------|
| Display / H1 (EN hero) | Plus Jakarta Sans SemiBold | 40 | normal | −1.2px (−0.03em) | "From Design to live." |
| Hero subtitle (CN) | PingFang SC Heavy | 20 | 20 | 0 | "从体验设计到产品落地" |
| Section title L (H2) | PingFang SC Heavy | 20 | 20 | 0 | "Subflow／AI 字幕编辑工具", "图像、视频多维能力" |
| Section title M | PingFang SC Heavy | 18 | 18 | −0.54px (−0.03em) | "AdTactics Marketing…" |
| Body | PingFang SC Medium | 12 | 20 | 0 | Project description (updated from 14/24) |
| Caption / meta | PingFang SC Medium | 14 | 16 | 0 | Header labels (蔡言, UXUI设计师) |
| Meta small | PingFang SC Medium | 11 | 20 | 0 | Year, `"个人项目  2026"` (double space) |
| Chip label | PingFang SC Heavy | 12 | 12 | 0 | "01 产品设计" |
| Footer | PingFang SC Medium | 12 | 18 | 0 | Email, copyright |

### Notes
- Emphasis inside a heading is done by desaturating a run to `#898989` (see "图像、**视频**多维能力").
- Hero pairs an EN wordmark line with a CN tagline directly beneath — this pattern likely repeats site-wide.

---

## 5. Radius, Spacing, Sizing

### Radius
| Token | Value | Applied to |
|-------|-------|------------|
| `radius/sm` | 4 | Inner image rounding on cards |
| `radius/md` | 6 | Button base, secondary thumbnail cards |
| `radius/lg` | 8 | Placeholder tiles, primary thumbnail card, media wrapper |
| `radius/pill` | 99 | Category chips |
| `radius/tile` | 12 | Tool logo tiles (Claude/Codex/Cursor) |

### Spacing (px, from Figma auto-layout)
Used spacing atoms: `2, 6, 8, 10, 12, 16, 24, 32, 64, 128`
- Micro (chips, header items): 2, 6
- Card padding: 8
- Section inner padding-x: 10
- Text-group inner gap (title-row → body): 16
- Section chip → text-group gap: 32
- Wrapper padding: 24
- Section padding-y (bottom): 32
- Footer padding-top: 64 (updated from 32)
- Section padding-y (top / rhythm): 128

### Fixed sizes
- Wrapper: `650px`
- Button (icon): `32 × 32`, icon slot `18 × 18`, padding `8`
- Chip: `px-10 py-6`
- Tool tile: `64 × 64`
- Logo mark: `64 × 34` (updated from `48 × 24`)

---

## 6. Components (candidate primitives)

Reusable pieces to lift into the codebase:

1. **`SectionLabel`** (chip) — pill, 3 color variants (blue / purple / green), text `12/Heavy`, `px-10 py-6`, radius 99.
2. **`SectionHeader`** — layout: chip · **text-group** (title-row + body copy nested with `gap-16`) · media. Outer `gap-32` between chip and text-group. Handles all three project blocks + skills.
3. **`MediaCard`** — grey wrapper (`bg #EEE`, `p-8`, radius 6/8) around an image with inner `radius-4`. Two variants: single hero media, 3-up thumbnail grid.
4. **`Carousel`** — 3-up card row + prev/next `IconButton`s below (32×32, border `#D5D7DA`, radius 6, shadow xs).
5. **`ToolTile`** — 64×64 rounded-12 tile; accepts image or SVG; some tiles have background tint.
6. **`Header`** — three cells: name (left), logo mark (center), role (right); center element wins vertical alignment.
7. **`Footer`** — centered stacked email + copyright, `pt-32`, gap 8.
8. **`Hero`** — EN headline + CN subtitle, centered, `pt-128 pb-32`.

---

## 7. Assets referenced

- Logo mark (Union SVG) — `48 × 24`
- Dashboard mockup — `Dashboard - Home (4) 1` (Project 01 preview, 1440×1024 aspect)
- 3 × `thumbnail_Sopu 1` — AdTactics thumbnails (~167:237 aspect)
- Tool icons — Figma, Ai, Ps, Ae, Pr (Adobe raster), plus Claude / Codex / Cursor tiles (64×64)

---

## 8. Open questions before rebuild

- **`Frame 11` (3 placeholder tiles)** — what goes here? Featured stills, About preview, or animated hero?
- **Carousel prev/next** — sit under Project 02 only; should Project 01 also become swipeable, or stay a single hero?
- **Only 3 category chips** — plan for a section 04? (e.g. "Contact / Now / Writing")
- **Header center logo** — is it clickable / home-link, or purely decorative?
- **Design tokens** — colors are ad-hoc in this frame; worth codifying the palette above (neutrals + 3 chip families) as CSS vars before rebuild.
- **Type tokens** — scale is consistent but only weakly named; recommend committing the table in §4 as the source of truth.
