'use client'

import { Plus, Minus } from 'lucide-react'

interface DiffLine {
  type: 'add' | 'remove' | 'unchanged'
  content: string
  lineNumber?: number
}

interface DiffViewerProps {
  oldValue: string
  newValue: string
  title?: string
}

export function DiffViewer({ oldValue, newValue, title = 'Changes' }: DiffViewerProps) {
  // Simple diff: split lines and compare
  const oldLines = oldValue.split('\n')
  const newLines = newValue.split('\n')

  const diffs: DiffLine[] = []

  // Simple line-by-line comparison
  const maxLines = Math.max(oldLines.length, newLines.length)
  for (let i = 0; i < maxLines; i++) {
    const oldLine = oldLines[i] || ''
    const newLine = newLines[i] || ''

    if (oldLine === newLine) {
      diffs.push({ type: 'unchanged', content: oldLine, lineNumber: i + 1 })
    } else {
      if (oldLine) {
        diffs.push({ type: 'remove', content: oldLine, lineNumber: i + 1 })
      }
      if (newLine) {
        diffs.push({ type: 'add', content: newLine, lineNumber: i + 1 })
      }
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>

      {/* Diff Content */}
      <div className="overflow-x-auto bg-slate-900/30 font-mono text-xs">
        {diffs.map((diff, index) => (
          <div
            key={index}
            className={`flex ${
              diff.type === 'add'
                ? 'bg-green-500/10'
                : diff.type === 'remove'
                ? 'bg-red-500/10'
                : 'bg-transparent'
            }`}
          >
            {/* Line Number */}
            <div className="w-12 flex-shrink-0 border-r border-border/50 px-3 py-1 text-right text-muted-foreground/60 select-none">
              {diff.lineNumber}
            </div>

            {/* Diff Indicator */}
            <div className="w-6 flex-shrink-0 flex items-center justify-center border-r border-border/50">
              {diff.type === 'add' && (
                <Plus className="h-3 w-3 text-green-600" />
              )}
              {diff.type === 'remove' && (
                <Minus className="h-3 w-3 text-red-600" />
              )}
            </div>

            {/* Content */}
            <div className={`flex-1 px-3 py-1 overflow-hidden whitespace-pre-wrap break-words ${
              diff.type === 'add'
                ? 'text-green-600 dark:text-green-400'
                : diff.type === 'remove'
                ? 'text-red-600 dark:text-red-400'
                : 'text-slate-300'
            }`}>
              {diff.content || ' '}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
        {diffs.filter((d) => d.type === 'add').length} additions,{' '}
        {diffs.filter((d) => d.type === 'remove').length} deletions
      </div>
    </div>
  )
}
