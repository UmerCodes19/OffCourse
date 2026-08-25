import { ReactElement, useState, useEffect } from 'react'
import {
  FileText,
  Network,
  Trash2,
  Loader2,
  Edit2,
  ClipboardCheck,
  Layers,
  ScrollText,
  BookOpenCheck,
  PenLine,
  Filter
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable'
import type { Note } from '../../../../../shared/types'
import type { ItemDetail } from '../../../store/itemStore'
import { Button } from '../../ui/button'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator
} from '../../ui/context-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '../../ui/dialog'
import { Input } from '../../ui/input'
import ConfirmDialog from '../../common/ConfirmDialog'
import StudioGrid from '../studio/StudioGrid'

interface ItemListProps {
  items: ItemDetail[]
  currentNote: Note | null
  onSelectNote: (note: Note) => void
  onOpenMindMap: (mindMapId: string) => void
  onOpenQuiz?: (quizId: string) => void
  onOpenAnki?: (ankiCardId: string) => void
  onDeleteItem: (itemId: string) => void
  onRefresh?: () => void
  onGenerateQuiz?: () => void
  onGenerateMindMap?: () => void
  onGenerateAnki?: () => void
  onCreateNote?: (content?: string, title?: string) => void
}

// 单个可排序的 Item 组件
function SortableItemRow({
  item,
  currentNote,
  onSelectNote,
  onOpenMindMap,
  onOpenQuiz,
  onOpenAnki,
  onDeleteItem,
  onRefresh,
  t,
  i18n
}: {
  item: ItemDetail
  currentNote: Note | null
  onSelectNote: (note: Note) => void
  onOpenMindMap: (mindMapId: string) => void
  onOpenQuiz?: (quizId: string) => void
  onOpenAnki?: (ankiCardId: string) => void
  onDeleteItem: (itemId: string) => void
  onRefresh?: () => void
  t: any
  i18n: any
}) {
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id
  })

  const style = {
    transform: transform ? `translate3d(0, ${transform.y}px, 0)` : undefined,
    transition,
    zIndex: isDragging ? 999 : undefined
  }

  const isNote = item.type === 'note'
  const isMindMap = item.type === 'mindmap'
  const isQuiz = item.type === 'quiz'
  const isAnki = item.type === 'anki'
  const note = isNote ? (item.resource as Note) : null
  const mindMap = isMindMap ? item.resource : null
  const quiz = isQuiz ? item.resource : null
  const ankiCard = isAnki ? item.resource : null
  const isCurrentNote = isNote && currentNote?.id === item.resourceId
  
  const isCheatSheet = isNote && note?.title?.toLowerCase().includes('cheat')
  const isStudyGuide = isNote && note?.title?.toLowerCase().includes('guide')

  const isGenerating =
    (isMindMap || isQuiz || isAnki) &&
    (mindMap?.status === 'generating' ||
      quiz?.status === 'generating' ||
      ankiCard?.status === 'generating')
  const isFailed =
    (isMindMap || isQuiz || isAnki) &&
    (mindMap?.status === 'failed' || quiz?.status === 'failed' || ankiCard?.status === 'failed')

  const handleRename = () => {
    const currentTitle = isNote
      ? note?.title
      : isMindMap
        ? mindMap?.title
        : isQuiz
          ? quiz?.title
          : ankiCard?.title
    setNewTitle(currentTitle || '')
    setIsRenameDialogOpen(true)
  }

  const handleRenameConfirm = async () => {
    if (!newTitle.trim()) return

    try {
      if (isNote && note) {
        await window.api.updateNote(note.id, { title: newTitle.trim() })
      } else if (isMindMap && mindMap) {
        await window.api.mindmap.update(mindMap.id, { title: newTitle.trim() })
      } else if (isQuiz && quiz) {
        await window.api.quiz.update(quiz.id, { title: newTitle.trim() })
      } else if (isAnki && ankiCard) {
        await window.api.anki.update(ankiCard.id, { title: newTitle.trim() })
      }
      setIsRenameDialogOpen(false)
      onRefresh?.()
    } catch (error) {
      console.error('Failed to rename:', error)
    }
  }

  const handleDelete = () => {
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    onDeleteItem(item.id)
  }

  // Get distinct color-coded badge container for item type
  const renderTypeBadge = () => {
    if (isGenerating) {
      return (
        <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin" />
        </div>
      )
    }
    // 1. Practice Quiz
    if (isQuiz) {
      return (
        <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
          <ClipboardCheck className="w-4 h-4" />
        </div>
      )
    }
    // 2. Flashcards / Anki
    if (isAnki) {
      return (
        <div className="p-2 rounded-xl bg-chart-2/15 text-chart-2 border border-chart-2/30 shrink-0">
          <Layers className="w-4 h-4" />
        </div>
      )
    }
    // 3. Mind Map
    if (isMindMap) {
      return (
        <div className="p-2 rounded-xl bg-secondary/15 text-secondary border border-secondary/25 shrink-0">
          <Network className="w-4 h-4" />
        </div>
      )
    }
    // 4. Cheat Sheet Note
    if (isCheatSheet) {
      return (
        <div className="p-2 rounded-xl bg-success/15 text-success border border-success/25 shrink-0">
          <ScrollText className="w-4 h-4" />
        </div>
      )
    }
    // 5. Study Guide Note
    if (isStudyGuide) {
      return (
        <div className="p-2 rounded-xl bg-chart-4/15 text-chart-4 border border-chart-4/25 shrink-0">
          <BookOpenCheck className="w-4 h-4" />
        </div>
      )
    }
    // 6. Regular Study Note
    return (
      <div className="p-2 rounded-xl bg-muted text-foreground/90 border border-border/80 shrink-0">
        <PenLine className="w-4 h-4" />
      </div>
    )
  }

  const itemContent = (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => {
        if (isNote && note) {
          onSelectNote(note)
        } else if (isMindMap && mindMap && !isGenerating) {
          onOpenMindMap(mindMap.id)
        } else if (isQuiz && quiz && !isGenerating) {
          onOpenQuiz?.(quiz.id)
        } else if (isAnki && ankiCard && !isGenerating) {
          onOpenAnki?.(ankiCard.id)
        }
      }}
      className={`group grid grid-cols-[auto_1fr_auto] gap-3 items-center p-2.5 rounded-xl border transition-all duration-150 select-none animate-in fade-in-0 slide-in-from-top-1.5 duration-200 ease-out motion-reduce:animate-none ${
        isDragging ? 'cursor-grabbing opacity-75 shadow-lg bg-card' : 'cursor-grab hover:cursor-grab'
      } ${
        isGenerating
          ? 'bg-primary/5 border-primary/30 cursor-wait animate-pulse'
          : isFailed
            ? 'bg-destructive/5 border-destructive/30'
            : isCurrentNote
              ? 'bg-primary/10 border-primary/30 shadow-2xs'
              : 'border-border/60 bg-card/60 hover:bg-card hover:border-border hover:shadow-2xs'
      }`}
    >
      {/* 图标列 */}
      {renderTypeBadge()}

      {/* 内容列 */}
      <div className="min-w-0 flex flex-col gap-0.5">
        {isNote && note && (
          <>
            <h3 className="text-xs font-bold text-foreground truncate">{note.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {note.content.replace(/^#.*\n/, '').slice(0, 80) || 'Empty note'}
            </p>
          </>
        )}
        {isMindMap && mindMap && (
          <>
            <h3 className="text-xs font-bold text-foreground truncate flex items-center gap-1.5">
              {mindMap.title}
              {mindMap.status === 'generating' && (
                <span className="text-xs text-primary font-medium">{t('generating')}</span>
              )}
              {mindMap.status === 'failed' && (
                <span className="text-xs text-destructive font-medium">{t('failed')}</span>
              )}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t('mindMapVersion', { version: mindMap.version })}
            </p>
          </>
        )}
        {isQuiz && quiz && (
          <>
            <h3 className="text-xs font-bold text-foreground truncate flex items-center gap-1.5">
              {quiz.title}
              {quiz.status === 'generating' && (
                <span className="text-xs text-chart-2 font-medium">{t('generating')}</span>
              )}
              {quiz.status === 'failed' && (
                <span className="text-xs text-destructive font-medium">{t('failed')}</span>
              )}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t('quizVersion', { version: quiz.version })}
            </p>
          </>
        )}
        {isAnki && ankiCard && (
          <>
            <h3 className="text-xs font-bold text-foreground truncate flex items-center gap-1.5">
              {ankiCard.title}
              {ankiCard.status === 'generating' && (
                <span className="text-xs text-secondary font-medium">{t('generating')}</span>
              )}
              {ankiCard.status === 'failed' && (
                <span className="text-xs text-destructive font-medium">{t('failed')}</span>
              )}
            </h3>
            <p className="text-xs text-muted-foreground">
              {ankiCard.status === 'generating'
                ? t('generatingCards')
                : t('ankiCards', { count: ankiCard.cardsData?.length || 0 })}
            </p>
          </>
        )}
        <p className="text-xs text-muted-foreground/80">
          {new Date(item.updatedAt).toLocaleDateString(
            i18n.language === 'zh-CN' ? 'zh-CN' : 'en-US'
          )}
        </p>
      </div>

      {/* 删除按钮列 */}
      <Button
        onClick={(e) => {
          e.stopPropagation()
          handleDelete()
        }}
        onPointerDown={(e) => e.stopPropagation()}
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-100 w-7 h-7 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-md cursor-pointer transition-opacity"
        title={
          isNote
            ? t('deleteNote')
            : isMindMap
              ? t('deleteMindMap')
              : isQuiz
                ? t('deleteQuiz')
                : t('deleteAnki')
        }
      >
        <Trash2 className="w-3.5 h-3.5" />
      </Button>
    </div>
  )

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>{itemContent}</ContextMenuTrigger>
        <ContextMenuContent className="w-48">
          <ContextMenuItem
            onClick={(e) => {
              e.stopPropagation()
              handleRename()
            }}
          >
            <Edit2 className="w-4 h-4 mr-2" />
            {t('rename')}
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem
            onClick={(e) => {
              e.stopPropagation()
              handleDelete()
            }}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {t('delete')}
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      {/* 重命名对话框 */}
      <Dialog open={isRenameDialogOpen} onOpenChange={setIsRenameDialogOpen}>
        <DialogContent
          className="sm:max-w-[425px]"
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <DialogHeader>
            <DialogTitle>
              {isNote
                ? t('renameNote')
                : isMindMap
                  ? t('renameMindMap')
                  : isQuiz
                    ? t('renameQuiz')
                    : t('renameAnki')}
            </DialogTitle>
            <DialogDescription>
              {isNote
                ? t('renameNoteDesc')
                : isMindMap
                  ? t('renameMindMapDesc')
                  : isQuiz
                    ? t('renameQuizDesc')
                    : t('renameAnkiDesc')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="title" className="text-right text-sm">
                {t('title')}
              </label>
              <Input
                id="title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="col-span-3"
                autoFocus
                placeholder={
                  isMindMap
                    ? t('mindMapTitlePlaceholder')
                    : isQuiz
                      ? t('quizTitlePlaceholder')
                      : isAnki
                        ? t('ankiTitlePlaceholder')
                        : ''
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleRenameConfirm()
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsRenameDialogOpen(false)}
            >
              {t('cancel')}
            </Button>
            <Button type="button" onClick={handleRenameConfirm}>
              {t('confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 删除确认对话框 */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title={
          isNote
            ? t('deleteNote')
            : isMindMap
              ? t('deleteMindMap')
              : isQuiz
                ? t('deleteQuiz')
                : t('deleteAnki')
        }
        message={
          isMindMap
            ? t('confirmDeleteMindMap')
            : isQuiz
              ? t('confirmDeleteQuiz')
              : isAnki
                ? t('confirmDeleteAnki')
                : t('deleteNoteWarning')
        }
      />
    </>
  )
}

export default function ItemList({
  items,
  currentNote,
  onSelectNote,
  onOpenMindMap,
  onOpenQuiz,
  onOpenAnki,
  onDeleteItem,
  onRefresh,
  onGenerateQuiz,
  onGenerateMindMap,
  onGenerateAnki,
  onCreateNote
}: ItemListProps): ReactElement {
  const { t, i18n } = useTranslation('notebook')
  const [localItems, setLocalItems] = useState(items)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  // 配置拖拽传感器
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    })
  )

  // 处理拖拽结束事件
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = localItems.findIndex((item) => item.id === active.id)
      const newIndex = localItems.findIndex((item) => item.id === over.id)

      const newItems = arrayMove(localItems, oldIndex, newIndex)
      setLocalItems(newItems)

      // 批量更新 order 值
      const updates: Record<string, number> = {}
      newItems.forEach((item, index) => {
        updates[item.id] = index
      })

      try {
        await window.api.items.batchUpdateOrder(updates)
      } catch (error) {
        console.error('Failed to update item order:', error)
        // 如果更新失败，恢复原来的顺序
        setLocalItems(items)
      }
    }
  }

  // 当外部 items 改变时，更新本地状态
  useEffect(() => {
    setLocalItems(items)
  }, [items])

  // Filter items by type if filter active
  const filteredItems = localItems.filter((item) => {
    if (!activeFilter) return true
    if (activeFilter === 'quiz') return item.type === 'quiz'
    if (activeFilter === 'anki') return item.type === 'anki'
    if (activeFilter === 'mindmap') return item.type === 'mindmap'
    if (activeFilter === 'note') return item.type === 'note'
    return true
  })

  const quizCount = localItems.filter((i) => i.type === 'quiz').length
  const ankiCount = localItems.filter((i) => i.type === 'anki').length
  const mindMapCount = localItems.filter((i) => i.type === 'mindmap').length
  const noteCount = localItems.filter((i) => i.type === 'note').length

  return (
    <div className="p-3 space-y-4">
      {/* 8-Tile Scannable Studio Generator Grid */}
      <StudioGrid
        items={localItems}
        onGenerateQuiz={onGenerateQuiz}
        onGenerateMindMap={onGenerateMindMap}
        onGenerateAnki={onGenerateAnki}
        onCreateNote={onCreateNote}
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />

      {/* Generated Artifacts Section */}
      {localItems.length > 0 ? (
        <div className="space-y-2 pt-2 border-t border-border/60">
          {/* Filter Bar Header */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Study Artifacts
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveFilter(null)}
                className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === null
                    ? 'bg-primary/15 text-primary font-semibold'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                All ({localItems.length})
              </button>
              {quizCount > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter(activeFilter === 'quiz' ? null : 'quiz')}
                  className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeFilter === 'quiz'
                      ? 'bg-primary/20 text-primary font-semibold'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  Quizzes ({quizCount})
                </button>
              )}
              {ankiCount > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter(activeFilter === 'anki' ? null : 'anki')}
                  className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeFilter === 'anki'
                      ? 'bg-chart-2/25 text-chart-2 font-semibold'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  Cards ({ankiCount})
                </button>
              )}
              {mindMapCount > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter(activeFilter === 'mindmap' ? null : 'mindmap')}
                  className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeFilter === 'mindmap'
                      ? 'bg-secondary/20 text-secondary font-semibold'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  Maps ({mindMapCount})
                </button>
              )}
              {noteCount > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter(activeFilter === 'note' ? null : 'note')}
                  className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeFilter === 'note'
                      ? 'bg-muted text-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  Notes ({noteCount})
                </button>
              )}
            </div>
          </div>

          {/* Reorderable Items List */}
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext
              items={filteredItems.map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-1.5 select-none">
                {filteredItems.map((item) => (
                  <SortableItemRow
                    key={item.id}
                    item={item}
                    currentNote={currentNote}
                    onSelectNote={onSelectNote}
                    onOpenMindMap={onOpenMindMap}
                    onOpenQuiz={onOpenQuiz}
                    onOpenAnki={onOpenAnki}
                    onDeleteItem={onDeleteItem}
                    onRefresh={onRefresh}
                    t={t}
                    i18n={i18n}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      ) : (
        /* Calm Dotted Canvas when no items generated yet */
        <div className="p-4 rounded-xl border border-dashed border-border/80 bg-muted/20 text-center">
          <span className="text-xs text-muted-foreground block">
            Generated artifacts will appear here
          </span>
        </div>
      )}
    </div>
  )
}
