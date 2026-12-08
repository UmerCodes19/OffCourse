<div align="center">
  <img src="resources/wordmark.svg" width="240" alt="OffCourse Logo" />

  # 📓 OffCourse — Local-First Digital Study Journal

  **Help, whenever you actually need it — a privacy-first desktop study companion that turns course material into cited answers, quizzes, mind maps, and Anki flashcards.**

  ![Electron](https://img.shields.io/badge/Electron-39-C05A2C?style=for-the-badge&logo=electron&logoColor=white)
  ![React](https://img.shields.io/badge/React-19-3D5A73?style=for-the-badge&logo=react&logoColor=white)
  ![SQLite--vec](https://img.shields.io/badge/SQLite--vec-Local_RAG-5C7A4F?style=for-the-badge&logo=sqlite&logoColor=white)
  ![License](https://img.shields.io/badge/License-GPL--3.0-4A3423?style=for-the-badge)

  <p>
    <a href="#-what-is-offcourse">Overview</a> &bull;
    <a href="#-core-pillars--features">Features</a> &bull;
    <a href="#%EF%B8%8F-architecture--tech-stack">Architecture</a> &bull;
    <a href="#-getting-started">Getting Started</a> &bull;
    <a href="#-attribution--license">License</a>
  </p>
</div>

---

## 📖 What is OffCourse?

**OffCourse** is a cross-platform desktop study companion built as a **digital study journal** rather than a generic AI chatbot wrapper. Designed for both late-night exam prep and calm syllabus planning, it organizes messy lecture slides, PDFs, notes, and web readings into a focused three-panel workspace:

1. **Sources & Materials:** Ingest course files and web links into local notebooks.
2. **Active Inquiry:** Ask questions and get answers grounded in source citations.
3. **Studio:** Turn your materials into quizzes, mind maps, Anki flashcard decks, and rich-text notes.

All notebooks, embeddings, and study artifacts stay on your machine. You can run completely offline with **Ollama** or plug in your own API keys for cloud providers.

---

## ✨ Core Pillars & Features

### 1. Multi-Format Course Ingestion
- **Document Loaders:** Parses PDF (`pdfjs-dist`), Word (`mammoth`), PowerPoint/Office (`officeparser`), Markdown/text, and web articles (`@mozilla/readability`, `cheerio`, `turndown`) via `FileParserService`.
- **Automatic Chunking & Indexing:** Splits course material into searchable chunks via `ChunkingService` and `KnowledgeService`.

### 2. Cited Local RAG
- **On-Device Vector Search:** Stores chunks and embeddings locally in SQLite (`better-sqlite3` + `sqlite-vec` with WAL mode) managed through Drizzle ORM.
- **Grounded Answers:** Retrieves relevant source passages before generating responses so you can trace answers back to your slides and notes.

### 3. Dedicated Studio Tools
- **Interactive Quizzes (`quizWindow`):** Multiple-choice and short-answer practice generated directly from your notebook sources.
- **Visual Mind Maps (`mindMapWindow`):** Interactive node-graph diagrams built with `@xyflow/react` and `@dagrejs/dagre`.
- **Anki Flashcards (`ankiWindow`):** Spaced-repetition decks with `.apkg` export (`anki-apkg-export`).
- **Rich-Text Notes:** Markdown-capable TipTap editor (`@tiptap/react`) with KaTeX math and syntax highlighting.

### 4. Dual Inference & Encrypted Storage
- **Local & Cloud Providers:** Unified `ProviderManager` supporting **Ollama**, **DeepSeek**, **OpenAI**, **Qwen**, **Kimi**, **SiliconFlow**, **Zhipu**, and OpenAI-compatible endpoints.
- **Encrypted at Rest:** API keys and provider settings are stored locally with Electron `safeStorage` and `electron-store`—no `.env` file is needed.
- **Bilingual UI:** Built-in `i18next` support for English (`en-US`) and Simplified Chinese (`zh-CN`).

---

## 🏗️ Architecture & Tech Stack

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

### Tech Stack
- **Desktop Shell:** Electron 39, `electron-vite`, `electron-builder`, `electron-updater`
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Radix UI, Zustand, `i18next`
- **Studio & Rendering:** TipTap v3, `@xyflow/react`, `@dagrejs/dagre`, `react-markdown`, KaTeX, `highlight.js`
- **Database & Vector Search:** `better-sqlite3`, `sqlite-vec`, Drizzle ORM (`drizzle-kit`)
- **AI & Parsing:** Vercel AI SDK (`ai`), Ollama, OpenAI, DeepSeek, Qwen, Kimi, `pdfjs-dist`, `mammoth`, `officeparser`, `anki-apkg-export`

### Project Structure
```text
OffCourse/
├── resources/            # App icons and wordmark (SVG/PNG)
├── scripts/              # Build and utility scripts
├── src/
│   ├── main/
│   │   ├── config/       # Settings, provider config, and safeStorage encryption
│   │   ├── db/           # Drizzle schema, SQLite connection, and SQL migrations
│   │   ├── ipc/          # Domain-scoped IPC handlers
│   │   ├── providers/    # Provider registry and AI SDK adapters
│   │   ├── services/     # Document loaders, chunking, RAG, Studio services, .apkg exporter
│   │   ├── vectorstore/  # SQLiteVectorStore (sqlite-vec)
│   │   └── windows/      # Main and Studio BrowserWindow managers
│   ├── preload/          # Typed Electron preload bridge
│   ├── renderer/         # React 19 UI, Zustand stores, TipTap, Xyflow, i18n
│   └── shared/           # Shared model definitions, types, and logger
├── drizzle.config.ts     # Drizzle Kit configuration
└── electron-builder.yml  # Cross-platform packaging configuration
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+ recommended for Electron 39 and native `better-sqlite3` builds)
- **pnpm** (recommended; `pnpm-lock.yaml` and `pnpm.onlyBuiltDependencies` are configured) or **npm**
- [Ollama](https://ollama.com/) *(optional)* — for running local models completely offline

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/UmerCodes19/OffCourse.git
   cd OffCourse
   ```
2. **Install dependencies:**
   ```bash
   pnpm install
   ```
   *(If using npm: `npm install`. `postinstall` automatically runs `electron-builder install-app-deps` for native modules.)*
3. **Run in development:**
   ```bash
   pnpm dev
   ```
   SQLite initialization and Drizzle migrations (`runMigrations()`) run automatically on startup, creating `knownote.db` in Electron's `userData` directory.

### Verification & Packaging
```bash
pnpm typecheck     # Type-check main, preload, and renderer
pnpm lint          # Run ESLint
pnpm format        # Format with Prettier
pnpm build         # Build production bundles

pnpm build:win     # Package Windows installer
pnpm build:mac     # Package macOS DMG
pnpm build:linux   # Package Linux AppImage / snap / deb
```

---

## 📜 Attribution & License

- **Upstream Base:** OffCourse builds upon [KnowNote](https://github.com/MrSibe/KnowNote) by **MrSibe**, preserving its core Electron/SQLite-vec foundation while evolving the Paper & Ink study-journal experience and workflows.
- **License:** Distributed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](LICENSE) for full terms.
