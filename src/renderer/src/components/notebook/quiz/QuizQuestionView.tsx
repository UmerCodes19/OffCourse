import { useState } from 'react'
import { Lightbulb, CheckCircle2, XCircle, ArrowRight, ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useQuizStore } from '../../../store/quizStore'
import type { QuizQuestion } from '../../../../../shared/types/quiz'
import { Button } from '../../ui/button'
import { cn } from '../../../lib/utils'

export default function QuizQuestionView() {
  const { t } = useTranslation('quiz')
  const {
    currentQuiz,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    answers,
    setAnswer,
    showHints,
    toggleHint,
    getTotalQuestions,
    setResultMode,
    isReviewMode
  } = useQuizStore()

  const [showExplanation, setShowExplanation] = useState(false)

  if (!currentQuiz) return null

  const questions = currentQuiz.questionsData as any as QuizQuestion[]
  const currentQuestion = questions[currentQuestionIndex]
  const totalQuestions = getTotalQuestions()
  const selectedAnswer = answers[currentQuestion.id]
  const showHint = showHints[currentQuestion.id] || false

  // 查看详情模式下，始终显示解析
  const shouldShowExplanation = isReviewMode || showExplanation

  const handleSelectAnswer = (answerIndex: number) => {
    // 查看详情模式下不允许修改答案
    if (isReviewMode) return

    if (!showExplanation) {
      setAnswer(currentQuestion.id, answerIndex)
      setShowExplanation(true)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      if (!isReviewMode) {
        setShowExplanation(false)
      }
    } else {
      // 最后一题，显示结果
      setResultMode(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      if (!isReviewMode) {
        setShowExplanation(false)
      }
    }
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer
  const correctOptionLetter = String.fromCharCode(65 + currentQuestion.correctAnswer)

  return (
    <div className="h-full flex flex-col p-6 md:p-8 max-w-3xl mx-auto w-full">
      <div className="w-full flex flex-col gap-5 h-full">
        {/* Header with progress */}
        <div className="flex justify-between items-center pb-2 border-b border-border/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {t('question')}
            </span>
            <span className="text-sm font-semibold text-foreground">
              {currentQuestionIndex + 1} of {totalQuestions}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleHint(currentQuestion.id)}
            className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5 text-chart-2" />
            {showHint ? t('hideHint') : t('showHint')}
          </Button>
        </div>

        {/* Question Content */}
        <div className="flex-1 overflow-y-auto space-y-5 themed-scrollbar pr-1">
          {/* Question text */}
          <p className="text-lg leading-relaxed font-semibold text-foreground tracking-tight">
            {currentQuestion.questionText}
          </p>

          {/* Options */}
          <div className="flex flex-col gap-2.5">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrectOption = index === currentQuestion.correctAnswer
              const showResult = shouldShowExplanation
              const optionLetter = String.fromCharCode(65 + index)

              return (
                <div
                  key={index}
                  className={cn(
                    'flex items-center gap-3.5 p-4 rounded-xl border transition-all duration-200 ease-out select-none',
                    isReviewMode ? 'cursor-default' : 'cursor-pointer active:scale-[0.99] motion-reduce:transform-none',
                    !isSelected && !showResult && !isReviewMode && 'border-border/80 bg-card hover:bg-muted/50 hover:border-primary/40 hover:translate-y-[-1px]',
                    isSelected && !showResult && 'border-primary bg-primary/10 shadow-2xs',
                    // Correct state: satisfying micro-spring scale & border illumination
                    showResult && isCorrectOption && 'border-success/80 bg-success/15 font-medium shadow-xs scale-[1.01] ring-2 ring-success/25 animate-in zoom-in-[0.99] duration-200 motion-reduce:transform-none',
                    // Incorrect selected state: destructive red border/bg with subtle ring
                    showResult && isSelected && !isCorrectOption && 'border-destructive/80 bg-destructive/15 ring-2 ring-destructive/25 animate-in fade-in-0 duration-150'
                  )}
                  onClick={() => handleSelectAnswer(index)}
                >
                  {/* Option letter badge or icon */}
                  <div
                    className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-transform duration-200',
                      !showResult && isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted/80 text-foreground',
                      showResult && isCorrectOption && 'bg-success text-white scale-110 motion-reduce:transform-none',
                      showResult && isSelected && !isCorrectOption && 'bg-destructive text-destructive-foreground'
                    )}
                  >
                    {showResult && isCorrectOption ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : showResult && isSelected && !isCorrectOption ? (
                      <XCircle className="w-4 h-4" />
                    ) : (
                      optionLetter
                    )}
                  </div>

                  <span className="text-sm flex-1 text-foreground leading-snug">
                    {option}
                  </span>

                  {/* Explicit status badge/icon (never color alone) */}
                  {showResult && isCorrectOption && (
                    <div className="flex items-center gap-1 text-xs font-semibold text-success shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct</span>
                    </div>
                  )}
                  {showResult && isSelected && !isCorrectOption && (
                    <div className="flex items-center gap-1 text-xs font-semibold text-destructive shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>Incorrect</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Hint (collapsible) */}
          {showHint && (
            <div className="bg-chart-2/10 border border-chart-2/30 rounded-xl p-4 animate-in fade-in-50">
              <div className="flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-chart-2 mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1 text-xs text-foreground/90 leading-relaxed">
                  {currentQuestion.hints.map((hint, i) => (
                    <p key={i}>• {hint}</p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Answer Explanation with brand voice copy */}
          {shouldShowExplanation && selectedAnswer !== undefined && (
            <div
              className={cn(
                'border rounded-xl p-4.5 space-y-2 animate-in fade-in-0 slide-in-from-bottom-2 duration-200 ease-out motion-reduce:animate-none',
                isCorrect
                  ? 'bg-success/10 border-success/30 shadow-2xs'
                  : 'bg-destructive/10 border-destructive/30 shadow-2xs'
              )}
            >
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4.5 h-4.5 text-success shrink-0" />
                    <span className="font-bold text-sm text-success">
                      That's it.
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4.5 h-4.5 text-destructive shrink-0" />
                    <span className="font-bold text-sm text-destructive">
                      Not quite. It's actually {correctOptionLetter}. Here's why:
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs leading-relaxed text-foreground/90 pl-6.5">
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div
          className={cn(
            'pt-4 border-t border-border/60 flex items-center',
            isReviewMode ? 'justify-between' : 'justify-end'
          )}
        >
          {isReviewMode && (
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('previous')}
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!isReviewMode && selectedAnswer === undefined}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5"
          >
            <span>
              {isReviewMode
                ? currentQuestionIndex === totalQuestions - 1
                  ? t('backToResult')
                  : t('next')
                : currentQuestionIndex === totalQuestions - 1
                  ? t('viewResult')
                  : t('next')}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
