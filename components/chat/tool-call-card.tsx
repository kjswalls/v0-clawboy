'use client'

import { useState } from 'react'
import { ChevronDown, FileText, Search, Code, Image, Check, Loader2, AlertCircle } from 'lucide-react'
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
  file_read: 'Reading file',
  web_search: 'Searching web',
  code_execution: 'Running code',
  image_generation: 'Generating image',
}

export function ToolCallCard({ toolCall }: ToolCallCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const Icon = toolIcons[toolCall.type]
  const label = toolLabels[toolCall.type]
  const isRunning = toolCall.status === 'running' || toolCall.status === 'pending'
  const isCompleted = toolCall.status === 'completed'
  const isError = toolCall.status === 'error'

  return (
    <div className="animate-slide-up">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-all duration-200",
          "bg-tool/10 hover:bg-tool/20 border border-tool/20",
          isExpanded && "rounded-b-none border-b-0"
        )}
      >
        <div className={cn(
          "w-7 h-7 rounded-lg flex items-center justify-center",
          "bg-tool/20",
          isRunning && "animate-pulse-thinking"
        )}>
          <Icon className="w-4 h-4 text-tool" />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">
            {isRunning ? label : toolCall.name}
          </p>
          {toolCall.input && !isExpanded && (
            <p className="text-xs text-muted-foreground truncate">
              {toolCall.input}
            </p>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {isRunning && (
            <Loader2 className="w-4 h-4 text-tool animate-spin" />
          )}
          {isCompleted && (
            <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
              <Check className="w-3 h-3 text-success" />
            </div>
          )}
          {isError && (
            <div className="w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center">
              <AlertCircle className="w-3 h-3 text-destructive" />
            </div>
          )}
          <ChevronDown 
            className={cn(
              "w-4 h-4 text-muted-foreground transition-transform duration-200",
              isExpanded && "rotate-180"
            )} 
          />
        </div>
      </button>
      
      <div className={cn(
        "overflow-hidden transition-all duration-200",
        isExpanded ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-3 py-2 bg-tool/5 border border-tool/20 border-t-0 rounded-b-lg space-y-2">
          {toolCall.input && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Input</p>
              <p className="text-sm font-mono text-foreground bg-secondary/50 px-2 py-1 rounded">
                {toolCall.input}
              </p>
            </div>
          )}
          {toolCall.output && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Output</p>
              <p className="text-sm font-mono text-foreground bg-secondary/50 px-2 py-1 rounded whitespace-pre-wrap max-h-32 overflow-auto scrollbar-thin">
                {toolCall.output}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
