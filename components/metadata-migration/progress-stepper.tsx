'use client'

import { Check } from 'lucide-react'

interface ProgressStepperProps {
  currentStep: number
  totalSteps: number
}

const steps = [
  { id: 1, label: 'Upload', description: 'Import metadata files' },
  { id: 2, label: 'Mapping', description: 'Map fields to DataHub' },
  { id: 3, label: 'Validate', description: 'Verify data integrity' },
  { id: 4, label: 'Migrate', description: 'Execute migration' },
]

export function ProgressStepper({ currentStep, totalSteps }: ProgressStepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all ${
              step.id < currentStep
                ? 'border-green-500 bg-green-500 text-white'
                : step.id === currentStep
                ? 'border-blue-500 bg-blue-500/10 text-blue-600'
                : 'border-border bg-card text-muted-foreground'
            }`}>
              {step.id < currentStep ? (
                <Check className="h-5 w-5" />
              ) : (
                <span>{step.id}</span>
              )}
            </div>

            {/* Step Label */}
            <div className="ml-3">
              <div className={`text-sm font-semibold ${
                step.id <= currentStep ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step.label}
              </div>
              <div className="text-xs text-muted-foreground">{step.description}</div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`mx-4 h-1 flex-1 rounded-full transition-all ${
                step.id < currentStep ? 'bg-green-500' : 'bg-border'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
