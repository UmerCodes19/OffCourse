import { ReactElement } from 'react'
import { Pencil, Trash2, Clock, Layers } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Notebook } from '../../types/notebook'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '../ui/context-menu'

interface NotebookCardProps {
  notebook: Notebook
  onClick: () => void
  onDelete: () => void
  onRename: () => void
}

// Chart color palette for course visual identity
const chartColorClasses = [
  { stroke: 'text-chart-1', bg: 'bg-chart-1/10', bar: 'bg-chart-1' },
  { stroke: 'text-chart-2', bg: 'bg-chart-2/10', bar: 'bg-chart-2' },
  { stroke: 'text-chart-3', bg: 'bg-chart-3/10', bar: 'bg-chart-3' },
  { stroke: 'text-chart-4', bg: 'bg-chart-4/10', bar: 'bg-chart-4' },
  { stroke: 'text-chart-5', bg: 'bg-chart-5/10', bar: 'bg-chart-5' }
]

const getCourseTheme = (id: string) => {
  const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return chartColorClasses[hash % chartColorClasses.length]
}

// TODO: Wire real course progress tracking data in subsequent pass
const getMockProgress = (id: string): number => {
  const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  // Deterministic mock progress between 20% and 90% for visual design pass
  return 20 + (hash % 71)
}

function ProgressRing({ progress, strokeClass }: { progress: number; strokeClass: string }) {
  const size = 44
  const strokeWidth = 3.5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className="stroke-muted"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={`${strokeClass} transition-all duration-500 ease-out`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-xs font-semibold text-foreground tracking-tight">
        {Math.round(progress)}%
      </span>
    </div>
  )
}

export default function NotebookCard({
  notebook,
  onClick,
  onDelete,
  onRename
}: NotebookCardProps): ReactElement {
  const { t, i18n } = useTranslation('ui')
  const theme = getCourseTheme(notebook.id)
  // TODO: Wire real course progress tracking data in subsequent pass
  const progress = getMockProgress(notebook.id)

  const formatDate = (date: Date): string => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return t('today')
    if (days === 1) return t('yesterday')
    if (days < 7) return t('daysAgo', { days })

    const locale = i18n.language === 'zh-CN' ? 'zh-CN' : 'en-US'
    return date.toLocaleDateString(locale)
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Card
          onClick={onClick}
          className="relative overflow-hidden bg-card border border-border/80 hover:border-primary/40 hover:shadow-xs transition-all duration-150 cursor-pointer flex flex-col justify-between rounded-xl"
        >
          {/* Top colored accent line */}
          <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.bar}`} />

          <CardHeader className="pt-5 pb-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0 flex-1">
                <CardTitle className="text-base sm:text-lg font-bold text-foreground truncate tracking-tight">
                  {notebook.title}
                </CardTitle>
                <CardDescription className="text-xs sm:text-[13px] text-muted-foreground line-clamp-2 leading-relaxed">
                  {notebook.description || t('notebookDescription')}
                </CardDescription>
              </div>

              {/* Visual Progress Ring */}
              <div className="shrink-0 pt-0.5" title={`Study progress: ${progress}%`}>
                <ProgressRing progress={progress} strokeClass={theme.stroke} />
              </div>
            </div>
          </CardHeader>

          <CardContent className="py-2">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-muted-foreground/80" />
                {/* TODO: Wire real materials count */}
                <span>{t('documents', { count: 0 })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-muted-foreground/80" />
                <span>{formatDate(notebook.updatedAt)}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="pt-2 pb-3 px-6 flex justify-end gap-1 border-t border-border/40">
            <Button
              variant="ghost"
              size="icon"
              className="w-7 h-7 text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-md"
              onClick={(e) => {
                e.stopPropagation()
                onRename()
              }}
              title={t('renameNotebook')}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-7 h-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md"
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              title={t('deleteNotebook')}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </CardFooter>
        </Card>
      </ContextMenuTrigger>

      {/* Context Menu */}
      <ContextMenuContent>
        <ContextMenuItem
          onClick={(e) => {
            e.stopPropagation()
            onRename()
          }}
        >
          <Pencil className="w-4 h-4 mr-2" />
          {t('renameNotebook')}
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          {t('deleteNotebook')}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
