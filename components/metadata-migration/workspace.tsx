'use client'

import { UploadZone } from './upload-zone'
import { ValidationTable } from './validation-table'
import { MappingCanvas } from './mapping-canvas'
import { JSONPreview } from './json-preview'
import { ProgressStepper } from './progress-stepper'
import { ValidationSummary } from './validation-summary'
import { AuditLog } from './audit-log'
import { DiffViewer } from './diff-viewer'

interface WorkspaceProps {
  section: 'dashboard' | 'upload' | 'mapping' | 'validation'
}

export function Workspace({ section }: WorkspaceProps) {
  return (
    <div className="h-full flex flex-col bg-background p-6">
      {section === 'upload' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Upload Metadata</h1>
            <p className="text-muted-foreground">Import and validate your metadata files</p>
          </div>

          <ProgressStepper currentStep={1} totalSteps={4} />

          <ValidationSummary />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-foreground mb-4">Upload Files</h2>
              <UploadZone />
            </div>
            <div className="lg:col-span-1">
              <h2 className="text-lg font-semibold text-foreground mb-4">JSON Preview</h2>
              <JSONPreview />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Validation Results</h2>
            <ValidationTable />
          </div>
        </div>
      )}

      {section === 'mapping' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Mapping Studio</h1>
            <p className="text-muted-foreground">Visual field mapping from CCMS to DataHub</p>
          </div>

          <ProgressStepper currentStep={2} totalSteps={4} />

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground mb-4">Field Mapping</h2>
            <MappingCanvas />
          </div>
        </div>
      )}

      {section === 'validation' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Validation Center</h1>
            <p className="text-muted-foreground">Review and resolve validation errors</p>
          </div>

          <ProgressStepper currentStep={3} totalSteps={4} />

          <ValidationSummary />

          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">All Errors</h2>
            <ValidationTable />
          </div>
        </div>
      )}

      {section === 'dashboard' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Migration overview and analytics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow">
              <div className="text-sm text-muted-foreground mb-1">Total Migrations</div>
              <div className="text-2xl font-bold">24</div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow">
              <div className="text-sm text-muted-foreground mb-1">Successful</div>
              <div className="text-2xl font-bold text-green-600">18</div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow">
              <div className="text-sm text-muted-foreground mb-1">In Progress</div>
              <div className="text-2xl font-bold text-blue-600">4</div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow">
              <div className="text-sm text-muted-foreground mb-1">Failed</div>
              <div className="text-2xl font-bold text-red-600">2</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
              <AuditLog maxItems={5} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Latest Changes</h2>
              <DiffViewer
                oldValue="author_id: 'john123'
title: 'Old Title'
tags: ['news']"
                newValue="author_id: 'usr_12345'
title: 'Updated Title'
tags: ['news', 'featured']"
                title="Field Updates"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
