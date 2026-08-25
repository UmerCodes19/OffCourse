import { ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import { Separator } from '../ui/separator'

interface HeroProps {
  notebookCount: number
}

export default function Hero({ notebookCount }: HeroProps): ReactElement {
  const { t } = useTranslation('ui')

  return (
    <div className="px-8 md:px-12 pt-8 pb-4">
      <div className="max-w-7xl mx-auto space-y-3">
        <div className="flex items-baseline justify-between">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            <span className="text-foreground">{t('myNotebooks')}</span>
          </h1>
          <span className="text-sm text-muted-foreground font-medium">
            {t('totalNotebooks', { count: notebookCount })}
          </span>
        </div>
        <Separator className="bg-border/60" />
      </div>
    </div>
  )
}
