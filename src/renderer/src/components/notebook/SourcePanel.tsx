import { useState, useEffect, useCallback, ReactElement } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Plus,
  FileText,
  Globe,
  FileUp,
  Loader2,
  StickyNote,
  ArrowLeft,
  Settings,
  Cpu,
  Cloud,
  GraduationCap,
  BookOpen
} from 'lucide-react'
import { useKnowledgeStore, setupKnowledgeListeners } from '../../store/knowledgeStore'
import { useItemStore } from '../../store/itemStore'
import { useNotebookStore } from '../../store/notebookStore'
import { useUIStore } from '../../store/uiStore'
import { ScrollArea } from '../ui/scroll-area'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Card } from '../ui/card'
import { PanelHeader } from '../ui/panel-header'
import DocumentList from './source/DocumentList'
import type { KnowledgeDocument } from '../../../../shared/types/knowledge'

// 添加来源类型
type AddSourceType = 'file' | 'url' | 'text' | 'note'

// 添加来源弹窗组件
interface AddSourceModalProps {
  type: AddSourceType
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { title?: string; content?: string; url?: string; noteId?: string }) => void
  isLoading: boolean
  notes: { id: string; title: string }[]
}

function AddSourceModal({
  type,
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  notes
}: AddSourceModalProps) {
  const { t } = useTranslation('ui')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [url, setUrl] = useState('')
  const [selectedNoteId, setSelectedNoteId] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (type === 'url' && url) {
      onSubmit({ url })
    } else if (type === 'text' && title && content) {
      onSubmit({ title, content })
    } else if (type === 'note' && selectedNoteId) {
      onSubmit({ noteId: selectedNoteId })
    }
  }

  const canSubmit =
    !isLoading &&
    ((type === 'url' && url.trim()) ||
      (type === 'text' && title.trim() && content.trim()) ||
      (type === 'note' && selectedNoteId))

  const getTitle = () => {
    if (type === 'url') return t('importUrl')
    if (type === 'text') return t('pasteText')
    if (type === 'note') return t('importNote')
    return ''
  }

  return (
    <Dialog open={isOpen} onOpenChange={isLoading ? undefined : onClose}>
      <DialogContent className="sm:max-w-[520px] bg-card border-border rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-base font-bold text-foreground">{getTitle()}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {type === 'url' && (
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t('urlPlaceholder')}
              className="text-sm rounded-lg"
              required
              autoFocus
              disabled={isLoading}
            />
          )}

          {type === 'text' && (
            <div className="flex flex-col gap-3">
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('documentTitle')}
                className="text-sm rounded-lg"
                required
                autoFocus
                disabled={isLoading}
              />
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t('textPlaceholder')}
                className="min-h-[160px] text-sm resize-none rounded-lg"
                required
                disabled={isLoading}
              />
            </div>
          )}

          {type === 'note' && (
            <Select
              value={selectedNoteId}
              onValueChange={setSelectedNoteId}
              disabled={isLoading || notes.length === 0}
            >
              <SelectTrigger className="w-full text-sm rounded-lg">
                <SelectValue placeholder={notes.length === 0 ? t('noNotesFound', { ns: 'notebook' }) : t('selectOrCreateNotebook')} />
              </SelectTrigger>
              <SelectContent>
                {notes.map((note) => (
                  <SelectItem key={note.id} value={note.id}>
                    {note.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="text-xs rounded-lg"
            >
              {t('cancel')}
            </Button>
            <Button
              type="submit"
              disabled={!canSubmit}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs rounded-lg gap-1.5"
            >
              {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {isLoading ? t('processing') : t('add')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// 索引进度条组件
function IndexingProgress() {
  const { isIndexing, indexProgress } = useKnowledgeStore()

  if (!isIndexing || !indexProgress) return null

  return (
    <div className="p-3 bg-primary/5 border-b border-primary/20 animate-in fade-in-0 duration-200">
      <div className="flex items-center justify-between text-xs font-medium text-foreground mb-1.5">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <BookOpen className="w-3.5 h-3.5 animate-pulse" />
          <span>Reading through it now...</span>
        </div>
        <span className="text-muted-foreground font-mono text-xs">
          {indexProgress.progress}%
        </span>
      </div>
      <div className="w-full bg-border/60 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${Math.max(5, indexProgress.progress)}%` }}
        />
      </div>
    </div>
  )
}

// 文档预览面板组件
interface DocumentViewerPanelProps {
  document: KnowledgeDocument
  onBack: () => void
}

function DocumentViewerPanel({ document, onBack }: DocumentViewerPanelProps) {
  const { t } = useTranslation('ui')
  const [content, setContent] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const loadContent = async () => {
      setIsLoading(true)
      try {
        const chunks = await window.api.knowledge.getDocumentChunks(document.id)
        const fullContent = chunks.map((chunk) => chunk.content).join('\n\n')
        setContent(fullContent)
      } catch (error) {
        console.error('Error loading document content:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadContent()
  }, [document.id])

  return (
    <div className="flex flex-col h-full bg-card">
      <PanelHeader
        draggable
        left={
          <Button
            onClick={onBack}
            variant="ghost"
            size="icon"
            className="w-7 h-7 text-muted-foreground hover:text-foreground"
            style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
            title={t('backToList')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        }
        center={<span className="text-xs font-semibold text-foreground truncate">{document.title}</span>}
      />

      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center h-full py-12">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="p-4">
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground bg-muted/40 p-3 rounded-lg border border-border/50">
                {content}
              </pre>
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}

export default function SourcePanel(): ReactElement {
  const { t } = useTranslation('ui')
  const { id: notebookId } = useParams()
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [modalType, setModalType] = useState<AddSourceType | null>(null)
  const [defaultEmbeddingModel, setDefaultEmbeddingModel] = useState<string | undefined>(undefined)
  const [defaultChatModel, setDefaultChatModel] = useState<string | undefined>(undefined)
  const [selectedDocument, setSelectedDocument] = useState<KnowledgeDocument | null>(null)

  const {
    documents,
    isLoading,
    isIndexing,
    loadDocuments,
    loadStats,
    addDocument,
    addDocumentFromFile,
    addDocumentFromUrl,
    addNoteToKnowledge,
    deleteDocument,
    selectFiles
  } = useKnowledgeStore()

  const { notes, loadNotes } = useItemStore()
  const { currentNotebook } = useNotebookStore()
  const { openSettings } = useUIStore()

  // 加载设置
  useEffect(() => {
    const loadModelSettings = async () => {
      const embModel = await window.api.settings.get('defaultEmbeddingModel')
      const chatModel = await window.api.settings.get('defaultChatModel')
      setDefaultEmbeddingModel(embModel)
      setDefaultChatModel(chatModel)
    }
    loadModelSettings()

    const unsubscribe = window.api.settings.onSettingsChange((newSettings) => {
      if (newSettings.defaultEmbeddingModel !== undefined) {
        setDefaultEmbeddingModel(newSettings.defaultEmbeddingModel)
      }
      if (newSettings.defaultChatModel !== undefined) {
        setDefaultChatModel(newSettings.defaultChatModel)
      }
    })

    return unsubscribe
  }, [])

  // 设置监听器
  useEffect(() => {
    const cleanup = setupKnowledgeListeners()
    return cleanup
  }, [])

  // 加载文档和笔记
  useEffect(() => {
    if (notebookId) {
      loadDocuments(notebookId)
      loadStats(notebookId)
      loadNotes(notebookId)
    }
  }, [notebookId, loadDocuments, loadStats, loadNotes])

  // 当 notebook 切换时清空选中的文档
  useEffect(() => {
    setSelectedDocument(null)
  }, [notebookId])

  // 处理文件上传
  const handleFileUpload = useCallback(async () => {
    if (!notebookId) return
    if (!defaultEmbeddingModel) {
      alert(t('noEmbeddingModelConfigured'))
      return
    }

    const files = await selectFiles()
    for (const filePath of files) {
      await addDocumentFromFile(notebookId, filePath)
    }
    setShowAddMenu(false)
  }, [notebookId, defaultEmbeddingModel, selectFiles, addDocumentFromFile, t])

  // 处理 URL 导入
  const handleUrlImport = useCallback(
    async (data: { url?: string }) => {
      if (!notebookId || !data.url) return
      if (!defaultEmbeddingModel) {
        alert(t('noEmbeddingModelConfigured'))
        setModalType(null)
        return
      }

      await addDocumentFromUrl(notebookId, data.url)
      setModalType(null)
    },
    [notebookId, defaultEmbeddingModel, addDocumentFromUrl, t]
  )

  // 处理文本粘贴
  const handleTextPaste = useCallback(
    async (data: { title?: string; content?: string }) => {
      if (!notebookId || !data.title || !data.content) return
      if (!defaultEmbeddingModel) {
        alert(t('noEmbeddingModelConfigured'))
        setModalType(null)
        return
      }

      await addDocument(notebookId, {
        title: data.title,
        type: 'text',
        content: data.content
      })
      setModalType(null)
    },
    [notebookId, defaultEmbeddingModel, addDocument, t]
  )

  // 处理笔记导入
  const handleNoteImport = useCallback(
    async (data: { noteId?: string }) => {
      if (!notebookId || !data.noteId) return
      if (!defaultEmbeddingModel) {
        alert(t('noEmbeddingModelConfigured'))
        setModalType(null)
        return
      }

      try {
        await addNoteToKnowledge(notebookId, data.noteId)
        setModalType(null)
      } catch (error) {
        const errorMessage = (error as Error).message || ''
        if (errorMessage.toLowerCase().includes('empty')) {
          alert(t('emptyNoteCannotImport'))
        } else {
          alert(errorMessage || t('embeddingFailed', { title: '' }))
        }
        setModalType(null)
      }
    },
    [notebookId, defaultEmbeddingModel, addNoteToKnowledge, t]
  )

  const handleDelete = useCallback(
    async (documentId: string) => {
      if (!notebookId) return
      await deleteDocument(notebookId, documentId)
    },
    [notebookId, deleteDocument]
  )

  const handleOpenSettings = useCallback(() => {
    openSettings()
  }, [openSettings])

  const handleOpenSource = useCallback(async (documentId: string) => {
    try {
      await window.api.knowledge.openSource(documentId)
    } catch (error) {
      console.error('Error opening source:', error)
    }
  }, [])

  const handleSelectDocument = useCallback(
    (document: KnowledgeDocument) => {
      if (document.type === 'text' || document.type === 'note') {
        setSelectedDocument(document)
      } else {
        handleOpenSource(document.id)
      }
    },
    [handleOpenSource]
  )

  const handleBack = useCallback(() => {
    setSelectedDocument(null)
  }, [])

  const handleModalSubmit = useCallback(
    (data: { title?: string; content?: string; url?: string; noteId?: string }) => {
      if (modalType === 'url') {
        handleUrlImport(data)
      } else if (modalType === 'text') {
        handleTextPaste(data)
      } else if (modalType === 'note') {
        handleNoteImport(data)
      }
    },
    [modalType, handleUrlImport, handleTextPaste, handleNoteImport]
  )

  // Determine provider model type
  const isLocalModel = defaultChatModel?.toLowerCase().includes('ollama') || defaultChatModel?.toLowerCase().includes('local')
  const hasActiveModel = Boolean(defaultChatModel)

  return (
    <Card className="flex flex-col rounded-xl border border-border/80 bg-card/60 overflow-hidden h-full shadow-2xs">
      {selectedDocument ? (
        <DocumentViewerPanel
          key={selectedDocument.id}
          document={selectedDocument}
          onBack={handleBack}
        />
      ) : (
        <>
          {/* Top Course Card Header */}
          <div className="p-3 border-b border-border/60 bg-card/40">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 bg-primary/10 text-primary rounded-lg">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-foreground truncate tracking-tight">
                  {currentNotebook?.title || t('notebook', { ns: 'notebook' })}
                </h2>
                <p className="text-xs text-muted-foreground truncate">
                  {t('documents', { count: documents.length })}
                </p>
              </div>
            </div>
          </div>

          {/* Section Header: Materials */}
          <div className="px-3 py-2 flex items-center justify-between border-b border-border/40 bg-muted/20">
            <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
              {t('knowledgeBase')}
            </span>

            <div className="relative" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
              <Button
                onClick={() => setShowAddMenu(!showAddMenu)}
                disabled={!defaultEmbeddingModel}
                variant="ghost"
                size="icon"
                className="w-7 h-7 text-primary hover:bg-primary/10 rounded-md"
                title={!defaultEmbeddingModel ? t('noEmbeddingModelConfigured') : t('addSource')}
              >
                <Plus className="w-4 h-4" />
              </Button>

              {/* Add Material Dropdown Menu */}
              {showAddMenu && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-popover border border-border rounded-xl shadow-lg overflow-hidden z-20 p-1">
                  <Button
                    onClick={handleFileUpload}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs font-medium rounded-lg gap-2 text-foreground hover:bg-accent"
                  >
                    <FileUp className="w-3.5 h-3.5 text-primary" />
                    {t('uploadFile')}
                  </Button>
                  <Button
                    onClick={() => {
                      setModalType('url')
                      setShowAddMenu(false)
                    }}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs font-medium rounded-lg gap-2 text-foreground hover:bg-accent"
                  >
                    <Globe className="w-3.5 h-3.5 text-primary" />
                    {t('importUrl')}
                  </Button>
                  <Button
                    onClick={() => {
                      setModalType('text')
                      setShowAddMenu(false)
                    }}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs font-medium rounded-lg gap-2 text-foreground hover:bg-accent"
                  >
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    {t('pasteText')}
                  </Button>
                  <Button
                    onClick={() => {
                      setModalType('note')
                      setShowAddMenu(false)
                    }}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs font-medium rounded-lg gap-2 text-foreground hover:bg-accent"
                  >
                    <StickyNote className="w-3.5 h-3.5 text-primary" />
                    {t('importNote')}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Indexing Progress */}
          <IndexingProgress />

          {/* Documents / Materials List */}
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center py-10">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <ScrollArea className="flex-1">
              <DocumentList
                documents={documents}
                hasEmbeddingModel={!!defaultEmbeddingModel}
                onDeleteDocument={handleDelete}
                onSelectDocument={handleSelectDocument}
                onOpenSettings={handleOpenSettings}
                onUploadFile={handleFileUpload}
                onOpenModal={(type) => {
                  setModalType(type)
                  setShowAddMenu(false)
                }}
              />
            </ScrollArea>
          )}

          {/* Persistent Bottom Section: Provider Status & Settings */}
          <div className="p-2.5 border-t border-border/60 bg-card/40 mt-auto">
            <div
              onClick={handleOpenSettings}
              className="flex items-center justify-between p-2 rounded-lg bg-muted/40 hover:bg-muted/70 border border-border/50 cursor-pointer transition-colors"
              title="Click to configure AI models and settings"
            >
              <div className="flex items-center gap-2 min-w-0">
                {isLocalModel ? (
                  <div className="p-1 bg-success/15 text-success rounded-md shrink-0">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="p-1 bg-secondary/15 text-secondary rounded-md shrink-0">
                    <Cloud className="w-3.5 h-3.5" />
                  </div>
                )}
                <div className="min-w-0 flex flex-col">
                  <span className="text-xs font-semibold text-foreground truncate">
                    {hasActiveModel
                      ? isLocalModel
                        ? 'Local Model'
                        : 'Cloud Model'
                      : 'No Model Selected'}
                  </span>
                  <span className="text-xs text-muted-foreground truncate">
                    {defaultChatModel || 'Configure in settings'}
                  </span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="w-6 h-6 text-muted-foreground hover:text-foreground shrink-0"
              >
                <Settings className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Modal for adding source */}
      {modalType && modalType !== 'file' && (
        <AddSourceModal
          key={modalType}
          type={modalType}
          isOpen={true}
          onClose={() => setModalType(null)}
          onSubmit={handleModalSubmit}
          isLoading={isIndexing}
          notes={notes
            .filter((n) => n.content.trim().length > 0)
            .map((n) => ({ id: n.id, title: n.title }))}
        />
      )}

      {/* Close dropdown on outside click */}
      {showAddMenu && <div className="fixed inset-0 z-10" onClick={() => setShowAddMenu(false)} />}
    </Card>
  )
}
