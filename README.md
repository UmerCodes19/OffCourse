<div align="center">
  <img src="resources/wordmark.svg" width="240" alt="OffCourse" />

  <p><strong>A local-first digital study journal that turns course material into cited answers, quizzes, mind maps, and Anki flashcards.</strong></p>

  ![Electron](https://img.shields.io/badge/Electron-39-C05A2C?style=for-the-badge&logo=electron&logoColor=white)
  ![React](https://img.shields.io/badge/React-19-3D5A73?style=for-the-badge&logo=react&logoColor=white)
  ![SQLite--vec](https://img.shields.io/badge/SQLite--vec-Local_RAG-5C7A4F?style=for-the-badge&logo=sqlite&logoColor=white)
  ![License](https://img.shields.io/badge/License-GPL--3.0-4A3423?style=for-the-badge)

  <p>
    <a href="#why-a-study-journal">Overview</a> &bull;
    <a href="#inside-the-workspace">Workspace</a> &bull;
    <a href="#how-it-fits-together">Architecture</a> &bull;
    <a href="#local-setup">Setup</a> &bull;
    <a href="#attribution--license">License</a>
  </p>
</div>

---

## Why a Study Journal?

Most AI study tools feel like generic chatboxes. **OffCourse** is built as a tactile, local-first desktop study journal that turns messy lecture slides, PDFs, notes, and web readings into structured study material—without locking your notebooks into a cloud vendor.

You can run inference completely offline with **Ollama** or connect your own keys for **OpenAI**, **DeepSeek**, **Qwen**, **Kimi**, **SiliconFlow**, **Zhipu**, or any OpenAI-compatible endpoint.

---

## Inside the Workspace

1. **Sources & Materials** — Ingest PDF (`pdfjs-dist`), Word (`mammoth`), PowerPoint/Office (`officeparser`), Markdown/text, and web articles (`@mozilla/readability`, `cheerio`, `turndown`) via `FileParserService` and `ChunkingService`.
2. **Cited Inquiry** — Ask questions against your notebook and get answers grounded in local SQLite vector search (`better-sqlite3` + `sqlite-vec` + Drizzle ORM).
3. **Dedicated Studio Windows:**
   - **Quizzes (`quizWindow`):** Interactive multiple-choice and short-answer practice.
   - **Mind Maps (`mindMapWindow`):** Visual concept graphs powered by `@xyflow/react` and `@dagrejs/dagre`.
   - **Anki Flashcards (`ankiWindow`):** Spaced-repetition decks with `.apkg` export (`anki-apkg-export`).
   - **Rich-Text Notes:** TipTap (`@tiptap/react`) editor with KaTeX math and syntax highlighting.
4. **Encrypted Local Config & i18n** — Provider API keys are encrypted via Electron `safeStorage` and `electron-store` (no `.env` needed), with `i18next` support for `en-US` and `zh-CN`.

---

## How It Fits Together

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

| Layer | Technologies |
| :--- | :--- |
| **Desktop Shell** | Electron 39, `electron-vite`, `electron-builder`, `electron-updater` |
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Radix UI, Zustand, `i18next` |
| **Studio & Rendering** | TipTap v3, `@xyflow/react`, `@dagrejs/dagre`, `react-markdown`, KaTeX, `highlight.js` |
| **Database & Search** | `better-sqlite3`, `sqlite-vec`, Drizzle ORM (`drizzle-kit`) |
| **AI & Parsing** | Vercel AI SDK (`ai`), Ollama, DeepSeek, OpenAI, Qwen, Kimi, `pdfjs-dist`, `mammoth`, `officeparser`, `anki-apkg-export` |

```text
OffCourse/
├── resources/            # App icons and wordmark (SVG/PNG)
├── scripts/              # Build and utility scripts
├── src/
│   ├── main/             # Electron main: config, Drizzle/SQLite DB, IPC, providers, services, windows
│   ├── preload/          # Context-isolated preload bridge
│   ├── renderer/         # React 19 UI, Zustand stores, TipTap, Xyflow, i18n
│   └── shared/           # Shared model definitions, types, and logger
├── drizzle.config.ts     # Drizzle Kit configuration
└── electron-builder.yml  # Cross-platform packaging configuration
```

---

## Local Setup

**Prerequisites:** [Node.js](https://nodejs.org/) (v20+ recommended), **pnpm** (recommended; `pnpm-lock.yaml` configured) or **npm**, and [Ollama](https://ollama.com/) *(optional, for offline models)*.

```bash
git clone https://github.com/UmerCodes19/OffCourse.git
cd OffCourse
pnpm install
pnpm dev
```

*(If using npm: `npm install`. `postinstall` runs `electron-builder install-app-deps` for native modules. SQLite initialization and `runMigrations()` execute automatically on startup.)*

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

## Attribution & License

- **Upstream Base:** Builds upon [KnowNote](https://github.com/MrSibe/KnowNote) by **MrSibe**, preserving its Electron/SQLite-vec foundation while evolving the Paper & Ink study-journal experience and workflows.
- **License:** Distributed under **GPL-3.0**. See [LICENSE](LICENSE) for full terms.
