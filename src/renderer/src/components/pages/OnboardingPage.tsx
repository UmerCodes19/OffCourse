import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboardingStore } from '../../store/onboardingStore'
import { useI18nStore } from '../../store/i18nStore'
import { useNotebookStore } from '../../store/notebookStore'
import type { Language } from '../../store/i18nStore'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import {
  BookOpen,
  Cpu,
  Cloud,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  BrainCircuit,
  GraduationCap
} from 'lucide-react'
import { cn } from '../../lib/utils'

const languages = [
  { code: 'en-US' as Language, name: 'English' },
  { code: 'zh-CN' as Language, name: '简体中文' }
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { completeOnboarding } = useOnboardingStore()
  const { language, changeLanguage } = useI18nStore()
  const { addNotebook, setCurrentNotebook } = useNotebookStore()

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language)
  const [providerType, setProviderType] = useState<'local' | 'cloud'>('cloud')
  const [courseName, setCourseName] = useState('My First Course')
  const [isCompleting, setIsCompleting] = useState(false)

  const handleFinish = async () => {
    setIsCompleting(true)
    try {
      await changeLanguage(selectedLanguage)
      await completeOnboarding()

      if (courseName.trim()) {
        const newId = await addNotebook({
          title: courseName.trim(),
          description: 'Created during onboarding'
        })
        setCurrentNotebook(newId)
        navigate(`/notebook/${newId}`)
      } else {
        navigate('/')
      }
    } catch (e) {
      console.error('Failed to complete onboarding:', e)
      navigate('/')
    } finally {
      setIsCompleting(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6 select-none">
      {/* Brand Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          <span className="text-foreground">Off</span>
          <span className="text-primary">Course</span>
        </h1>
        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground font-medium">
          <span className={cn('px-2 py-0.5 rounded-full transition-colors', step === 1 ? 'bg-primary text-primary-foreground font-bold' : 'bg-muted')}>1. What we do</span>
          <span>→</span>
          <span className={cn('px-2 py-0.5 rounded-full transition-colors', step === 2 ? 'bg-primary text-primary-foreground font-bold' : 'bg-muted')}>2. AI Provider</span>
          <span>→</span>
          <span className={cn('px-2 py-0.5 rounded-full transition-colors', step === 3 ? 'bg-primary text-primary-foreground font-bold' : 'bg-muted')}>3. First Course</span>
        </div>
      </div>

      {/* Wizard Card Container */}
      <Card className="w-full max-w-xl p-8 rounded-2xl bg-card border border-border/80 shadow-md">
        {/* STEP 1: Getting Started */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-1 border border-primary/20 shadow-2xs">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight leading-snug">
                Bring your course material. We&apos;ll take it from here.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
                OffCourse organizes your lecture slides, notes, and past papers into structured study tools with cited answers and active-recall quizzes.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                onClick={() => setStep(2)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 py-2 text-sm font-medium gap-2 shadow-xs cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Choose AI Provider */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Choose how you want to run AI
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
                OffCourse works with both fully offline local models and cloud providers. You can change this anytime in Settings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Local Option */}
              <div
                onClick={() => setProviderType('local')}
                className={cn(
                  'p-5 rounded-xl border-2 transition-all cursor-pointer space-y-3',
                  providerType === 'local'
                    ? 'border-primary bg-primary/5 shadow-2xs'
                    : 'border-border/80 bg-card hover:border-border'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-success/15 text-success">
                    <Cpu className="w-5 h-5" />
                  </div>
                  {providerType === 'local' && (
                    <Badge variant="default" className="bg-primary text-primary-foreground text-xs">
                      Selected
                    </Badge>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Local Model</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Runs on your hardware via Ollama. 100% private and works offline.
                  </p>
                </div>
              </div>

              {/* Cloud Option */}
              <div
                onClick={() => setProviderType('cloud')}
                className={cn(
                  'p-5 rounded-xl border-2 transition-all cursor-pointer space-y-3',
                  providerType === 'cloud'
                    ? 'border-primary bg-primary/5 shadow-2xs'
                    : 'border-border/80 bg-card hover:border-border'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-secondary/15 text-secondary">
                    <Cloud className="w-5 h-5" />
                  </div>
                  {providerType === 'cloud' && (
                    <Badge variant="default" className="bg-primary text-primary-foreground text-xs">
                      Selected
                    </Badge>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Cloud Model</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Connects via API key (Claude, OpenAI, DeepSeek, Qwen).
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="rounded-xl text-sm gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 py-2 text-sm font-medium gap-2 shadow-xs cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Language & First Course Setup */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Add your first course
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                Set up your primary study workspace. You can add materials as soon as you're in.
              </p>
            </div>

            <div className="space-y-4 max-w-md mx-auto">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-foreground">Course Name</label>
                <Input
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. CS101: Introduction to Algorithms"
                  className="rounded-xl text-sm"
                  autoFocus
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-foreground">Language</label>
                <Select
                  value={selectedLanguage}
                  onValueChange={(val) => setSelectedLanguage(val as Language)}
                >
                  <SelectTrigger className="w-full rounded-xl text-sm">
                    <SelectValue placeholder="Select Language" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                disabled={isCompleting}
                className="rounded-xl text-sm gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <Button
                onClick={handleFinish}
                disabled={isCompleting}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 py-2 text-sm font-medium gap-2 shadow-xs cursor-pointer"
              >
                <span>{isCompleting ? 'Setting things up...' : "Let's get into it"}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
