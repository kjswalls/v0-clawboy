'use client'

import { Menu, Settings2 } from 'lucide-react'
import { ConnectionStatus } from './connection-status'
import { AIAvatar } from './ai-avatar'
import type { ConnectionStatus as ConnectionStatusType } from '@/lib/types'

interface ChatHeaderProps {
  onMenuClick: () => void
  onSettingsClick: () => void
  connectionStatus: ConnectionStatusType
  agent?: string
  model?: string
  contextUsed?: number
  contextTotal?: number
  isThinking?: boolean
  onAvatarClick?: () => void
}

export function ChatHeader({ 
  onMenuClick, 
  onSettingsClick, 
  connectionStatus,
  agent = 'main',
  model = 'Claude 4',
  contextUsed = 0,
  contextTotal = 200000,
  isThinking = false,
  onAvatarClick,
}: ChatHeaderProps) {
  const contextPercentage = Math.round((contextUsed / contextTotal) * 100)
  const formatTokens = (n: number) => n >= 1000 ? `${Math.round(n / 1000)}k` : n.toString()

  return (
    <header className="relative safe-area-top bg-background/80 backdrop-blur-lg sticky top-0 z-10">
      {/* Gradient bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      
      {/* Avatar row */}
      <div className="flex justify-center pt-3 pb-2">
        <AIAvatar 
          state={isThinking ? 'thinking' : 'idle'} 
          size="lg" 
          onClick={onAvatarClick}
        />
      </div>
      
      {/* Info row */}
      <div className="flex items-center gap-3 px-4 pb-3">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2 flex-1 min-w-0 justify-center">
          <h1 className="text-base font-semibold text-foreground truncate">{agent}</h1>
          <div className="w-px h-4 bg-border shrink-0" />
          <div className="flex items-center shrink-0">
            <ConnectionStatus status={connectionStatus} />
          </div>
          <div className="w-px h-4 bg-border shrink-0" />
          <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
            {model} · {formatTokens(contextUsed)}/{formatTokens(contextTotal)} ({contextPercentage}%)
          </span>
        </div>
        
        <button
          onClick={onSettingsClick}
          className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
          aria-label="Settings"
        >
          <Settings2 className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}
