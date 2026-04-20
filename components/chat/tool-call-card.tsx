'use client'

import { useState } from 'react'
import { ChevronRight, FileText, Search, Code, Image, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ToolCall } from '@/lib/types'

interface ToolCallCardProps {
  toolCall: ToolCall
}

const toolIcons = {
  file_read: FileText,
  web_search: Search,
  code_execution: Code,
  image_generation: Image,
}

const toolLabels = {
  file_read: 'Read',
  web_search: 'Search',
  code_execution: 'Run code',
  image_generation: 'Generate image',
}

export function ToolCallCard({ toolCall }: ToolCallCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const Icon = toolIcons[toolCall.type]
  const label = toolLabels[toolCall.type]
  const isRunning = toolCall.status === 'running' || toolCall.status === 'pending'

  return (
    <div className="group">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 py-1 w-full text-left"
      >
        {isRunning ? (
          <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
        ) : (
          <Icon className={cn(
            "w-4 h-4 text-muted-foreground transition-colors",
            "group-hover:text-foreground"
          )} />
        )}
        <span className="text-sm text-muted-foreground">
          {label} {toolCall.name || toolCall.input}
        </span>
        {(toolCall.input || toolCall.output) && (
          <ChevronRight 
            className={cn(
              "w-4 h-4 text-muted-foreground transition-transform duration-200",
              isExpanded && "rotate-90"
            )} 
          />
        )}
      </button>
      
      {(toolCall.input || toolCall.output) && (
        <div className={cn(
          "overflow-hidden transition-all duration-200",
          isExpanded ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="pl-6 py-2 border-l-2 border-muted-foreground/30 ml-2 mt-1 space-y-2">
            {toolCall.input && (
              <div>
                <p className="text-xs text-muted-foreground/70 mb-1">Input</p>
                <p className="text-sm text-muted-foreground font-mono bg-secondary/30 px-2 py-1 rounded">
                  {toolCall.input}
                </p>
              </div>
            )}
            {toolCall.output && (
              <div>
                <p className="text-xs text-muted-foreground/70 mb-1">Output</p>
                <p className="text-sm text-muted-foreground font-mono bg-secondary/30 px-2 py-1 rounded whitespace-pre-wrap max-h-32 overflow-auto scrollbar-thin">
                  {toolCall.output}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
