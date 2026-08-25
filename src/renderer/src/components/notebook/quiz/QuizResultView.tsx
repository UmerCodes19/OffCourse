import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuizStore } from '../../../store/quizStore'
import { Button } from '../../ui/button'
import { CheckCircle2, XCircle, BookOpenCheck, RefreshCw, BookOpen } from 'lucide-react'

export default function QuizResultView() {
  const { t } = useTranslation('quiz')
  const {
    currentQuiz,
    getCorrectCount,
    getTotalQuestions,
    resetQuiz,
    setResultMode,
    setReviewMode,
    submitQuiz
  } = useQuizStore()

  // 提交答题会话（保存到数据库）
  const handleSubmit = async () => {
    await submitQuiz()
  }

  // 首次进入结果页自动提交
  useEffect(() => {
    if (currentQuiz) {
      handleSubmit()
    }
  }, [])

  if (!currentQuiz) return null

  const correctCount = getCorrectCount()
  const totalQuestions = getTotalQuestions()
  const wrongCount = totalQuestions - correctCount
  const isHighPerformance = correctCount >= Math.ceil(totalQuestions * 0.8)

  const handleReview = () => {
    setResultMode(false)
    setReviewMode(true)
    useQuizStore.setState({ currentQuestionIndex: 0 })
  }

  const handleRetry = () => {
    resetQuiz()
    setResultMode(false)
    setReviewMode(false)
  }

  return (
    <div className="h-full flex items-center justify-center p-6 md:p-8 max-w-xl mx-auto">
      <div className="w-full space-y-6 text-center">
        {/* Icon & Brand Headline from VOICE_COPY_GUIDE.md */}
        <div className="space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-2xs">
            <BookOpenCheck className="w-7 h-7" />
          </div>
          
          {/* Exact brand headline */}
          <h2 className="text-2xl font-bold text-foreground tracking-tight">
            {isHighPerformance
              ? `${correctCount} out of ${totalQuestions}. You clearly know this.`
              : `${correctCount} out of ${totalQuestions}. This is the stuff worth going back over.`}
          </h2>

          <p className="text-xs text-muted-foreground">
            {isHighPerformance
              ? "You've got a solid grasp of these concepts. Ready to study the next topic."
              : 'Want a quick review of what you missed?'}
          </p>
        </div>

        {/* Warm Stat Cards */}
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {/* Correct Stat Card */}
          <div className="p-4 rounded-xl bg-success/10 border border-success/30 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5 text-success">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Correct</span>
            </div>
            <span className="text-3xl font-bold text-success">{correctCount}</span>
          </div>

          {/* Missed Stat Card */}
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5 text-destructive">
              <XCircle className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Missed</span>
            </div>
            <span className="text-3xl font-bold text-destructive">{wrongCount}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-3 justify-center pt-2">
          <Button
            variant="outline"
            size="default"
            onClick={handleReview}
            className="rounded-xl px-5 font-medium gap-2"
          >
            <BookOpen className="w-4 h-4" />
            {t('viewDetails')}
          </Button>
          <Button
            variant="default"
            size="default"
            onClick={handleRetry}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-5 font-medium gap-2 shadow-2xs"
          >
            <RefreshCw className="w-4 h-4" />
            {t('retry')}
          </Button>
        </div>
      </div>
    </div>
  )
}
