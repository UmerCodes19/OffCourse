import { useTranslation } from 'react-i18next'
import DOMPurify from 'dompurify'
import type { AnkiCardItem } from '../../../../../shared/types'
import { Card, CardContent, CardHeader } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { ScrollArea } from '../../ui/scroll-area'
import { Separator } from '../../ui/separator'
import { Layers } from 'lucide-react'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '../../ui/empty'

interface AnkiCardListProps {
  cards: AnkiCardItem[]
}

export default function AnkiCardList({ cards }: AnkiCardListProps) {
  const { t } = useTranslation('anki')

  const getCardTypeLabel = (type: string): string => {
    const typeMap: Record<string, string> = {
      basic: t('basicCard'),
      cloze: t('clozeCard'),
      'fill-blank': t('fillBlankCard')
    }
    return typeMap[type] || type
  }

  const getCardTypeBadgeClass = (type: string): string => {
    const colorMap: Record<string, string> = {
      basic: 'bg-chart-1 text-white border-transparent',
      cloze: 'bg-chart-2 text-white border-transparent',
      'fill-blank': 'bg-chart-3 text-white border-transparent'
    }
    return colorMap[type] || 'bg-muted text-foreground'
  }

  const renderCardContent = (card: AnkiCardItem): React.ReactNode => {
    switch (card.type) {
      case 'basic':
        return (
          <div className="space-y-3">
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {t('question')}
              </div>
              <div className="text-sm font-medium text-foreground leading-relaxed">{card.front}</div>
            </div>
            <Separator className="bg-border/60" />
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {t('answer')}
              </div>
              <div className="text-sm font-medium text-primary leading-relaxed">{card.back}</div>
            </div>
          </div>
        )
      case 'cloze':
        return (
          <div className="space-y-3">
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {t('clozeText')}
              </div>
              <div
                className="text-sm font-medium text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    card.text.replace(
                      /\{\{c\d+::(.*?)\}\}/g,
                      '<span class="font-bold text-primary underline">$1</span>'
                    )
                  )
                }}
              />
            </div>
            {card.backExtra && (
              <>
                <Separator className="bg-border/60" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    {t('extraInfo')}
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{card.backExtra}</div>
                </div>
              </>
            )}
          </div>
        )
      case 'fill-blank':
        return (
          <div className="space-y-3">
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {t('sentence')}
              </div>
              <div
                className="text-sm font-medium text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    card.sentence.replace(
                      /_{3,}/g,
                      '<span class="font-bold text-primary underline">_____</span>'
                    )
                  )
                }}
              />
            </div>
            <Separator className="bg-border/60" />
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {t('answer')}
              </div>
              <div className="text-sm font-bold text-primary">{card.answer}</div>
              {card.hint && (
                <div className="text-xs text-muted-foreground mt-1">
                  {t('hint')}: {card.hint}
                </div>
              )}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="h-full">
      <ScrollArea className="h-full">
        <div className="p-6 space-y-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-between pb-3 border-b border-border/60">
            <h2 className="text-xl font-bold text-foreground tracking-tight">{t('cardList')}</h2>
            <Badge variant="secondary" className="text-xs px-2.5 py-0.5 rounded-lg">
              {cards.length} {t('cards')}
            </Badge>
          </div>

          {cards.length === 0 ? (
            <div className="py-12">
              <Empty className="max-w-xs mx-auto bg-card border border-border/80 p-6 rounded-2xl">
                <EmptyHeader className="gap-2">
                  <EmptyMedia variant="icon" className="bg-primary/10 text-primary w-10 h-10 rounded-xl mb-1">
                    <Layers className="w-5 h-5" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold text-foreground">
                    {t('noCards')}
                  </EmptyTitle>
                  <EmptyDescription className="text-xs text-muted-foreground">
                    Generate revision cards from your course materials.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : (
            <div className="grid gap-3">
              {cards.map((card, index) => (
                <Card key={card.id} className="hover:border-primary/40 hover:shadow-xs transition-all">
                  <CardHeader className="pb-2 pt-4 px-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">#{index + 1}</span>
                        <Badge className={`${getCardTypeBadgeClass(card.type)} text-xs rounded-md`}>
                          {getCardTypeLabel(card.type)}
                        </Badge>
                        {card.tags && card.tags.length > 0 && (
                          <div className="flex gap-1">
                            {card.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="outline" className="text-xs rounded-md">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      {card.metadata?.difficulty && (
                        <Badge variant="outline" className="text-xs capitalize">
                          {t(card.metadata.difficulty)}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="px-5 pb-4">{renderCardContent(card)}</CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
