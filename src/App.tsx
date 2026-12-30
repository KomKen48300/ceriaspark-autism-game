import React, { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { AppProvider, useApp } from './context/AppContext'
import { HomeHub } from './components/HomeHub'
import { ParentSettingsModal } from './components/ParentSettingsModal'
import { MatchHalvesGame } from './modules/MatchHalvesGame'
import { ShadowMatchGame } from './modules/ShadowMatchGame'
import { WHQuestionsGame } from './modules/WHQuestionsGame'
import { DailySocialModule } from './modules/DailySocialModule'
import { SortingGame } from './modules/SortingGame'
import { EmotionExplorerGame } from './modules/EmotionExplorerGame'
import { PatternTrainGame } from './modules/PatternTrainGame'
import { UI_TEXT } from './i18n/translations'

const AppContent: React.FC = () => {
  const { screen, needRefresh, latestVersionAvailable, applyUpdate, t } = useApp()
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="app-shell">
      {screen === 'home' && <HomeHub onOpenSettings={() => setSettingsOpen(true)} />}
      {screen === 'halves' && <MatchHalvesGame />}
      {screen === 'shadow' && <ShadowMatchGame />}
      {screen === 'wh' && <WHQuestionsGame />}
      {screen === 'daily' && <DailySocialModule initialTab="daily" />}
      {screen === 'social' && <DailySocialModule initialTab="social" />}
      {screen === 'sorting' && <SortingGame />}
      {screen === 'emotions' && <EmotionExplorerGame />}
      {screen === 'patterns' && <PatternTrainGame />}

      <ParentSettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {needRefresh && (
        <div className="update-banner" role="status">
          <span>
            {t(UI_TEXT.updateAvailableTitle)}
            {latestVersionAvailable ? ` (v${latestVersionAvailable})` : ''}
          </span>
          <button
            type="button"
            className="pill-btn amber"
            style={{ minHeight: 38, padding: '6px 14px', fontSize: '0.88rem' }}
            onClick={applyUpdate}
          >
            <RefreshCw size={16} />
            {t(UI_TEXT.updateNow)}
          </button>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
