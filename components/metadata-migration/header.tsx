'use client'

import { useState } from 'react'
import { Search, Bell, Moon, Sun, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  onThemeToggle: () => void
  isDarkMode: boolean
}

export function Header({ onThemeToggle, isDarkMode }: HeaderProps) {
  const [searchFocus, setSearchFocus] = useState(false)

  return (
    <header className="border-b border-border bg-card sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 gap-4">
        {/* Left: Search - Hidden on mobile */}
        <div className="hidden sm:flex flex-1 max-w-sm">
          <div className={`relative flex items-center rounded-lg border transition-colors w-full ${
            searchFocus ? 'border-primary bg-accent' : 'border-border bg-muted'
          }`}>
            <Search className="h-4 w-4 text-muted-foreground pl-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search fields..."
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setSearchFocus(false)}
              className="w-full flex-1 bg-transparent px-3 py-2 text-sm outline-none"
            />
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          {/* Environment Selector - Hidden on small screens */}
          <button className="hidden md:flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-accent transition-colors whitespace-nowrap">
            <span className="text-muted-foreground">Environment:</span>
            <span className="font-medium">Prod</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          {/* Migration Status - Compact on small screens */}
          <div className="hidden sm:flex items-center gap-2 rounded-lg bg-blue-500/10 px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm whitespace-nowrap">
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-700 dark:text-blue-400 font-medium">42%</span>
          </div>

          {/* Notifications */}
          <button className="relative rounded-lg p-2 hover:bg-accent transition-colors">
            <Bell className="h-5 w-5 text-foreground" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="rounded-lg p-2 hover:bg-accent transition-colors"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-foreground" />
            ) : (
              <Moon className="h-5 w-5 text-foreground" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
