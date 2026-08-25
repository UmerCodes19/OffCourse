import { useState, useEffect, useRef, ReactElement } from 'react'
import {
  Send,
  StopCircle,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Settings
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useChatStore } from '../../store/chatStore'
import { useNotebookStore } from '../../store/notebookStore'
import { useUIStore } from '../../store/uiStore'
import MessageList from './chat/MessageList'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Card } from '../ui/card'
import { PanelHeader } from '../ui/panel-header'

interface ProcessPanelProps {
  onToggleLeft?: () => void
  onToggleRight?: () => void
  isLeftCollapsed?: boolean
  isRightCollapsed?: boolean
}

export default function ProcessPanel({
  onToggleLeft,
  onToggleRight,
  isLeftCollapsed = false,
  isRightCollapsed = false
}: ProcessPanelProps = {}): ReactElement {
  const { t } = useTranslation('ui')
  const [input, setInput] = useState('')
  const [hasProvider, setHasProvider] = useState(true)
  const [defaultChatModel, setDefaultChatModel] = useState<string | null>(null)
  const { currentSession, messages, isNotebookStreaming, sendMessage, abortMessage } =
    useChatStore()
  const { currentNotebook, updateNotebook } = useNotebookStore()
  const { openSettings } = useUIStore()

  const [editingTitle, setEditingTitle] = useState('')
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const currentNotebookId = currentSession?.notebookId
  const isCurrentNotebookStreaming = currentNotebookId
    ? isNotebookStreaming(currentNotebookId)
    : false
  const canSend =
    currentSession && !isCurrentNotebookStreaming && input.trim() && hasProvider && defaultChatModel
  const canStop = currentSession && isCurrentNotebookStreaming

  // Check if there are available providers and get default model
  const checkProvider = async (): Promise<void> => {
    try {
      const providers = await window.api.getAllProviderConfigs()
      const hasEnabledProvider = providers.some((p) => p.enabled)
      setHasProvider(hasEnabledProvider)

      // Get default chat model
      const defaultModel = await window.api.settings.get('defaultChatModel')
      setDefaultChatModel(defaultModel || null)
    } catch (error) {
      console.error('Failed to check Provider configuration:', error)
      setHasProvider(false)
      setDefaultChatModel(null)
    }
  }

  // Add useEffect listeners
  useEffect(() => {
    // 1. Check on page load
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void checkProvider()

    // 2. Listen for Provider configuration change events
    const cleanup = window.api.onProviderConfigChanged(() => {
      void checkProvider()
    })

    // 3. Listen for settings change events
    const cleanupSettings = window.api.settings.onSettingsChange((newSettings) => {
      setDefaultChatModel(newSettings.defaultChatModel || null)
    })

    return () => {
      cleanup()
      cleanupSettings()
    }
  }, [])

  const handleSend = (): void => {
    if (!canSend) return

    sendMessage(currentSession.id, input.trim())
    setInput('')
  }

  const handleStop = async (): Promise<void> => {
    if (!canStop || !currentNotebookId) return
    await abortMessage(currentNotebookId)
  }

  // 使用 ref 存储 handleSend 函数的引用，避免事件监听器频繁重注册
  const handleSendRef = useRef<() => void>(() => {})

  // 保持 ref 指向最新的 handleSend 函数
  useEffect(() => {
    handleSendRef.current = handleSend
  })

  // 监听发送消息快捷键（只注册一次）
  useEffect(() => {
    const handleSendShortcut = () => {
      handleSendRef.current()
    }

    window.addEventListener('shortcut:send-message', handleSendShortcut)

    return () => {
      window.removeEventListener('shortcut:send-message', handleSendShortcut)
    }
  }, [])

  // 监听面板切换快捷键（与顶部按钮共用逻辑）
  useEffect(() => {
    if (!onToggleLeft && !onToggleRight) return

    const handleToggleKnowledgeBase = () => {
      onToggleLeft?.()
    }

    const handleToggleCreativeSpace = () => {
      onToggleRight?.()
    }

    window.addEventListener('shortcut:toggle-knowledge-base', handleToggleKnowledgeBase)
    window.addEventListener('shortcut:toggle-creative-space', handleToggleCreativeSpace)

    return () => {
      window.removeEventListener('shortcut:toggle-knowledge-base', handleToggleKnowledgeBase)
      window.removeEventListener('shortcut:toggle-creative-space', handleToggleCreativeSpace)
    }
  }, [onToggleLeft, onToggleRight])

  // 处理输入框按键事件
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // 处理输入框内容变化，自动调整高度
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
    setInput(e.target.value)

    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }

  // 处理开始编辑标题
  const handleStartEditTitle = (): void => {
    if (currentNotebook) {
      setEditingTitle(currentNotebook.title)
      setIsEditingTitle(true)
    }
  }

  // 处理保存标题
  const handleSaveTitle = async (): Promise<void> => {
    if (currentNotebook && editingTitle.trim()) {
      try {
        await updateNotebook(currentNotebook.id, {
          title: editingTitle.trim()
        })
      } catch (error) {
        console.error('Failed to update notebook title:', error)
      }
    }
    setIsEditingTitle(false)
  }

  // 处理取消编辑标题
  const handleCancelEditTitle = (): void => {
    setIsEditingTitle(false)
    setEditingTitle('')
  }

  // 处理标题输入框按键事件
  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      void handleSaveTitle()
    } else if (e.key === 'Escape') {
      handleCancelEditTitle()
    }
  }

  return (
    <Card className="flex flex-col rounded-xl border border-border/80 bg-card/60 overflow-hidden h-full mx-0 shadow-2xs">
      <PanelHeader
        draggable
        left={
          onToggleLeft && (
            <Button
              onClick={onToggleLeft}
              variant="ghost"
              size="icon"
              className="w-8 h-8 shrink-0"
              style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
              title={isLeftCollapsed ? '展开知识库' : '折叠知识库'}
            >
              {isLeftCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </Button>
          )
        }
        center={
          currentNotebook ? (
            isEditingTitle ? (
              <Input
                type="text"
                value={editingTitle}
                onChange={(e) => setEditingTitle(e.target.value)}
                onBlur={handleSaveTitle}
                onKeyDown={handleTitleKeyDown}
                autoFocus
                className="text-sm font-medium bg-transparent border-0 text-center min-w-0 max-w-full p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
              />
            ) : (
              <Button
                onClick={handleStartEditTitle}
                variant="ghost"
                className="text-sm font-medium h-auto p-0 truncate w-full select-none"
                style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
                title={t('clickToEditTitle')}
              >
                {currentNotebook.title}
              </Button>
            )
          ) : (
            <span className="text-sm text-muted-foreground select-none">
              {t('selectOrCreateNotebook')}
            </span>
          )
        }
        right={
          onToggleRight && (
            <Button
              onClick={onToggleRight}
              variant="ghost"
              size="icon"
              className="w-8 h-8 shrink-0"
              style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
              title={isRightCollapsed ? '展开笔记' : '折叠笔记'}
            >
              {isRightCollapsed ? (
                <PanelRightOpen className="w-4 h-4" />
              ) : (
                <PanelRightClose className="w-4 h-4" />
              )}
            </Button>
          )
        }
      />

      {/* 对话消息展示区域 - flex-1 占据中间区域 */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <MessageList
          messages={messages}
          onSelectPrompt={(prompt) => {
            setInput(prompt)
            textareaRef.current?.focus()
          }}
        />
      </div>

      {/* 底部输入区域 - 结构化固定在底部 */}
      <div className="shrink-0 p-3 border-t border-border/60 bg-card/80 backdrop-blur-sm select-none">
        {!hasProvider || !defaultChatModel ? (
          <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border/80 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
              <span>Connect an AI model in Settings to get started.</span>
            </div>
            <Button
              onClick={() => openSettings()}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs rounded-xl px-3 py-1 h-7 font-medium shrink-0 ml-2 gap-1.5 shadow-2xs"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </Button>
          </div>
        ) : (
          <div className="relative bg-card rounded-xl border border-border/90 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all shadow-xs">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={!currentSession ? t('selectSession') : t('inputMessage')}
              disabled={!currentSession || isCurrentNotebookStreaming}
              rows={1}
              className="w-full bg-transparent border-0 pl-3.5 pr-12 py-2.5 text-xs text-foreground placeholder:text-muted-foreground resize-none focus-visible:ring-0 focus-visible:ring-offset-0 overflow-y-auto min-h-[64px] max-h-[200px] themed-scrollbar select-text leading-relaxed"
            />

            {/* 发送/停止按钮 */}
            {isCurrentNotebookStreaming ? (
              <Button
                onClick={handleStop}
                disabled={!canStop}
                title="Stop"
                variant="destructive"
                size="icon"
                className="absolute right-2 bottom-2 w-7 h-7 rounded-lg"
              >
                <StopCircle className="w-3.5 h-3.5" />
              </Button>
            ) : (
              <Button
                onClick={handleSend}
                disabled={!canSend}
                title="Send"
                size="icon"
                className="absolute right-2 bottom-2 w-7 h-7 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-30 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
