# OffCourse — Design System
*Status: v1.0 — locked. Palette: "Paper & Ink." Wordmark: Option B (primary), Option C flavor (compact contexts).*

## 1. Color tokens

Same variable names as the existing shadcn `theme.css` — swap values only, so all existing components keep working without touching component code.

### Light mode (default)

| Token | Value | Use |
|---|---|---|
| `--background` | `#FBF3E9` | App background — warm paper, never pure white |
| `--foreground` | `#4A3423` | Primary text — warm ink brown, never pure black |
| `--card` | `#FFFCF6` | Slightly lifted surface for cards/panels |
| `--primary` | `#C05A2C` | Terracotta — CTAs, active states, key accents |
| `--primary-foreground` | `#FFFCF6` | Text/icons on primary |
| `--secondary` | `#3D5A73` | Muted academic blue — secondary actions, links, badges |
| `--secondary-foreground` | `#FFFCF6` | Text/icons on secondary |
| `--muted` | `#F0E4D2` | Subtle backgrounds — hover states, disabled fields |
| `--muted-foreground` | `#8A7458` | Secondary/caption text |
| `--border` | `#E6D8C5` | Dividers, input borders |
| `--destructive` | `#B4432A` | Errors — warm brick red, not sharp/alarm red |
| `--success` | `#5C7A4F` | Correct-answer/completed states — muted sage |

### Dark mode (first-class)

| Token | Value | Use |
|---|---|---|
| `--background` | `#2B211A` | Warm espresso-brown — never cold near-black or blue-black |
| `--foreground` | `#F0DCC5` | Warm cream text |
| `--card` | `#352A21` | Lifted surface |
| `--primary` | `#E0824F` | Lifted terracotta — brighter for dark-mode contrast |
| `--primary-foreground` | `#2B211A` | Text/icons on primary |
| `--secondary` | `#7B9BB5` | Soft slate blue |
| `--secondary-foreground` | `#2B211A` | Text/icons on secondary |
| `--muted` | `#3D3226` | — |
| `--muted-foreground` | `#C4AC8F` | — |
| `--border` | `#4A3D30` | — |
| `--destructive` | `#D9765A` | — |
| `--success` | `#8AA876` | — |

**Rule:** verify every accent color passes WCAG AA against its own background and `--background` before shipping — run an actual contrast check when implementing, don't eyeball it.

### Chart/data colors

5-color warm-family set for quiz score charts, progress rings, mind map node types — stays in-family, never jumps to cold colors:
`#C05A2C` (terracotta) · `#DE8A2A` (amber) · `#3D5A73` (slate blue) · `#8A7458` (warm gray) · `#5C7A4F` (sage)
*(Dark mode: `#E0824F`, `#F0A64A`, `#7B9BB5`, `#C4AC8F`, `#8AA876`)*

## 2. Wordmark

**Primary lockup** (headers, landing/about, splash, onboarding):
- Font: **Sora**, weight 700, letter-spacing -0.02em
- Treatment: split-color — "Off" in `--foreground` (ink), "Course" in `--primary` (terracotta)
- Never re-color per-screen — this exact two-color split is the lockup, not a template to reskin

**Compact lockup** (favicon seed, loading states, tight sidebar corners, tray icon fallback):
- Font: **Sora**, weight 700
- Treatment: all-lowercase `offcourse`, single ink color, no split — borrows Option C's softer, friendlier register for small/incidental placements where the split-color emphasis reads as visual noise at small sizes

**Rules:**
- No standalone icon/symbol yet — don't invent one to "complete" a logo. If the product genuinely needs a small square glyph (app icon, favicon), derive it from the wordmark's typography (e.g. a monogram or the primary/secondary color pairing as a flat field) rather than introducing new iconography — see Doc 1 Step 5.
- Minimum clear space around the wordmark: the height of the cap-height of "O" on all sides.
- Never stretch, skew, add drop shadows, or apply gradients to the wordmark.

## 3. Typography (UI)

- **Typeface**: Sora, everywhere — UI and wordmark share one family so the brand feels consistent, not "logo font vs. app font."
- **Scale** (rem, 16px base):

  | Role | Size | Weight |
  |---|---|---|
  | Display (empty states, onboarding) | 2rem / 32px | 700 |
  | H1 (page titles) | 1.5rem / 24px | 700 |
  | H2 (section headers) | 1.125rem / 18px | 600 |
  | Body | 0.9375rem / 15px | 400–500 |
  | Caption/meta | 0.8125rem / 13px | 400 |

- **Line height**: 1.5 body, 1.2 headings.
- No decorative/script fonts anywhere in UI — warmth comes from color and spacing, not cursive type.

## 4. Spacing, radius, elevation

- **Spacing scale**: 4px base unit (4/8/12/16/24/32/48/64).
- **Radius**: `--radius: 0.75rem` (12px) for cards/inputs, `1rem`+ for hero/feature elements, full-round only for avatars/badges/pills — soft but not childish.
- **Elevation**: warm-tinted shadows, e.g. `0 2px 8px rgba(74, 52, 35, 0.08)` in light mode (derive shadow color from `--foreground`, not pure black) — avoid the "floating glass card on white" generic-SaaS look.

## 5. Iconography

- lucide-react, consistent stroke width (1.5–2px), no mixing filled/outlined styles.
- Prefer the more human icon choice where there's ambiguity (e.g. a pencil/spark over a gear where context allows) — icons should feel like notebook margin annotations, not enterprise glyphs.

## 6. Component principles

- **Cards over tables** — course/notebook lists, quiz results, flashcard decks default to warm bordered cards, never dense data-grid tables.
- **Generous, grouped whitespace** — not vast empty canvases, not cluttered density. Breathing room within groups.
- **Progress gets visual weight** — read/unread material, quiz completion, study progress shown via subtle progress rings/bars (chart palette), not buried in settings.
- **Empty states are a brand moment** — every empty state reinforces "chill friend" voice; see `docs/brand/VOICE_COPY_GUIDE.md` for exact copy, never "No data available."
- **Dark mode designed together with light mode**, every component, every time — not auto-inverted after the fact.
