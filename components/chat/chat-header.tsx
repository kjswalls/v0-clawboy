'use client'

import Image from 'next/image'
import { Menu, Settings2 } from 'lucide-react'

interface ChatHeaderProps {
  onMenuClick: () => void
  onSettingsClick: () => void
}

export function ChatHeader({ 
  onMenuClick, 
  onSettingsClick, 
}: ChatHeaderProps) {
  return (
    <header className="relative safe-area-top bg-background/80 backdrop-blur-lg sticky top-0 z-10">
      {/* Gradient bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Center Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image 
            src="/images/logo.svg" 
            alt="Logo" 
            width={36} 
            height={36}
            className="object-contain"
          />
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
