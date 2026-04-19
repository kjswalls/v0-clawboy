'use client'

import { X, Plus, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Session } from '@/lib/types'
import { SessionItem } from './session-item'
import { useState } from 'react'

interface SessionSidebarProps {
  isOpen: boolean
  onClose: () => void
  sessions: Session[]
  activeSessionId: string | null
  onSelectSession: (id: string) => void
  onNewSession: () => void
  onPinSession: (id: string) => void
  onDeleteSession: (id: string) => void
  onRenameSession: (id: string, newTitle: string) => void
}

export function SessionSidebar({
  isOpen,
  onClose,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onPinSession,
  onDeleteSession,
  onRenameSession,
}: SessionSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  
  const pinnedSessions = sessions.filter(s => s.isPinned)
  const unpinnedSessions = sessions.filter(s => !s.isPinned)
  
  const filteredPinned = pinnedSessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.preview.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const filteredUnpinned = unpinnedSessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.preview.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-background/80 backdrop-blur-sm z-40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-sidebar z-50 flex flex-col transition-transform duration-300 ease-out shadow-2xl",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 safe-area-top border-b border-sidebar-border">
          <h2 className="text-lg font-semibold text-sidebar-foreground">Sessions</h2>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-muted-foreground hover:text-sidebar-foreground rounded-lg hover:bg-sidebar-accent transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* New Session Button */}
        <div className="px-3 py-3">
          <div className="relative rounded-xl overflow-hidden p-[1px] bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 bg-[length:200%_100%] animate-rainbow-rotate">
            <button
              onClick={() => {
                onNewSession()
                onClose()
              }}
              className={cn(
                "w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] font-medium text-sm transition-all",
                "bg-sidebar text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <Plus className="w-4 h-4 text-primary" />
              New Session
            </button>
          </div>
        </div>
        
        {/* Search */}
        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sessions..."
              className="w-full bg-sidebar-accent/50 border border-sidebar-border rounded-lg pl-9 pr-3 py-2 text-sm placeholder:text-muted-foreground outline-none focus:border-sidebar-ring transition-colors"
            />
          </div>
        </div>
        
        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
          {/* Pinned Section */}
          {filteredPinned.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 py-2">
                Pinned
              </h3>
              <div className="space-y-1">
                {filteredPinned.map(session => (
                  <SessionItem
                    key={session.id}
                    session={session}
                    isActive={session.id === activeSessionId}
                    onSelect={() => {
                      onSelectSession(session.id)
                      onClose()
                    }}
                    onPin={() => onPinSession(session.id)}
                    onDelete={() => onDeleteSession(session.id)}
                    onRename={(title) => onRenameSession(session.id, title)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {/* Recent Section */}
          {filteredUnpinned.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 py-2">
                Recent
              </h3>
              <div className="space-y-1">
                {filteredUnpinned.map(session => (
                  <SessionItem
                    key={session.id}
                    session={session}
                    isActive={session.id === activeSessionId}
                    onSelect={() => {
                      onSelectSession(session.id)
                      onClose()
                    }}
                    onPin={() => onPinSession(session.id)}
                    onDelete={() => onDeleteSession(session.id)}
                    onRename={(title) => onRenameSession(session.id, title)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {filteredPinned.length === 0 && filteredUnpinned.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-muted-foreground text-sm">No sessions found</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
