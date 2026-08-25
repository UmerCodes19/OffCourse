import { ReactElement, useEffect, useRef } from 'react'
import { PenLine, BookOpenCheck, HelpCircle, Lightbulb } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ChatMessage } from '../../../../../shared/types/chat'
import MessageItem from './MessageItem'
import { ScrollArea } from '../../ui/scroll-area'

interface MessageListProps {
  messages: ChatMessage[]
  onSelectPrompt?: (prompt: string) => void
}

export default function MessageList({ messages, onSelectPrompt }: MessageListProps): ReactElement {
  const bottomRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  // 自动滚动到底部
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  // Conversational Launchpad matching VOICE_COPY_GUIDE.md & BRAND_PHILOSOPHY.md
  if (messages.length === 0) {
    return (
      <ScrollArea className="h-full">
        <div className="flex flex-col items-center justify-center min-h-full p-4 sm:p-6 py-10">
          <div className="max-w-md w-full space-y-6 text-center animate-in fade-in-0 slide-in-from-bottom-2 duration-200 ease-out motion-reduce:animate-none">
            {/* Header & Brand Study Journal Icon */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-2xs">
                <PenLine className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                {t('ui:newChat')}
              </h3>
            </div>

            {/* Clickable Starter Prompt Chips */}
            <div className="space-y-2 text-left">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-1">
                Suggested Prompts
              </span>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPrompt?.(
                      'Summarize the core takeaways and key definitions from these course materials.'
                    )
                  }
                  className="p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 hover:bg-muted/40 transition-all text-left flex items-center gap-3 cursor-pointer group shadow-2xs"
                >
                  <BookOpenCheck className="w-4 h-4 text-secondary shrink-0" />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    Summarize Core Takeaways
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPrompt?.(
                      'What are 3 high-probability exam questions based on these lecture slides?'
                    )
                  }
                  className="p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 hover:bg-muted/40 transition-all text-left flex items-center gap-3 cursor-pointer group shadow-2xs"
                >
                  <HelpCircle className="w-4 h-4 text-chart-2 shrink-0" />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    Predict Exam Questions
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPrompt?.(
                      'Explain the most challenging concept from this material in simple, step-by-step terms.'
                    )
                  }
                  className="p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 hover:bg-muted/40 transition-all text-left flex items-center gap-3 cursor-pointer group shadow-2xs"
                >
                  <Lightbulb className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    Explain in Plain Terms
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    )
  }

  // 消息列表
  return (
    <ScrollArea className="h-full">
      <div className="px-4 py-6 pb-32">
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
          {/* 滚动锚点 */}
          <div ref={bottomRef} />
        </div>
      </div>
    </ScrollArea>
  )
}
