'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ThinkingBlock as ThinkingBlockType } from '@/lib/types'

interface ThinkingBlockProps {
  thinking: ThinkingBlockType
  isActive?: boolean
  duration?: string
}

export function ThinkingBlock({ thinking, isActive = false, duration }: ThinkingBlockProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="group">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 py-1 w-full text-left"
      >
        <ChevronRight 
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform duration-200",
            isExpanded && "rotate-90"
          )} 
        />
        <span className={cn(
          "text-sm text-muted-foreground",
          isActive && "animate-shimmer"
        )}>
          {isActive ? 'Thinking...' : `Thought${duration ? ` for ${duration}` : ''}`}
        </span>
      </button>
      
      <div className={cn(
        "overflow-hidden transition-all duration-200",
        isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="pl-6 py-2 border-l-2 border-muted-foreground/30 ml-2 mt-1">
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {thinking.content}
          </p>
        </div>
      </div>
    </div>
  )
}
