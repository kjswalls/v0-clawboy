'use client'

import { X, Plus, Search, ChevronRight, ChevronDown, MessageSquare, Home, FolderOpen, Sparkles } from 'lucide-react'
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
  const [favoritesExpanded, setFavoritesExpanded] = useState(false)
  const [recentsExpanded, setRecentsExpanded] = useState(true)
  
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
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 w-[280px] max-w-[85vw] bg-card z-50 flex flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="safe-area-top">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-sky-400 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-foreground">ClawBoy</span>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* New Chat Button */}
        <div className="px-3 pb-3">
          <button
            onClick={() => {
              onNewSession()
              onClose()
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-secondary hover:bg-muted text-foreground text-sm font-medium transition-colors"
          >
            <span>New Chat</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
        
        {/* Navigation Items */}
        <nav className="px-3 space-y-0.5">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
            <Search className="w-4 h-4" />
            Search
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
            <Home className="w-4 h-4" />
            Home
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
            <FolderOpen className="w-4 h-4" />
            Projects
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
            <MessageSquare className="w-4 h-4" />
            Chats
          </button>
        </nav>
        
        {/* Divider */}
        <div className="my-3 mx-3 h-px bg-border" />
        
        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
          {/* Favorites/Pinned Section */}
          <button 
            onClick={() => setFavoritesExpanded(!favoritesExpanded)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Favorites</span>
            <ChevronRight className={cn(
              "w-4 h-4 transition-transform duration-200",
              favoritesExpanded && "rotate-90"
            )} />
          </button>
          
          {favoritesExpanded && filteredPinned.length > 0 && (
            <div className="space-y-0.5 mb-2 animate-in slide-in-from-top-2 duration-200">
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
          )}
          
          {/* Recent Chats Section */}
          <button 
            onClick={() => setRecentsExpanded(!recentsExpanded)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Recent Chats</span>
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform duration-200",
              !recentsExpanded && "-rotate-90"
            )} />
          </button>
          
          {recentsExpanded && (
            <div className="space-y-0.5 animate-in slide-in-from-top-2 duration-200">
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
              
              {filteredUnpinned.length > 5 && (
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <span className="text-muted-foreground">...</span>
                  More
                </button>
              )}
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
