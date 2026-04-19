'use client'

import { Menu, Settings } from 'lucide-react'
import { ConnectionStatus } from './connection-status'
import type { ConnectionStatus as ConnectionStatusType } from '@/lib/types'

interface ChatHeaderProps {
  onMenuClick: () => void
  onSettingsClick: () => void
  connectionStatus: ConnectionStatusType
}

export function ChatHeader({ onMenuClick, onSettingsClick, connectionStatus }: ChatHeaderProps) {
  return (
    <header className="flex items-start justify-between px-4 py-3 safe-area-top bg-background/80 backdrop-blur-lg border-b border-border sticky top-0 z-10">
      <button
        onClick={onMenuClick}
        className="p-2 -ml-2 mt-1 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>
      
      <div className="flex flex-col items-center">
        <h1 className="text-base font-semibold text-foreground">ClawBoy</h1>
        <ConnectionStatus status={connectionStatus} />
      </div>
      
      <button
        onClick={onSettingsClick}
        className="p-2 -mr-2 mt-1 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
        aria-label="Settings"
      >
        <Settings className="w-5 h-5" />
      </button>
    </header>
  )
}
