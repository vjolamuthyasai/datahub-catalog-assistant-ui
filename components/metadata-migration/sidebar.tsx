'use client'

import { useState } from 'react'
import { 
  LayoutDashboard,
  Upload,
  GitBranch,
  CheckSquare,
  History,
  Settings,
  ChevronDown,
  LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'

type SidebarSection = 'dashboard' | 'upload' | 'mapping' | 'validation'

interface SidebarProps {
  activeSection: SidebarSection
  onSectionChange: (section: SidebarSection) => void
}

const menuItems = [
  { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'upload' as const, label: 'Upload Metadata', icon: Upload },
  { id: 'mapping' as const, label: 'Mapping Studio', icon: GitBranch },
  { id: 'validation' as const, label: 'Validation Center', icon: CheckSquare },
]

const bottomItems = [
  { id: 'history' as const, label: 'Migration History', icon: History },
  { id: 'settings' as const, label: 'Settings', icon: Settings },
]

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handleMenuClick = (id: string) => {
    if (id === 'dashboard' || id === 'upload' || id === 'mapping' || id === 'validation') {
      onSectionChange(id as SidebarSection)
    }
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo/Header */}
      <div className="border-b border-sidebar-border px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500" />
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-sm font-semibold">MetaMigrate</span>
                <span className="text-xs text-sidebar-foreground/60">v1.0</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-sidebar-border p-3">
        <div className="mb-3 space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon
            
            return (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </div>

        {/* User Profile */}
        <div className="border-t border-sidebar-border pt-3">
          <button className="w-full flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent transition-colors">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
              {!isCollapsed && (
                <div className="flex flex-col items-start text-xs">
                  <span className="font-medium">John Doe</span>
                  <span className="text-sidebar-foreground/60">Admin</span>
                </div>
              )}
            </div>
            {!isCollapsed && <LogOut className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
