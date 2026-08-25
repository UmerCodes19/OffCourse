import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight, RotateCw, HelpCircle, CheckCircle2, Layers } from 'lucide-react'
import type { AnkiCardItem } from '../../../../../shared/types'
import { Button } from '../../ui/button'
import { Badge } from '../../ui/badge'
import { cn } from '../../../lib/utils'

interface FlashcardViewProps {
  cards: AnkiCardItem[]
  onClose: () => void
}

export default function FlashcardView({ cards, onClose }: FlashcardViewProps) {
  const { t } = useTranslation('anki')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6">
        <div className="max-w-xs w-full p-6 rounded-2xl bg-card border border-border/80 text-center flex flex-col items-center gap-3 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-chart-2/15 text-chart-2 border border-chart-2/30 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-foreground tracking-tight">{t('noCards')}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No flashcards in this deck yet.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onClose} className="rounded-xl text-xs mt-1">
            {t('back')}
          </Button>
        </div>
      </div>
    )
  }

  // Earned Completion Screen when user finishes all cards
  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 md:p-8 animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
        <div className="max-w-sm w-full p-8 rounded-2xl bg-card border border-border text-center flex flex-col items-center gap-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-chart-2/15 text-chart-2 border border-chart-2/30 flex items-center justify-center shadow-2xs">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              You've gone through all {cards.length} cards.
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Solid work on active recall. Ready for another round or back to your course?
            </p>
          </div>
          <div className="flex gap-3 w-full pt-2">
            <Button
              variant="outline"
              onClick={() => {
                setCurrentIndex(0)
                setIsFlipped(false)
                setIsFinished(false)
              }}
              className="flex-1 rounded-xl text-xs font-medium gap-1.5"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Review Again</span>
            </Button>
            <Button
              onClick={onClose}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-xs font-medium"
            >
              Done
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const currentCard = cards[currentIndex]
  const progress = ((currentIndex + 1) / cards.length) * 100

  // 获取卡片的正面内容
  const getFrontContent = (card: AnkiCardItem): string => {
    switch (card.type) {
      case 'basic':
        return card.front
      case 'cloze':
        return card.text.replace(/\{\{c\d+::(.*?)\}\}/g, '[...]')
      case 'fill-blank':
        return card.sentence
    }
  }

  // 获取卡片的背面内容
  const getBackContent = (card: AnkiCardItem): string => {
    switch (card.type) {
      case 'basic':
        return card.back
      case 'cloze':
        return card.text
      case 'fill-blank':
        return `${card.sentence}\n\n${t('answer')}: ${card.answer}`
    }
  }

  const handleNext = () => {
    setIsFlipped(false)
    if (currentIndex === cards.length - 1) {
      setIsFinished(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    setIsFlipped(false)
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.repeat) return

    switch (e.key) {
      case ' ':
      case 'Enter':
        e.preventDefault()
        handleFlip()
        break
      case 'ArrowRight':
        e.preventDefault()
        handleNext()
        break
      case 'ArrowLeft':
        e.preventDefault()
        handlePrevious()
        break
    }
  }

  return (
    <div
      className="flex flex-col h-full focus:outline-none select-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Flashcard with 3D Flip Animation */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-8">
        <div
          className="w-full max-w-xl h-84 md:h-96 [perspective:1000px] cursor-pointer"
          onClick={handleFlip}
          title="Click or press Space to flip"
        >
          <div
            className={cn(
              'relative w-full h-full transition-transform duration-400 ease-out [transform-style:preserve-3d]',
              isFlipped && '[transform:rotateY(180deg)]'
            )}
          >
            {/* FRONT FACE */}
            <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl bg-card border border-border/80 p-8 flex flex-col justify-between shadow-2xs hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="bg-muted text-muted-foreground gap-1 text-xs">
                  <HelpCircle className="w-3 h-3" />
                  {t('question')}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <RotateCw className="w-3 h-3" />
                  Click to flip
                </span>
              </div>

              <div className="my-auto text-center py-4">
                <p className="text-xl md:text-2xl font-semibold text-foreground tracking-tight whitespace-pre-wrap leading-relaxed">
                  {getFrontContent(currentCard)}
                </p>
              </div>

              <div className="text-center">
                <span className="text-xs text-muted-foreground/80">Space / Click to reveal answer</span>
              </div>
            </div>

            {/* BACK FACE */}
            <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-card border border-primary/50 p-8 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between">
                <Badge variant="default" className="bg-primary text-primary-foreground gap-1 text-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  {t('answer')}
                </Badge>
                <span className="text-xs text-primary flex items-center gap-1">
                  <RotateCw className="w-3 h-3" />
                  Click to flip
                </span>
              </div>

              <div className="my-auto text-center py-4">
                <p className="text-xl md:text-2xl font-semibold text-foreground tracking-tight whitespace-pre-wrap leading-relaxed">
                  {getBackContent(currentCard)}
                </p>
              </div>

              <div className="text-center">
                <span className="text-xs text-muted-foreground/80">Press Arrow Keys to navigate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar & Counter */}
      <div className="px-8 space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>Card {currentIndex + 1} of {cards.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-center gap-4 p-5 border-t border-border/60 mt-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrevious}
          disabled={cards.length <= 1}
          aria-label="Previous card"
          className="rounded-xl w-9 h-9"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <Button
          variant="default"
          onClick={handleFlip}
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-5 text-xs font-medium shadow-2xs gap-2"
        >
          <RotateCw className="w-3.5 h-3.5" />
          {isFlipped ? t('showQuestion') : t('showAnswer')}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          disabled={cards.length <= 1}
          aria-label="Next card"
          className="rounded-xl w-9 h-9"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
