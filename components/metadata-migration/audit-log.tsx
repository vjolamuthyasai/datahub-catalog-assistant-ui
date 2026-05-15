'use client'

import { Clock, CheckCircle2, AlertCircle, Info } from 'lucide-react'

interface AuditLogEntry {
  id: string
  timestamp: Date
  action: string
  status: 'success' | 'error' | 'warning' | 'info'
  user: string
  details?: string
}

const mockLogs: AuditLogEntry[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 60000),
    action: 'Migration started',
    status: 'info',
    user: 'John Doe',
    details: 'Initiated migration from CCMS to DataHub',
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 45000),
    action: 'File uploaded',
    status: 'success',
    user: 'John Doe',
    details: 'metadata-2024-05-15.csv (45.2 KB)',
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 30000),
    action: 'Validation completed',
    status: 'warning',
    user: 'System',
    details: '12 errors and 72 warnings found',
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 15000),
    action: 'Fields mapped',
    status: 'success',
    user: 'AI Assistant',
    details: '6 field mappings created with 92% average confidence',
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 5000),
    action: 'JSON payload generated',
    status: 'success',
    user: 'System',
    details: 'Ready for migration',
  },
]

const statusIcons = {
  success: { icon: CheckCircle2, color: 'text-green-600' },
  error: { icon: AlertCircle, color: 'text-red-600' },
  warning: { icon: AlertCircle, color: 'text-amber-600' },
  info: { icon: Info, color: 'text-blue-600' },
}

interface AuditLogProps {
  maxItems?: number
}

export function AuditLog({ maxItems = 5 }: AuditLogProps) {
  const displayLogs = mockLogs.slice(0, maxItems)

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-5 w-5 text-muted-foreground" />
        <h3 className="text-sm font-semibold text-foreground">Activity Log</h3>
      </div>

      <div className="space-y-3">
        {displayLogs.map((log, index) => {
          const statusIcon = statusIcons[log.status]
          const Icon = statusIcon.icon

          return (
            <div key={log.id} className="relative">
              {/* Timeline dot and line */}
              <div className="absolute left-1.5 top-2 h-3 w-3 rounded-full border-2 border-border bg-background" />
              {index < displayLogs.length - 1 && (
                <div className="absolute left-3.5 top-6 bottom-0 w-px bg-border" />
              )}

              {/* Content */}
              <div className="ml-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{log.action}</p>
                    {log.details && (
                      <p className="text-xs text-muted-foreground mt-0.5">{log.details}</p>
                    )}
                  </div>
                  <Icon className={`h-4 w-4 ${statusIcon.color} flex-shrink-0 mt-0.5`} />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {log.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  by {log.user}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {mockLogs.length > maxItems && (
        <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
          View all {mockLogs.length} events
        </button>
      )}
    </div>
  )
}
