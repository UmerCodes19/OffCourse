import { ReactElement } from 'react'
import {
  ClipboardCheck,
  Layers,
  Network,
  ScrollText,
  BookOpenCheck,
  PenLine,
  AudioLines,
  CalendarClock
} from 'lucide-react'
import { toast } from 'sonner'
import type { ItemDetail } from '../../../store/itemStore'

interface StudioGridProps {
  items: ItemDetail[]
  onGenerateQuiz?: () => void
  onGenerateMindMap?: () => void
  onGenerateAnki?: () => void
  onCreateNote?: (content?: string, title?: string) => void
  activeFilter?: string | null
  onSelectFilter?: (filter: string | null) => void
}

interface StudioTool {
  id: string
  title: string
  subtitle: string
  icon: typeof ClipboardCheck
  type: 'quiz' | 'anki' | 'mindmap' | 'cheatsheet' | 'studyguide' | 'note' | 'podcast' | 'plan'
  // Colors derived from docs/brand/DESIGN_SYSTEM.md chart palette
  chipBg: string
  chipText: string
  chipBorder: string
  activeBorder: string
  activeBg: string
  countBadgeBg: string
  countBadgeText: string
  isComingSoon?: boolean
  onClick: () => void
}

export default function StudioGrid({
  items,
  onGenerateQuiz,
  onGenerateMindMap,
  onGenerateAnki,
  onCreateNote,
  activeFilter,
  onSelectFilter
}: StudioGridProps): ReactElement {
  // Count items by type
  const quizCount = items.filter((i) => i.type === 'quiz').length
  const ankiCount = items.filter((i) => i.type === 'anki').length
  const mindMapCount = items.filter((i) => i.type === 'mindmap').length
  const allNotes = items.filter((i) => i.type === 'note')
  
  const cheatSheetCount = allNotes.filter((i) =>
    (i.resource as any)?.title?.toLowerCase().includes('cheat')
  ).length

  const studyGuideCount = allNotes.filter((i) =>
    (i.resource as any)?.title?.toLowerCase().includes('guide')
  ).length

  const regularNoteCount = allNotes.filter(
    (i) =>
      !(i.resource as any)?.title?.toLowerCase().includes('cheat') &&
      !(i.resource as any)?.title?.toLowerCase().includes('guide')
  ).length

  const handleCreateCheatSheet = () => {
    onCreateNote?.(
      '# High-Yield Cheat Sheet\n\n## 1. Key Formulas & Equations\n- \n\n## 2. Critical Definitions\n- \n\n## 3. High-Probability Exam Concepts\n- \n\n## 4. Common Mistakes & Edge Cases\n- ',
      'Cheat Sheet: Key Formulas'
    )
  }

  const handleCreateStudyGuide = () => {
    onCreateNote?.(
      '# Comprehensive Study Guide\n\n## 1. Syllabus Overview & Weightage\n- \n\n## 2. Must-Know Proofs & Derivations\n- \n\n## 3. Chapter-by-Chapter Review\n- \n\n## 4. Practice Problems & Solutions\n- ',
      'Study Guide: Syllabus Review'
    )
  }

  const tools: StudioTool[] = [
    // 1. Quiz
    {
      id: 'quiz',
      title: 'Practice Quiz',
      subtitle: 'Active recall',
      icon: ClipboardCheck,
      type: 'quiz',
      chipBg: 'bg-primary/10',
      chipText: 'text-primary',
      chipBorder: 'border-primary/20',
      activeBorder: 'border-primary/40',
      activeBg: 'bg-primary/5',
      countBadgeBg: 'bg-primary/15',
      countBadgeText: 'text-primary',
      onClick: () => {
        if (quizCount > 0 && onSelectFilter) {
          onSelectFilter(activeFilter === 'quiz' ? null : 'quiz')
        } else {
          onGenerateQuiz?.()
        }
      }
    },
    // 2. Flashcards
    {
      id: 'anki',
      title: 'Flashcards',
      subtitle: 'Anki deck',
      icon: Layers,
      type: 'anki',
      chipBg: 'bg-chart-2/15',
      chipText: 'text-chart-2',
      chipBorder: 'border-chart-2/25',
      activeBorder: 'border-chart-2/40',
      activeBg: 'bg-chart-2/5',
      countBadgeBg: 'bg-chart-2/15',
      countBadgeText: 'text-chart-2',
      onClick: () => {
        if (ankiCount > 0 && onSelectFilter) {
          onSelectFilter(activeFilter === 'anki' ? null : 'anki')
        } else {
          onGenerateAnki?.()
        }
      }
    },
    // 3. Mind Map
    {
      id: 'mindmap',
      title: 'Mind Map',
      subtitle: 'Concept tree',
      icon: Network,
      type: 'mindmap',
      chipBg: 'bg-secondary/15',
      chipText: 'text-secondary',
      chipBorder: 'border-secondary/25',
      activeBorder: 'border-secondary/40',
      activeBg: 'bg-secondary/5',
      countBadgeBg: 'bg-secondary/15',
      countBadgeText: 'text-secondary',
      onClick: () => {
        if (mindMapCount > 0 && onSelectFilter) {
          onSelectFilter(activeFilter === 'mindmap' ? null : 'mindmap')
        } else {
          onGenerateMindMap?.()
        }
      }
    },
    // 4. Cheat Sheet
    {
      id: 'cheatsheet',
      title: 'Cheat Sheet',
      subtitle: 'Key formulas',
      icon: ScrollText,
      type: 'cheatsheet',
      chipBg: 'bg-success/15',
      chipText: 'text-success',
      chipBorder: 'border-success/25',
      activeBorder: 'border-success/40',
      activeBg: 'bg-success/5',
      countBadgeBg: 'bg-success/15',
      countBadgeText: 'text-success',
      onClick: handleCreateCheatSheet
    },
    // 5. Study Guide
    {
      id: 'studyguide',
      title: 'Study Guide',
      subtitle: 'Syllabus review',
      icon: BookOpenCheck,
      type: 'studyguide',
      chipBg: 'bg-chart-4/15',
      chipText: 'text-chart-4',
      chipBorder: 'border-chart-4/25',
      activeBorder: 'border-chart-4/40',
      activeBg: 'bg-chart-4/5',
      countBadgeBg: 'bg-chart-4/15',
      countBadgeText: 'text-chart-4',
      onClick: handleCreateStudyGuide
    },
    // 6. Study Note
    {
      id: 'note',
      title: 'Study Note',
      subtitle: 'Markdown note',
      icon: PenLine,
      type: 'note',
      chipBg: 'bg-muted',
      chipText: 'text-foreground',
      chipBorder: 'border-border',
      activeBorder: 'border-border',
      activeBg: 'bg-muted/40',
      countBadgeBg: 'bg-muted',
      countBadgeText: 'text-foreground font-semibold',
      onClick: () => {
        if (regularNoteCount > 0 && onSelectFilter) {
          onSelectFilter(activeFilter === 'note' ? null : 'note')
        } else {
          onCreateNote?.()
        }
      }
    },
    // 7. Audio Overview
    {
      id: 'podcast',
      title: 'Audio Overview',
      subtitle: 'Podcast',
      icon: AudioLines,
      type: 'podcast',
      chipBg: 'bg-muted/60',
      chipText: 'text-muted-foreground',
      chipBorder: 'border-border/50',
      activeBorder: 'border-border/60',
      activeBg: 'bg-card',
      countBadgeBg: 'bg-muted/80',
      countBadgeText: 'text-muted-foreground',
      isComingSoon: true,
      onClick: () => {
        toast.info('Audio Overview is coming soon!')
      }
    },
    // 8. Study Plan
    {
      id: 'plan',
      title: 'Study Plan',
      subtitle: 'Timeline',
      icon: CalendarClock,
      type: 'plan',
      chipBg: 'bg-muted/60',
      chipText: 'text-muted-foreground',
      chipBorder: 'border-border/50',
      activeBorder: 'border-border/60',
      activeBg: 'bg-card',
      countBadgeBg: 'bg-muted/80',
      countBadgeText: 'text-muted-foreground',
      isComingSoon: true,
      onClick: () => {
        toast.info('Study Plan generator is coming soon!')
      }
    }
  ]

  const getItemCount = (type: StudioTool['type']): number => {
    switch (type) {
      case 'quiz':
        return quizCount
      case 'anki':
        return ankiCount
      case 'mindmap':
        return mindMapCount
      case 'cheatsheet':
        return cheatSheetCount
      case 'studyguide':
        return studyGuideCount
      case 'note':
        return regularNoteCount
      default:
        return 0
    }
  }

  return (
    <div className="space-y-3">
      {/* Studio Header Label */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Studio Generators
        </span>
        {items.length > 0 && (
          <span className="text-xs text-muted-foreground">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      {/* 2-Column Grid of 8 Generation Tools */}
      <div className="grid grid-cols-2 gap-2">
        {tools.map((tool) => {
          const count = getItemCount(tool.type)
          const hasContent = count > 0
          const isFilterActive = activeFilter === tool.type
          const Icon = tool.icon

          return (
            <button
              key={tool.id}
              type="button"
              onClick={tool.onClick}
              className={`relative p-3 rounded-xl border text-left transition-all duration-150 ease-out cursor-pointer group select-none shadow-2xs hover:border-primary/40 ${
                tool.isComingSoon
                  ? 'opacity-60 bg-card/40 border-border/60'
                  : hasContent || isFilterActive
                    ? `${tool.activeBg} ${tool.activeBorder} shadow-xs ring-1 ring-primary/10`
                    : 'bg-card border-border/80 hover:bg-muted/30'
              }`}
            >
              {/* Top Row: Color Chip Icon + Count/Badge */}
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-transform group-hover:scale-105 ${tool.chipBg} ${tool.chipText} ${tool.chipBorder}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                {tool.isComingSoon ? (
                  <span className="text-xs font-medium uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/50">
                    Soon
                  </span>
                ) : hasContent ? (
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full border border-current/20 ${tool.countBadgeBg} ${tool.countBadgeText}`}
                  >
                    {count}
                  </span>
                ) : null}
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground block truncate">
                    {tool.title}
                  </span>
                  {hasContent && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  )}
                </div>
                <span className="text-xs text-muted-foreground leading-tight line-clamp-1 block">
                  {tool.subtitle}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
