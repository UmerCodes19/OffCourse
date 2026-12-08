<div align="center">
  <img src="resources/wordmark.svg" alt="OffCourse" width="260" />
  <p><strong>A local-first digital study journal that turns course material into cited answers, quizzes, mind maps, and Anki flashcards.</strong></p>
  <p>Electron 39 &middot; React 19 &middot; TypeScript &middot; SQLite-vec &middot; GPL-3.0</p>
</div>

---

## Overview

OffCourse is a cross-platform desktop study companion designed as a **digital study journal** rather than a generic AI chat wrapper. Built for high-pressure exam preparation and calm Sunday syllabus planning alike, it organizes messy lecture slides, PDFs, notes, and web readings into a focused three-panel workspace:

1. **Sources & Materials** — Ingest documents and web articles into local notebooks with automatic chunking and vector indexing.
2. **Active Inquiry** — Ask questions against your course materials and receive answers grounded in source citations.
3. **Studio** — Generate interactive quizzes, visual mind maps, spaced-repetition Anki flashcard decks (`.apkg`), and structured Markdown notes.

All notebooks, embeddings, and study artifacts live locally on your machine. You can run inference completely offline with **Ollama** or connect your own API keys for cloud and OpenAI-compatible providers.

---

## Key Capabilities

- **Multi-Format Document Ingestion** — Parses PDF (`pdfjs-dist`), Word (`mammoth`), PowerPoint/Office (`officeparser`), Markdown/text, and web URLs (`@mozilla/readability`, `cheerio`, `turndown`) via `FileParserService` and `ChunkingService`.
- **Local Vector Search & Cited Q&A** — Stores chunks and embeddings locally in SQLite (`better-sqlite3` + `sqlite-vec` with WAL mode) managed through Drizzle ORM.
- **Dedicated Studio Windows**:
  - **Quizzes** (`quizWindow`) — Interactive multiple-choice and short-answer practice generated from notebook sources.
  - **Mind Maps** (`mindMapWindow`) — Interactive node-graph visualization powered by `@xyflow/react` and `@dagrejs/dagre`.
  - **Anki Flashcards** (`ankiWindow`) — Spaced-repetition card generation with `.apkg` deck export (`anki-apkg-export`).
  - **Rich-Text Notes** — Markdown-capable editor built on TipTap (`@tiptap/react`) with KaTeX math (`rehype-katex`) and syntax highlighting (`rehype-highlight`).
- **Flexible AI Providers** — Unified `ProviderManager` supporting Chat, Embedding, and Rerank capabilities across **Ollama**, **DeepSeek**, **OpenAI**, **Qwen**, **Kimi**, **SiliconFlow**, **Zhipu**, and custom OpenAI-compatible endpoints.
- **Encrypted Credential Storage** — Provider API keys and configuration are persisted locally using Electron `safeStorage` and `electron-store`—no `.env` file is required to run the app.
- **Internationalization** — Built-in `i18next` support for English (`en-US`) and Simplified Chinese (`zh-CN`).

---

## Architecture

OffCourse follows Electron's process-isolated architecture: a TypeScript main process handles SQLite/vector persistence, document parsing, and AI provider calls, exposing typed IPC channels through `preload` to a React 19 + Zustand renderer.

```mermaid
flowchart LR
    subgraph Renderer["Renderer Process (React 19 + Zustand)"]
        UI["3-Panel Workspace & Studio UI"]
        Windows["Main / Quiz / MindMap / Anki Windows"]
    end

    subgraph Preload["Preload Bridge"]
        IPC["Context-Isolated IPC API"]
    end

    subgraph Main["Main Process (Electron)"]
        Handlers["IPC Handlers (src/main/ipc)"]
        Knowledge["KnowledgeService & FileParserService"]
        Studio["Quiz / MindMap / AnkiCard Services"]
        Providers["ProviderManager (AI SDK)"]
        DB["Drizzle ORM + better-sqlite3 + sqlite-vec"]
        Sec["safeStorage + electron-store"]
    end

    UI <--> IPC
    Windows <--> IPC
    IPC <--> Handlers
    Handlers --> Knowledge
    Handlers --> Studio
    Handlers --> Providers
    Knowledge --> DB
    Studio --> Providers
    Providers --> Sec
```

### Project Structure

```text
OffCourse/
├── docs/brand/           # Brand philosophy, design system tokens, and voice guide
├── resources/            # App icons and wordmark (SVG/PNG)
├── scripts/              # Build and utility scripts
├── src/
│   ├── main/
│   │   ├── config/       # Settings, provider config, and safeStorage encryption
│   │   ├── db/           # Drizzle schema, SQLite connection, and SQL migrations
│   │   ├── ipc/          # Domain-scoped IPC handlers (chat, knowledge, quiz, mindmap, anki)
│   │   ├── providers/    # Provider registry and AI SDK capability adapters
│   │   ├── services/     # Loaders (PDF/DOCX/PPT/MD/Web), chunking, RAG, exporters
│   │   ├── vectorstore/  # SQLiteVectorStore (sqlite-vec)
│   │   └── windows/      # Main and Studio BrowserWindow managers
│   ├── preload/          # Typed Electron preload bridge
│   ├── renderer/         # React 19 UI, Zustand stores, TipTap, Xyflow, i18n
│   └── shared/           # Shared model definitions, types, and logger
├── DESIGN.md             # "Paper & Ink" design specification
├── PRODUCT.md            # Product scope, principles, and brand commitments
├── drizzle.config.ts     # Drizzle Kit configuration
└── electron-builder.yml  # Cross-platform packaging configuration
```

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Desktop Shell** | Electron 39, `electron-vite`, `electron-builder`, `electron-updater` |
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Radix UI, Zustand, `i18next` |
| **Studio & Rendering** | TipTap v3, `@xyflow/react`, `@dagrejs/dagre`, `react-markdown`, KaTeX, `highlight.js` |
| **Database & Vector Search** | `better-sqlite3`, `sqlite-vec`, Drizzle ORM (`drizzle-kit`) |
| **Document Parsing & Export** | `pdfjs-dist`, `mammoth`, `officeparser`, `@mozilla/readability`, `cheerio`, `turndown`, `anki-apkg-export` |
| **AI & Providers** | Vercel AI SDK (`ai`), Ollama, OpenAI, DeepSeek, Qwen, Kimi, SiliconFlow, Zhipu |

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended for Electron 39 and native `better-sqlite3` builds)
- **pnpm** (recommended; `pnpm-lock.yaml` and `pnpm.onlyBuiltDependencies` are configured) or **npm**
- **Ollama** *(optional)* — for running local chat and embedding models completely offline

### Installation

```bash
git clone https://github.com/UmerCodes19/OffCourse.git
cd OffCourse
pnpm install
```

*(If using npm instead of pnpm: `npm install`. Note that `postinstall` automatically runs `electron-builder install-app-deps` for native modules such as `better-sqlite3` and `sqlite-vec`.)*

### Running in Development

```bash
pnpm dev
```

SQLite initialization and Drizzle migrations (`runMigrations()`) execute automatically on application startup, creating `knownote.db` inside Electron's `userData` directory.

### Verification, Build & Packaging

```bash
# Type-check main, preload, and renderer targets
pnpm typecheck

# Lint and format
pnpm lint
pnpm format

# Build production bundles
pnpm build

# Package desktop installers (by platform)
pnpm build:win
pnpm build:mac
pnpm build:linux
```

For schema development only, Drizzle Kit commands are also available: `pnpm db:generate`, `pnpm db:migrate`, `pnpm db:push`, and `pnpm db:studio`.

---

## Design & Brand Documentation

OffCourse follows a warm **Paper & Ink** visual system (`#FBF3E9` paper, `#4A3423` ink, `#C05A2C` terracotta, `#2B211A` dark espresso) documented in detail across:

- [PRODUCT.md](PRODUCT.md) — Product thesis, user situations, and principles
- [DESIGN.md](DESIGN.md) — Locked design tokens, color rules, and component specs
- [docs/brand/BRAND_PHILOSOPHY.md](docs/brand/BRAND_PHILOSOPHY.md) — Brand mood and emotional journey
- [docs/brand/DESIGN_SYSTEM.md](docs/brand/DESIGN_SYSTEM.md) — Typography and surface system
- [docs/brand/VOICE_COPY_GUIDE.md](docs/brand/VOICE_COPY_GUIDE.md) — Microcopy guidelines

---

## Attribution & License

- **Upstream Base**: OffCourse builds upon [KnowNote](https://github.com/MrSibe/KnowNote) by **MrSibe**, preserving its core Electron/SQLite-vec foundation while evolving the **Paper & Ink** study-journal experience, branding, and workflows.
- **License**: Licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](LICENSE) for full terms.
