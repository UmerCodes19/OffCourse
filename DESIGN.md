---
name: OffCourse
description: Help, whenever you actually need it — a digital study journal that turns course material into clear answers, quizzes, and flashcards.
colors:
  primary: "#C05A2C"
  primary-foreground: "#FFFCF6"
  secondary: "#3D5A73"
  secondary-foreground: "#FFFCF6"
  neutral-bg: "#FBF3E9"
  neutral-fg: "#4A3423"
  card: "#FFFCF6"
  muted: "#F0E4D2"
  muted-fg: "#8A7458"
  border: "#E6D8C5"
  destructive: "#B4432A"
  success: "#5C7A4F"
  chart-1: "#C05A2C"
  chart-2: "#DE8A2A"
  chart-3: "#3D5A73"
  chart-4: "#8A7458"
  chart-5: "#5C7A4F"
  dark-bg: "#2B211A"
  dark-fg: "#F0DCC5"
  dark-card: "#352A21"
  dark-primary: "#E0824F"
  dark-secondary: "#7B9BB5"
  dark-border: "#4A3D30"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sora, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Sora, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "normal"
  body:
    fontFamily: "Sora, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Sora, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card-surface:
    backgroundColor: "{colors.card}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.lg}"
    padding: "20px"
  input-field:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  studio-chip-quiz:
    backgroundColor: "{colors.card}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.lg}"
    padding: "16px"
  studio-chip-mindmap:
    backgroundColor: "{colors.card}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.lg}"
    padding: "16px"
  studio-chip-anki:
    backgroundColor: "{colors.card}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: OffCourse

## Overview

**Creative North Star: "The Digital Study Journal"**

OffCourse is a digital study journal that happens to have extremely powerful AI — not an AI chatbot that happens to be used for studying. When a student opens OffCourse at 11pm in the middle of exam panic or on Sunday morning for structured planning, the interface must immediately communicate: *"Okay. This is manageable."*

Personality is expressed through high-craft tactile details: warm paper backgrounds, rich ink typography, warm terracotta accents, and physical study-journal metaphors (margin annotations, categorized study decks, tangible notebook grids). The design deliberately rejects the cold, sterile aesthetic of corporate SaaS dashboards and the ephemeral, conversational clichés of generic AI chatbot wrappers.

**Key Characteristics:**
- **Paper & Ink Atmosphere**: Warm cream/paper surfaces (`#FBF3E9`), dark espresso dark-mode (`#2B211A`), and warm ink typography (`#4A3423`) replace clinical white and cold blue-black.
- **Expressive 2-Column Studio Toolbox**: Generative capabilities (Quizzes, Mind Maps, Anki Flashcards, Notes) are showcased as distinct, color-coded creation tiles inspired by NotebookLM Studio, not buried in unlabelled header icons.
- **Active Study Launchpads**: Empty states are transformed from isolated, centered modal cards into rich, inviting launchpads equipped with drop zones, starter course templates, and reassuring guidance.
- **Calm, Reassuring Micro-Motion**: Smooth panel spring transitions, tactile hover lifts, and stage-by-stage progressive loading feedback ("Reading through it now...").

---

## Colors

The palette character is grounded in the warm, tactile dignity of physical study journals and academic archives: earthy terracotta, rich slate blue, amber, sage, and warm paper/ink neutrals.

### Primary
- **Terracotta Ink** (`#C05A2C` / Dark mode: `#E0824F`): Key call-to-action buttons, active navigation states, primary focus rings, and wordmark emphasis ("Course"). Conveys warmth, energy, and human intent.

### Secondary
- **Muted Academic Blue** (`#3D5A73` / Dark mode: `#7B9BB5`): Secondary actions, citation badges, source metadata, and document type indicators. Adds academic credibility and grounded structure.

### Neutral
- **Warm Paper Background** (`#FBF3E9` / Dark mode: `#2B211A`): The fundamental canvas surface. Never pure white `#FFFFFF` or sterile gray.
- **Warm Card Surface** (`#FFFCF6` / Dark mode: `#352A21`): Lifted surface for workspace panels, note sheets, and studio tool tiles.
- **Deep Ink Foreground** (`#4A3423` / Dark mode: `#F0DCC5`): High-contrast primary reading text with warm brown undertones, never pure black `#000000`.
- **Muted Warmth** (`#F0E4D2` / Dark mode: `#3D3226`): Subdued container backgrounds, input fills, and disabled states.
- **Muted Foreground** (`#8A7458` / Dark mode: `#C4AC8F`): Secondary metadata, timestamps, word counts, and placeholder text.
- **Border / Rule** (`#E6D8C5` / Dark mode: `#4A3D30`): Crisp, delicate dividers and card boundaries.

### Semantic & Chart/Studio Accents
- **Destructive Brick Red** (`#B4432A` / Dark mode: `#D9765A`): Error states, delete confirmations, and missed quiz questions. Warm brick tone, not alarm red.
- **Sage Success** (`#5C7A4F` / Dark mode: `#8AA876`): Correct quiz answers, completed milestones, and local model indicators.
- **Amber Quiz Accent** (`#DE8A2A` / Dark mode: `#F0A64A`): Dedicated accent badge for active-recall quizzes.
- **Slate Anki Accent** (`#3D5A73` / Dark mode: `#7B9BB5`): Dedicated accent badge for flashcards and spaced-repetition decks.

### Named Rules
**The Paper & Ink Rule.** Pure white (`#FFFFFF`) and pure black (`#000000`) are strictly banned from UI canvases and text. All surfaces must carry warm paper undertones; all text must carry warm ink tones.  
**The Anti-Neon Rule.** Saturated purple, cyan, electric blue, and neon green are prohibited. All generative features express their state through the warm 5-color chart family.

---

## Typography

**Display & UI Font:** Sora (sans-serif, humanist geometry, wide aperture, high legibility).  
**Serif Reading Accent:** Lora (serif, reserved for long-form study document reading views).  
**Monospace:** Fira Code (code blocks and formula snippets).

**Character:** Sora provides a clean, modern, and friendly voice with optical precision. It feels smart without being pedantic, highly legible even in dense 3-panel study layouts.

### Hierarchy
- **Display** (700 weight, `2rem / 32px`, line-height 1.2, letter-spacing -0.02em): Empty state headlines, splash titles, major onboarding prompts.
- **Headline (H1)** (700 weight, `1.5rem / 24px`, line-height 1.25, letter-spacing -0.01em): Course view titles, modal headers, major section anchors.
- **Title (H2)** (600 weight, `1.125rem / 18px`, line-height 1.3): Panel headers, studio tool titles, quiz question headers.
- **Body** (400–500 weight, `0.9375rem / 15px`, line-height 1.5): Chat messages, note body content, document extracts (max line length 65–75ch).
- **Label / Meta** (500 weight, `0.8125rem / 13px`, line-height 1.4, letter-spacing 0.01em): Tool badges, citation tags, timestamps, secondary captions.

### Named Rules
**The Single-Family Rule.** UI and wordmark share Sora across all weights. Never introduce a disconnected second sans-serif for headers.  
**The Chill Friend Cadence.** Short sentences, mandatory contractions ("You'll", "That's"), and direct reassurance. Acknowledge pressure in one sentence, then provide the tool to solve it.

---

## Layout

OffCourse utilizes a responsive, high-efficiency 3-panel study workspace layout that organizes cognitive load from input to output:

1. **Left Panel: Sources & Materials** (Fixed `280px`–`320px` width, collapsible):
   - Course title & document count banner.
   - 1-click import toolbar (`+` menu: PDF Upload, URL, Paste, Note).
   - Ingested document list with citation indexing status and persistent provider status footer.
2. **Center Panel: Active Inquiry & Context** (Flexible `1fr`, min width `480px`):
   - Top course navigation bar with collapsible panel triggers.
   - Cited Q&A message stream with collapsible reference source pills.
   - Pinned bottom margin-annotation input container with model selector and send trigger.
3. **Right Panel: Creative Space / Studio** (Fixed `320px`–`380px` width, collapsible):
   - **Top / Idle State**: Prominent 2-column Studio Grid featuring 4 generation tool tiles:
     - 🗂️ **Quizzes** (Amber chip / active recall).
     - 🧠 **Mind Maps** (Terracotta chip / visual hierarchy).
     - 📑 **Anki Decks** (Slate blue chip / flashcards & export).
     - 📝 **Notes** (Sage chip / rich-text note editor).
   - **Lower / Content State**: Reorderable list of created studio artifacts, with instant click-to-open and full inline preview.

### Named Rules
**The Studio Grid Rule.** The Creative Space must never be an unlabelled list or a blank note sheet. Generation capabilities must be presented as a visually distinct 2-column toolbox with dedicated colored badge icons.  
**The Canvas Launchpad Rule.** Empty states must never be single isolated boxes floating in a desert. They must occupy the canvas as active launchpads with drop zones, quick-start sample courses, and starter questions.

---

## Elevation & Depth

OffCourse avoids generic SaaS "floating glass on pure white" in favor of tactile paper layering and warm-tinted elevation.

- **Tonal Layering**: Depth is primarily established by tonal contrast: `--background` (`#FBF3E9`) sits beneath `--card` (`#FFFCF6`), separated by crisp `--border` (`#E6D8C5`).
- **Warm Ink Elevation**: When cards or dropdowns lift on hover or active state, shadows use warm ink tones rather than cold black:
  - **Rest**: `0 1px 3px rgba(74, 52, 35, 0.04)`
  - **Card Default**: `0 2px 8px rgba(74, 52, 35, 0.08)`
  - **Floating Panel / Popover**: `0 8px 24px rgba(74, 52, 35, 0.12), 0 2px 6px rgba(74, 52, 35, 0.06)`

### Named Rules
**The Warm-Ink Shadow Rule.** Pure black box shadows (`rgba(0,0,0,...)`) are prohibited. All elevation shadows must be derived from the warm foreground ink color.

---

## Shapes

- **Radius Scale**:
  - `sm` (`6px`): Citation tags, small icon buttons, inline code blocks.
  - `md` (`12px` / `0.75rem`): Interactive buttons, inputs, message cards, dropdown menus.
  - `lg` (`16px` / `1rem`): Workspace panels, studio tool tiles, empty-state launchpad containers.
  - `full` (`9999px`): Status pills, avatar chips, round action triggers.
- **Form Integrity**: Soft, approachable geometry without appearing cartoonish. Borders are hairline (`1px solid var(--border)`).

---

## Components

### 1. Studio Generation Cards (Creative Space)
- **Structure**: 2-column grid container.
- **Visuals**: Lifted card surface (`--card`), rounded 16px, subtle warm border.
- **Tool Chips**:
  - **Quiz Tile**: Amber icon chip (`#DE8A2A`), title "Practice Quiz", description "Test active recall from your slides".
  - **Mind Map Tile**: Terracotta icon chip (`#C05A2C`), title "Mind Map", description "Explore visual concept hierarchy".
  - **Anki Tile**: Slate blue icon chip (`#3D5A73`), title "Flashcards", description "Export spaced-repetition deck".
  - **Note Tile**: Sage icon chip (`#5C7A4F`), title "Study Note", description "Write summary or synthesis".
- **Hover/Active**: Lifts by `-2px` with warm-ink shadow and border accent shift.

### 2. Buttons
- **Primary Button**: Background `--primary` (`#C05A2C`), text `--primary-foreground` (`#FFFCF6`), radius `12px`, padding `10px 20px`. Hover: `filter: brightness(1.05); transform: translateY(-1px);`.
- **Secondary Button**: Background `--secondary` (`#3D5A73`), text `--secondary-foreground` (`#FFFCF6`), radius `12px`, padding `10px 20px`.
- **Ghost / Icon Button**: Transparent background, text `--foreground`, hover: background `--muted`.

### 3. Active Empty-State Launchpads
- **Home Launchpad**: Left side displays reassuring message + "Drop slides here or create course"; right side offers 1-click "Try with Demo Course: CS101" to instantly demonstrate quizzes and mind maps.
- **Chat Launchpad**: Warm inquiry heading ("What do you need to understand right now?"), accompanied by 3 contextual starter prompt pills ("Summarize key topics", "Generate practice quiz", "Explain main formulas").
- **Sources Launchpad**: Dedicated dashed drag-and-drop zone with clear filetype badges (PDF, DOCX, TXT).

### 4. Wordmark Lockup
- **Primary**: "Off" in ink brown (`--foreground`), "Course" in terracotta (`--primary`), Sora Bold 700.
- **Compact**: All-lowercase `offcourse` in single ink color for small window headers and tray indicators.

---

## Do's and Don'ts

### Do:
- **Do** treat OffCourse as a physical study journal augmented by AI; keep surfaces warm, tactile, and structured.
- **Do** present the Creative Space as a prominent 2-column generation toolbox with distinct color-coded chips.
- **Do** use exact voice copy from `docs/brand/VOICE_COPY_GUIDE.md` across all empty states, toasts, and loading messages.
- **Do** verify WCAG AA contrast (4.5:1 minimum) in both light mode and dark mode for every text and badge color.
- **Do** use warm ink shadows (`rgba(74, 52, 35, 0.08)`) and warm paper backgrounds (`#FBF3E9` / `#2B211A`).

### Don't:
- **Don't** use sparkle (`Sparkles`) or magic-wand icons anywhere in the application; use study-native motifs (`PenLine`, `BookOpenCheck`, `MessageSquareDashed`).
- **Don't** create single small centered modal cards floating in a vast empty screen for empty states.
- **Don't** bury studio generation triggers into tiny monochrome icon buttons in header bars.
- **Don't** use pure black (`#000000`) or pure white (`#FFFFFF`) for background surfaces or body text.
- **Don't** introduce generic SaaS cards-inside-cards or dense spreadsheet tables.
