'use client'

import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react'

export function ValidationSummary() {
  const stats = [
    { label: 'Total Records', value: '1,240', icon: Info, color: 'text-blue-600' },
    { label: 'Valid Records', value: '1,156', icon: CheckCircle2, color: 'text-green-600' },
    { label: 'Warnings', value: '72', icon: AlertTriangle, color: 'text-amber-600' },
    { label: 'Errors', value: '12', icon: AlertCircle, color: 'text-red-600' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              </div>
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
