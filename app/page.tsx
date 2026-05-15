'use client'

import { useState } from 'react'
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels'
import { Sidebar } from '@/components/metadata-migration/sidebar'
import { Header } from '@/components/metadata-migration/header'
import { Workspace } from '@/components/metadata-migration/workspace'
import { AIAssistant } from '@/components/metadata-migration/ai-assistant'

export default function Home() {
  const [activeSection, setActiveSection] = useState<'dashboard' | 'upload' | 'mapping' | 'validation'>('upload')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showAIPanel, setShowAIPanel] = useState(true)

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="flex h-screen flex-col bg-background">
        <Header onThemeToggle={() => setIsDarkMode(!isDarkMode)} isDarkMode={isDarkMode} />
        
        <div className="flex flex-1 overflow-hidden">
          <PanelGroup direction="horizontal">
            {/* Sidebar - Hidden on mobile */}
            <Panel defaultSize={15} minSize={10} maxSize={25} className="hidden md:block border-r border-border">
              <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
            </Panel>

            <PanelResizeHandle className="hidden md:block w-1 bg-border hover:bg-accent transition-colors" />

            {/* Main Workspace */}
            <Panel defaultSize={60} minSize={40} maxSize={75}>
              <div className="h-full overflow-auto">
                <Workspace section={activeSection} />
              </div>
            </Panel>

            {showAIPanel && (
              <>
                <PanelResizeHandle className="hidden lg:block w-1 bg-border hover:bg-accent transition-colors" />

                {/* AI Assistant Panel - Hidden on small screens */}
                <Panel defaultSize={25} minSize={20} maxSize={40} className="hidden lg:block">
                  <AIAssistant />
                </Panel>
              </>
            )}
          </PanelGroup>
        </div>
      </div>
    </div>
  )
}
