import { ReactElement } from 'react'
import { ScrollArea } from '../ui/scroll-area'
import Hero from './Hero'
import NotebookGrid from '../notebook/NotebookGrid'
import { Plus, FolderPlus } from 'lucide-react'
import { Button } from '../ui/button'
import { useTranslation } from 'react-i18next'
import type { Notebook } from '../../types/notebook'

interface HomeProps {
  notebooks: Notebook[]
  onNotebookClick: (id: string) => void
  onNotebookDelete: (id: string) => void
  onNotebookRename: (id: string) => void
  onCreateNotebook: () => void
}

export default function Home({
  notebooks,
  onNotebookClick,
  onNotebookDelete,
  onNotebookRename,
  onCreateNotebook
}: HomeProps): ReactElement {
  const { t } = useTranslation('ui')

  // Calm, focused empty state matching BRAND_PHILOSOPHY.md & VOICE_COPY_GUIDE.md
  if (notebooks.length === 0) {
    return (
      <ScrollArea className="flex-1 bg-background">
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-200 ease-out motion-reduce:animate-none">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-2xs mx-auto">
              <FolderPlus className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                {t('noNotebooks')}
              </h1>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-sm mx-auto">
                {t('noNotebooksDesc')}
              </p>
            </div>

            <div className="pt-2 flex flex-col items-center gap-3">
              <Button
                onClick={onCreateNotebook}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-7 py-2.5 font-semibold shadow-xs text-sm gap-2 transition-all hover:translate-y-[-1px] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {t('createFirstNotebook')}
              </Button>
              <span className="text-xs text-muted-foreground font-medium">
                Press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-xs">⌘N</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-xs">Ctrl+N</kbd>
              </span>
            </div>
          </div>
        </div>
      </ScrollArea>
    )
  }

  // Active courses view
  return (
    <ScrollArea className="flex-1">
      <div className="min-h-full">
        <Hero notebookCount={notebooks.length} />
        <NotebookGrid
          notebooks={notebooks}
          onNotebookClick={onNotebookClick}
          onNotebookDelete={onNotebookDelete}
          onNotebookRename={onNotebookRename}
        />
      </div>
    </ScrollArea>
  )
}

