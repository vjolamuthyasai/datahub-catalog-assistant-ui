'use client'

import { useState } from 'react'
import { Upload, File, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function UploadZone() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles([...files, ...droppedFiles])
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    setFiles([...files, ...selectedFiles])
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-lg border-2 border-dashed transition-all p-8 text-center ${
          isDragging
            ? 'border-blue-500 bg-blue-500/5'
            : 'border-border hover:border-accent hover:bg-accent/5'
        }`}
      >
        <input
          type="file"
          multiple
          onChange={handleFileInput}
          className="hidden"
          id="file-input"
          accept=".csv,.json,.xlsx,.xls"
        />
        
        <label htmlFor="file-input" className="cursor-pointer">
          <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
          <div className="text-foreground font-semibold mb-1">Drag files here or click to browse</div>
          <div className="text-sm text-muted-foreground">Supported: CSV, JSON, Excel</div>
          <Button className="mt-4" variant="default">
            Select Files
          </Button>
        </label>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-semibold text-foreground">
            Uploaded Files ({files.length})
          </div>
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-3 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <File className="h-4 w-4 text-blue-600" />
                <div className="text-sm">
                  <div className="font-medium text-foreground">{file.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="p-1 hover:bg-destructive/10 rounded transition-colors"
              >
                <X className="h-4 w-4 text-destructive" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Recent Files */}
      <div className="text-sm font-semibold text-foreground mt-6 mb-3">Recent Files</div>
      <div className="space-y-2">
        {['metadata-2024-05-15.csv', 'ccms-export.json', 'legacy-data.xlsx'].map((filename) => (
          <div
            key={filename}
            className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3 hover:bg-muted/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <File className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm font-medium text-foreground">{filename}</div>
            </div>
            <div className="text-xs text-muted-foreground">2 days ago</div>
          </div>
        ))}
      </div>
    </div>
  )
}
