import { ReactElement, useRef, useEffect, useState } from 'react'
import { FileText, Globe, FileUp, StickyNote, Trash2, Loader2, Database } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { KnowledgeDocument } from '../../../../../shared/types/knowledge'
import { Button } from '../../ui/button'
import ConfirmDialog from '../../common/ConfirmDialog'
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent
} from '../../ui/empty'

interface DocumentListProps {
  documents: KnowledgeDocument[]
  hasEmbeddingModel: boolean
  onDeleteDocument: (documentId: string) => void
  onSelectDocument: (document: KnowledgeDocument) => void
  onOpenSettings: () => void
  onUploadFile?: () => void
  onOpenModal?: (type: 'url' | 'text' | 'note') => void
}

export default function DocumentList({
  documents,
  hasEmbeddingModel,
  onDeleteDocument,
  onSelectDocument,
  onOpenSettings,
  onUploadFile,
  onOpenModal
}: DocumentListProps): ReactElement {
  const { t } = useTranslation('ui')

  // 未配置嵌入模型的提示
  if (!hasEmbeddingModel && documents.length === 0) {
    return (
      <div className="p-3 h-full flex flex-col justify-center">
        <div className="bg-card border border-border p-6 rounded-2xl text-center space-y-3 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-muted text-muted-foreground mx-auto flex items-center justify-center">
            <Database className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-foreground tracking-tight">
              {t('noEmbeddingModelConfigured')}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('noEmbeddingModelConfiguredDesc')}
            </p>
          </div>
          <Button
            onClick={onOpenSettings}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs rounded-xl font-medium px-4"
          >
            {t('goToSettings')}
          </Button>
        </div>
      </div>
    )
  }

  // Bolder Ingestion Launchpad matching VOICE_COPY_GUIDE.md & BRAND_PHILOSOPHY.md
  if (documents.length === 0) {
    return (
      <div className="p-3 h-full flex flex-col justify-between space-y-4 animate-in fade-in-0 slide-in-from-bottom-2 duration-250 ease-out motion-reduce:animate-none">
        {/* Dropzone Header Box */}
        <div
          onClick={onUploadFile}
          className="border-2 border-dashed border-border/90 hover:border-primary/60 bg-card/60 hover:bg-card rounded-2xl p-5 text-center flex flex-col items-center gap-3 transition-all cursor-pointer group shadow-2xs"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
            <FileUp className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-foreground tracking-tight">
              Add your course materials
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed px-1">
              {t('noDocumentsDesc')}
            </p>
          </div>
          <span className="inline-flex items-center text-xs font-semibold text-primary gap-1 group-hover:underline">
            Choose PDF or Slides
          </span>
        </div>

        {/* 4 Quick Ingestion Actions */}
        <div className="space-y-1.5">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-1">
            Import Methods
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onUploadFile}
              className="flex items-center gap-2 p-2.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 hover:bg-accent text-left transition-all cursor-pointer group"
            >
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <FileUp className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary truncate">
                PDF / Slides
              </span>
            </button>

            <button
              onClick={() => onOpenModal?.('text')}
              className="flex items-center gap-2 p-2.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 hover:bg-accent text-left transition-all cursor-pointer group"
            >
              <div className="p-1.5 rounded-lg bg-secondary/10 text-secondary">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary truncate">
                Paste Text
              </span>
            </button>

            <button
              onClick={() => onOpenModal?.('url')}
              className="flex items-center gap-2 p-2.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 hover:bg-accent text-left transition-all cursor-pointer group"
            >
              <div className="p-1.5 rounded-lg bg-chart-2/15 text-chart-2">
                <Globe className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary truncate">
                Web URL
              </span>
            </button>

            <button
              onClick={() => onOpenModal?.('note')}
              className="flex items-center gap-2 p-2.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 hover:bg-accent text-left transition-all cursor-pointer group"
            >
              <div className="p-1.5 rounded-lg bg-chart-5/15 text-chart-5">
                <StickyNote className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary truncate">
                Import Note
              </span>
            </button>
          </div>
        </div>

        {/* Privacy reassurance pill */}
        <div className="p-2 rounded-xl bg-muted/40 border border-border/40 text-xs text-muted-foreground text-center">
          100% private &amp; local semantic indexing
        </div>
      </div>
    )
  }

  return (
    <div className="p-2 space-y-1.5">
      {documents.map((doc) => (
        <DocumentItem
          key={doc.id}
          document={doc}
          onDelete={onDeleteDocument}
          onSelect={onSelectDocument}
        />
      ))}
    </div>
  )
}

// 文档项组件
interface DocumentItemProps {
  document: KnowledgeDocument
  onDelete: (id: string) => void
  onSelect: (document: KnowledgeDocument) => void
}

function DocumentItem({ document, onDelete, onSelect }: DocumentItemProps): ReactElement {
  const { t } = useTranslation('ui')
  const hasShownErrorRef = useRef(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  const getTypeIcon = () => {
    const iconClass = 'w-4 h-4 text-primary shrink-0'
    switch (document.type) {
      case 'file':
        return <FileUp className={iconClass} />
      case 'url':
        return <Globe className={iconClass} />
      case 'note':
        return <StickyNote className={iconClass} />
      default:
        return <FileText className={iconClass} />
    }
  }

  // 显示失败提示（仅一次）
  useEffect(() => {
    if (document.status === 'failed' && !hasShownErrorRef.current) {
      hasShownErrorRef.current = true
      alert(t('embeddingFailed', { title: document.title }))
    }
  }, [document.status, document.title, t])

  const handleConfirmDelete = () => {
    onDelete(document.id)
  }

  return (
    <div
      onClick={() => onSelect(document)}
      className="group grid grid-cols-[auto_1fr_auto] gap-2.5 items-center p-2.5 rounded-lg border border-transparent hover:border-border/60 hover:bg-card bg-card/40 transition-all cursor-pointer select-none"
    >
      <div className="p-1.5 bg-muted/60 rounded-md">
        {getTypeIcon()}
      </div>

      {/* 内容列 */}
      <div className="min-w-0 flex flex-col gap-0.5">
        <h3 className="text-xs font-semibold text-foreground truncate">{document.title}</h3>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <span>{document.chunkCount} chunks</span>
          {document.status === 'processing' && (
            <span className="text-primary flex items-center gap-1 ml-1 font-medium">
              <Loader2 className="w-3 h-3 animate-spin" />
              {t('indexing')}
            </span>
          )}
        </p>
      </div>

      {/* 删除按钮列 */}
      <Button
        onClick={(e) => {
          e.stopPropagation()
          setIsDeleteDialogOpen(true)
        }}
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-100 w-7 h-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-opacity"
        title={t('deleteDocument')}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </Button>

      {/* 删除确认对话框 */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title={t('deleteDocument')}
        message={t('confirmDeleteDocument')}
      />
    </div>
  )
}
