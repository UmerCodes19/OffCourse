# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary User**: University students (initially Bahria University students; architected to generalize across any university/LMS).
- **Core User Situations**:
  1. **11pm Exam Panic**: Needs fast, competent, judgment-free answers, synthesized study guides, and instant practice quizzes from messy lecture slides and past papers.
  2. **Sunday Calm Planning**: Needs organized, in-control syllabus management, categorized course material, and long-term retention flashcards.

## Product Purpose

OffCourse is a privacy-first, local-first desktop study companion (Electron app) designed as a **digital study journal that happens to have extremely powerful AI — not an AI chatbot that happens to be used for studying**. It relieves academic stress by transforming disorganized course slides, PDFs, notes, and past papers into structured study materials: cited Q&A, active-recall quizzes, spaced-repetition Anki flashcard decks, and visual mind maps.

## Positioning

- **Privacy-First & Local-First**: Zero-lock-in local execution powered by local LLM/embedding runtimes (e.g. Ollama, Qwen, DeepSeek) alongside cloud provider options. Full local vector search (SQLite-vec).
- **Study Journal Metaphor**: Built around tangible, focused learning surfaces (notebooks, margin annotations, physical study decks) rather than sterile corporate SaaS dashboards or generic AI conversational chat wrappers.
- **Stress-Reduction Product First**: Every screen and interaction is optimized to reduce cognitive load and communicate: *"Okay. This is manageable."*

## Operating Context

- **Desktop-Native Electron Application**: Runs cross-platform on Windows, macOS, and Linux.
- **Course Artifacts**: Ingests PDF slide decks, Word documents, text notes, pasted syllabus content, and external URLs.
- **Three-Panel Study Workspace**:
  - **Left**: Sources & Materials (Knowledge Base & ingestion).
  - **Center**: Active Inquiry / Context Chat (Cited Q&A, synthesis).
  - **Right**: Creative Space / Studio (Mind Maps, Quizzes, Flashcards, Note Editor).

## Capabilities and Constraints

- **Document Ingestion & Parsing**: PDF, DOCX, TXT, Markdown, URL scraping with client-side chunking and vector embedding.
- **Cited Q&A**: Semantic vector search with exact source citation and chunk highlight reference.
- **Studio Generators**:
  - Structured interactive multiple-choice & short-answer Quizzes.
  - Interactive SVG/Canvas Mind Maps (Xyflow/Dagre).
  - Spaced-repetition flashcards with `.apkg` Anki export.
  - Markdown rich-text note editor (TipTap).
- **Dual Inference Engine**: Works fully offline with local models as well as with API-keyed cloud providers.
- **Internationalization**: Full i18n support (English `en-US` default, Simplified Chinese `zh-CN`).

## Brand Commitments

- **Name**: OffCourse ("Whatever the coursework, of course" / learning beyond the formal syllabus).
- **Voice**: The chill, competent friend at 1am — direct, warm, no fluff, short sentences, contractions always, acknowledging pressure without dwelling on it. No corporate jargon or forced AI enthusiasm.
- **Visual Identity**: "Paper & Ink" theme — terracotta primary (`#C05A2C`), muted academic blue secondary (`#3D5A73`), warm paper background (`#FBF3E9`), warm ink text (`#4A3423`), and dark-mode espresso (`#2B211A`).
- **Typography**: Sora sans-serif across all UI and wordmark elements.
- **Wordmark**: Split-color lockup — "Off" in ink brown, "Course" in terracotta.

## Evidence on Hand

- **Brand & Design Truth**:
  - `docs/brand/BRAND_PHILOSOPHY.md` (Product thesis, brand mood, emotional journey).
  - `docs/brand/DESIGN_SYSTEM.md` (Locked tokens, color palette, typography scale, component rules).
  - `docs/brand/VOICE_COPY_GUIDE.md` (Exact microcopy rules and situational copy examples).
- **Core Implementation Codebase**:
  - `src/renderer/src` (React 19, Tailwind CSS v4, Lucide icons, Radix UI primitives).

## Product Principles

1. **Digital Study Journal First**: If a design or feature makes OffCourse look or feel like a generic AI chatbot wrapper, it is wrong.
2. **Stress Reduction over Feature Clutter**: Interface density must never overwhelm; give students immediate clarity and a sense of calm control.
3. **Toolbox Over Infinite List**: Generative tools (quizzes, flashcards, mind maps) must be distinct, colorful, and instantly discoverable, not buried in menus.
4. **Local Sovereignty**: Student notes and course materials belong to the student; local-first workflows must be first-class citizens.

## Accessibility & Inclusion

- Light mode is default; dark mode is first-class (designed together, warm espresso instead of sterile black).
- WCAG AA contrast standard (4.5:1 minimum) across all text and interactive color tokens.
- Fully operable via keyboard navigation and standard platform shortcuts.
