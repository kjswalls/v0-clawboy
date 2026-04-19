'use client'

import { useState } from 'react'
import { ChevronDown, Brain } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ThinkingBlock as ThinkingBlockType } from '@/lib/types'

interface ThinkingBlockProps {
  thinking: ThinkingBlockType
  isActive?: boolean
}

export function ThinkingBlock({ thinking, isActive = false }: ThinkingBlockProps) {
  const [isExpanded, setIsExpanded] = useState(thinking.isExpanded)

  return (
    <div className="animate-slide-up">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left transition-all duration-200",
          "bg-thinking/10 hover:bg-thinking/20 border border-thinking/20",
          isExpanded && "rounded-b-none border-b-0"
        )}
      >
        <div className={cn(
          "w-5 h-5 rounded-full flex items-center justify-center",
          "bg-thinking/20",
          isActive && "animate-pulse-thinking"
        )}>
          <Brain className="w-3 h-3 text-thinking" />
        </div>
        <span className="text-sm font-medium text-thinking">
          {isActive ? 'Thinking...' : 'Thought process'}
        </span>
        <ChevronDown 
          className={cn(
            "w-4 h-4 text-thinking/60 ml-auto transition-transform duration-200",
            isExpanded && "rotate-180"
          )} 
        />
      </button>
      
      <div className={cn(
        "overflow-hidden transition-all duration-200",
        isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-3 py-2 bg-thinking/5 border border-thinking/20 border-t-0 rounded-b-lg">
          <p className="text-sm text-muted-foreground font-mono leading-relaxed whitespace-pre-wrap">
            {thinking.content}
          </p>
        </div>
      </div>
    </div>
  )
}
