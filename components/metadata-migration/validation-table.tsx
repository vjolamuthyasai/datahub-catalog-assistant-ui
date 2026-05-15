'use client'

import { useState } from 'react'
import { ChevronDown, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ValidationRow {
  id: string
  fieldName: string
  sourceValue: string
  status: 'valid' | 'warning' | 'error'
  errorMessage?: string
  suggestion?: string
}

const mockData: ValidationRow[] = [
  {
    id: '1',
    fieldName: 'author_id',
    sourceValue: '12345',
    status: 'valid',
  },
  {
    id: '2',
    fieldName: 'publication_date',
    sourceValue: '2024-13-45',
    status: 'error',
    errorMessage: 'Invalid date format',
    suggestion: 'Use YYYY-MM-DD format',
  },
  {
    id: '3',
    fieldName: 'content_type',
    sourceValue: 'article',
    status: 'valid',
  },
  {
    id: '4',
    fieldName: 'category',
    sourceValue: 'news',
    status: 'warning',
    errorMessage: 'Category not found in target system',
    suggestion: 'Map to "article" category',
  },
  {
    id: '5',
    fieldName: 'tags',
    sourceValue: 'breaking news; tech',
    status: 'valid',
  },
  {
    id: '6',
    fieldName: 'seo_title',
    sourceValue: '',
    status: 'error',
    errorMessage: 'Required field is empty',
    suggestion: 'Generate from headline field',
  },
]

export function ValidationTable() {
  const [expandedRows, setExpandedRows] = useState<string[]>([])

  const toggleRow = (id: string) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-600" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border px-6 py-3">
        <div className="text-sm font-semibold text-foreground">
          Validation Results ({mockData.length} records)
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Export
          </Button>
          <Button variant="default" size="sm">
            Fix All
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-6 py-3 text-left font-semibold text-foreground">Field Name</th>
              <th className="px-6 py-3 text-left font-semibold text-foreground">Source Value</th>
              <th className="px-6 py-3 text-left font-semibold text-foreground">Status</th>
              <th className="px-6 py-3 text-left font-semibold text-foreground">Message</th>
              <th className="px-6 py-3 text-left font-semibold text-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((row) => (
              <div key={row.id}>
                <tr className="border-b border-border hover:bg-accent/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{row.fieldName}</td>
                  <td className="px-6 py-4 text-muted-foreground truncate">{row.sourceValue || '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(row.status)}
                      <span className="text-xs font-semibold capitalize">{row.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">
                    {row.errorMessage || '—'}
                  </td>
                  <td className="px-6 py-4">
                    {row.errorMessage && (
                      <button
                        onClick={() => toggleRow(row.id)}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expandedRows.includes(row.id) ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </td>
                </tr>
                {expandedRows.includes(row.id) && row.errorMessage && (
                  <tr className="border-b border-border bg-muted/20 animate-in fade-in slide-in-from-top-2">
                    <td colSpan={5} className="px-6 py-4">
                      <div className="space-y-3">
                        <div>
                          <div className="text-xs font-semibold text-foreground mb-1">Error Details</div>
                          <div className="text-sm text-muted-foreground bg-background rounded p-2 border border-border">
                            {row.errorMessage}
                          </div>
                        </div>
                        {row.suggestion && (
                          <div>
                            <div className="text-xs font-semibold text-foreground mb-1">AI Suggestion</div>
                            <div className="text-sm text-muted-foreground bg-blue-500/5 border border-blue-500/20 rounded p-2">
                              {row.suggestion}
                            </div>
                          </div>
                        )}
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="default">
                            Accept
                          </Button>
                          <Button size="sm" variant="outline">
                            Ignore
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </div>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
