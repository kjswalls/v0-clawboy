'use client'

import { useState } from 'react'
import { ChevronRight, Brain } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ThinkingBlock as ThinkingBlockType } from '@/lib/types'

interface ThinkingBlockProps {
  thinking: ThinkingBlockType
  isActive?: boolean
  duration?: string
  showConnector?: boolean
}

export function ThinkingBlock({ thinking, isActive = false, duration, showConnector = false }: ThinkingBlockProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="group relative">
      {/* Vertical connector line */}
      {showConnector && (
        <div className="absolute left-[7px] -top-1 h-1 border-l-2 border-dashed border-primary/40" />
      )}
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 py-1 w-full text-left"
      >
        <Brain className={cn(
          "w-4 h-4 text-muted-foreground flex-shrink-0",
          isActive && "animate-pulse"
        )} />
        
        <span className={cn(
          "text-sm text-muted-foreground flex-1",
          isActive && "animate-shimmer"
        )}>
          {isActive ? 'Thinking...' : 'Thought'}
        </span>
        
        {/* Duration badge */}
        {!isActive && duration && (
          <span className="text-xs text-muted-foreground/60 mr-1">
            {duration}
          </span>
        )}
        
        <ChevronRight 
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform duration-200",
            isExpanded && "rotate-90"
          )} 
        />
      </button>
      
      <div className={cn(
        "overflow-hidden transition-all duration-200",
        isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="pl-8 py-2 border-l-2 border-dashed border-primary/30 ml-3 mt-1">
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {thinking.content}
          </p>
        </div>
      </div>
    </div>
  )
}
