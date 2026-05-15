'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const mockPayload = {
  migrations: [
    {
      id: 'migration-001',
      source: 'ccms',
      target: 'datahub',
      timestamp: '2024-05-15T10:30:00Z',
      records: [
        {
          fieldName: 'author_id',
          sourceValue: '12345',
          targetValue: 'usr_12345',
          status: 'valid',
        },
        {
          fieldName: 'publication_date',
          sourceValue: '2024-05-15',
          targetValue: '2024-05-15',
          status: 'valid',
        },
      ],
      summary: {
        totalRecords: 1240,
        validRecords: 1156,
        warnings: 72,
        errors: 12,
      },
    },
  ],
}

export function JSONPreview() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(mockPayload, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="h-full flex flex-col rounded-lg border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="text-sm font-semibold text-foreground">Migration Payload</div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy
            </>
          )}
        </Button>
      </div>

      {/* Code Area */}
      <div className="flex-1 overflow-auto bg-slate-900/50 p-4 font-mono text-xs text-slate-200">
        <pre>{JSON.stringify(mockPayload, null, 2)}</pre>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
        {JSON.stringify(mockPayload).length} bytes
      </div>
    </div>
  )
}
