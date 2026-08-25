import { Home, Plus, X, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useNotebookStore } from '../../store/notebookStore'
import { useUIStore } from '../../store/uiStore'
import { ReactElement, useState } from 'react'
import { Button } from '../ui/button'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'
import { isMac, isLinux, isWindows } from '../../lib/platform'

interface TopNavigationBarProps {
  onCreateClick: () => void
  isHomePage?: boolean
}

export default function TopNavigationBar({
  onCreateClick,
  isHomePage = false
}: TopNavigationBarProps): ReactElement {
  const { t } = useTranslation('ui')
  const navigate = useNavigate()
  const { openSettings } = useUIStore()
  const { currentNotebook, openedNotebooks, removeOpenedNotebook, setCurrentNotebook } =
    useNotebookStore()

  // 确定当前激活的标签
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (isHomePage) return 'home'
    return currentNotebook?.id ?? 'home'
  })

  // 当 isHomePage 或 currentNotebook 改变时，更新 activeTab
  if (isHomePage && activeTab !== 'home') {
    setActiveTab('home')
  } else if (!isHomePage && currentNotebook && activeTab !== currentNotebook.id) {
    setActiveTab(currentNotebook.id)
  }

  const handleTabChange = (value: string): void => {
    setActiveTab(value)
    if (value === 'home') {
      navigate('/')
    } else {
      setCurrentNotebook(value)
      navigate(`/notebook/${value}`)
    }
  }

  const handleCloseOpenedNotebook = (id: string, e: React.MouseEvent): void => {
    e.stopPropagation()

    // 如果关闭的是当前笔记本，需要跳转
    if (currentNotebook?.id === id && !isHomePage) {
      const currentIndex = openedNotebooks.findIndex((nb) => nb.id === id)
      const otherNotebooks = openedNotebooks.filter((nb) => nb.id !== id)

      if (otherNotebooks.length > 0) {
        const targetNotebook =
          currentIndex > 0 ? openedNotebooks[currentIndex - 1] : openedNotebooks[1]
        setCurrentNotebook(targetNotebook.id)
        navigate(`/notebook/${targetNotebook.id}`)
      } else {
        navigate('/')
      }
    }
    removeOpenedNotebook(id)
  }

  const handleSettingsClick = (): void => {
    openSettings()
  }

  return (
    <div
      className="h-11 shrink-0 flex items-center justify-between px-3 gap-2 border-b border-border/70 bg-background/80 backdrop-blur-sm select-none"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* macOS traffic lights placeholder */}
      {isMac() && <div className="w-20"></div>}

      {/* Brand Wordmark (Compact / Option B split color) */}
      <div
        onClick={() => navigate('/')}
        className="flex items-center gap-2 cursor-pointer pr-3 mr-1"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
        title="OffCourse"
      >
        <span className="font-sans font-bold text-base tracking-tight select-none flex items-center">
          <span className="text-foreground">Off</span>
          <span className="text-primary">Course</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block ml-1 opacity-80" />
        </span>
      </div>

      {/* Linux settings button */}
      {isLinux() && (
        <div className="flex items-center gap-1">
          <Button
            onClick={handleSettingsClick}
            variant="ghost"
            size="icon"
            style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
            className="w-7 h-7 text-muted-foreground hover:text-foreground"
            title={t('settings')}
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Navigation tabs */}
      <div className="flex items-center gap-2 flex-1 overflow-x-auto themed-scrollbar">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="flex-1">
          <TabsList
            className="bg-transparent border-0 gap-1.5 h-auto p-0 justify-start"
            style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
          >
            {/* Home Tab */}
            <TabsTrigger
              value="home"
              className="h-7 gap-1.5 px-3 text-xs font-medium data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg border border-transparent data-[state=active]:border-border/80 hover:bg-muted/60 transition-all text-muted-foreground"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t('home')}</span>
            </TabsTrigger>

            {/* Opened Course Tabs */}
            {openedNotebooks.map((notebook) => (
              <TabsTrigger
                key={notebook.id}
                value={notebook.id}
                className="h-7 gap-1.5 pr-2 pl-3 text-xs font-medium data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg border border-transparent data-[state=active]:border-border/80 hover:bg-muted/60 transition-all max-w-[200px] text-muted-foreground"
              >
                <span className="truncate">{notebook.title}</span>
                <span
                  onClick={(e) => handleCloseOpenedNotebook(notebook.id, e)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleCloseOpenedNotebook(notebook.id, e as unknown as React.MouseEvent)
                    }
                  }}
                  className="ml-1 inline-flex items-center justify-center h-3.5 w-3.5 p-0.5 rounded hover:bg-destructive/20 hover:text-destructive transition-colors"
                  title={t('closeTab')}
                >
                  <X className="w-3 h-3" />
                </span>
              </TabsTrigger>
            ))}

            {/* New Course Button */}
            <Button
              onClick={onCreateClick}
              variant="ghost"
              size="icon"
              className="w-7 h-7 text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-lg"
              title={t('createNotebook', { ns: 'notebook' })}
            >
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </TabsList>
        </Tabs>
      </div>

      {/* Settings Button */}
      {!isLinux() && (
        <Button
          onClick={handleSettingsClick}
          variant="ghost"
          size="icon"
          style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
          className="w-7 h-7 text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-lg shrink-0"
          title={t('settings')}
        >
          <Settings className="w-4 h-4" />
        </Button>
      )}

      {/* Windows window controls space */}
      {isWindows() && <div className="w-28 shrink-0"></div>}
    </div>
  )
}
