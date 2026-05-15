'use client'

import { CheckCircle2, AlertTriangle, AlertCircle, Info } from 'lucide-react'

export type StatusType = 'success' | 'warning' | 'error' | 'info'

interface StatusBadgeProps {
  status: StatusType
  label: string
  size?: 'sm' | 'md' | 'lg'
}

const statusConfig = {
  success: {
    icon: CheckCircle2,
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    textColor: 'text-green-700 dark:text-green-400',
    iconColor: 'text-green-600',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
    textColor: 'text-amber-700 dark:text-amber-400',
    iconColor: 'text-amber-600',
  },
  error: {
    icon: AlertCircle,
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    textColor: 'text-red-700 dark:text-red-400',
    iconColor: 'text-red-600',
  },
  info: {
    icon: Info,
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    textColor: 'text-blue-700 dark:text-blue-400',
    iconColor: 'text-blue-600',
  },
}

export function StatusBadge({ status, label, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs gap-1',
    md: 'px-3 py-2 text-sm gap-2',
    lg: 'px-4 py-3 text-base gap-2',
  }

  const iconSize = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  }

  return (
    <div
      className={`inline-flex items-center rounded-lg border ${sizeClasses[size]} ${config.bgColor} ${config.borderColor}`}
    >
      <Icon className={`${iconSize[size]} ${config.iconColor} flex-shrink-0`} />
      <span className={`font-medium ${config.textColor}`}>{label}</span>
    </div>
  )
}
