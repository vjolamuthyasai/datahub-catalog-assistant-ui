'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'

interface Field {
  id: string
  name: string
  type: string
}

interface Mapping {
  source: string
  target: string
  confidence: number
}

const sourceFields: Field[] = [
  { id: 's1', name: 'article_id', type: 'integer' },
  { id: 's2', name: 'title', type: 'string' },
  { id: 's3', name: 'author_name', type: 'string' },
  { id: 's4', name: 'published_date', type: 'date' },
  { id: 's5', name: 'content', type: 'text' },
  { id: 's6', name: 'category', type: 'string' },
]

const targetFields: Field[] = [
  { id: 't1', name: 'id', type: 'uuid' },
  { id: 't2', name: 'headline', type: 'string' },
  { id: 't3', name: 'author_id', type: 'integer' },
  { id: 't4', name: 'publish_date', type: 'timestamp' },
  { id: 't5', name: 'body', type: 'text' },
  { id: 't6', name: 'tags', type: 'array' },
]

const defaultMappings: Mapping[] = [
  { source: 's1', target: 't1', confidence: 0.95 },
  { source: 's2', target: 't2', confidence: 0.98 },
  { source: 's3', target: 't3', confidence: 0.85 },
  { source: 's4', target: 't4', confidence: 0.92 },
  { source: 's5', target: 't5', confidence: 0.99 },
  { source: 's6', target: 't6', confidence: 0.78 },
]

export function MappingCanvas() {
  const [mappings, setMappings] = useState<Mapping[]>(defaultMappings)
  const [hoveredMapping, setHoveredMapping] = useState<string | null>(null)

  const removeMapping = (source: string) => {
    setMappings(mappings.filter((m) => m.source !== source))
  }

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="flex gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 p-3">
        <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-foreground">
          <div className="font-medium mb-1">Mapping Studio</div>
          <p className="text-muted-foreground">
            Drag connections between fields to create mappings. Green connections indicate high confidence matches.
          </p>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-lg border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-2 gap-8 p-8 min-h-96">
          {/* Source Fields */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">CCMS Fields</h3>
            <div className="space-y-3">
              {sourceFields.map((field) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-border bg-blue-500/5 p-3 cursor-move hover:shadow-md transition-shadow"
                >
                  <div className="font-medium text-sm text-foreground">{field.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{field.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Target Fields */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">DataHub Fields</h3>
            <div className="space-y-3">
              {targetFields.map((field) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-border bg-green-500/5 p-3 cursor-move hover:shadow-md transition-shadow"
                >
                  <div className="font-medium text-sm text-foreground">{field.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{field.type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mappings Summary */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Active Mappings ({mappings.length})</h3>
        <div className="space-y-2">
          {mappings.map((mapping) => {
            const source = sourceFields.find((f) => f.id === mapping.source)
            const target = targetFields.find((f) => f.id === mapping.target)
            const isHighConfidence = mapping.confidence >= 0.9

            return (
              <div
                key={`${mapping.source}-${mapping.target}`}
                onMouseEnter={() => setHoveredMapping(`${mapping.source}-${mapping.target}`)}
                onMouseLeave={() => setHoveredMapping(null)}
                className={`flex items-center justify-between rounded-lg p-3 transition-all ${
                  isHighConfidence
                    ? 'bg-green-500/5 border border-green-500/20'
                    : 'bg-amber-500/5 border border-amber-500/20'
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">{source?.name}</div>
                    <div className="text-xs text-muted-foreground">→ {target?.name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`text-sm font-semibold ${
                    isHighConfidence ? 'text-green-600' : 'text-amber-600'
                  }`}>
                    {(mapping.confidence * 100).toFixed(0)}%
                  </div>
                  <button
                    onClick={() => removeMapping(mapping.source)}
                    className="px-2 py-1 text-xs font-medium text-destructive hover:bg-destructive/10 rounded transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Unmapped Fields */}
      <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">Unmapped Fields</h3>
        <div className="space-y-2">
          {sourceFields
            .filter((f) => !mappings.some((m) => m.source === f.id))
            .map((field) => (
              <div key={field.id} className="text-sm text-muted-foreground">
                • {field.name}
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
