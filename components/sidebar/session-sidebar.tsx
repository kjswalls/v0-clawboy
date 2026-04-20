'use client'

import { X, Plus, Search, ChevronRight, ChevronDown, MessageSquare, Home, FolderOpen, Sparkles, Zap } from 'lucide-react'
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
  const [favoritesExpanded, setFavoritesExpanded] = useState(true)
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
          "fixed inset-y-0 left-0 w-[300px] max-w-[85vw] bg-background z-50 flex flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Decorative top gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        {/* Header with visual flair */}
        <div className="relative safe-area-top">
          {/* Background glow effect */}
          <div className="absolute top-0 left-1/4 w-48 h-24 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
          
          <div className="relative flex items-center justify-between px-5 py-4">
            <div className="flex items-center gap-3">
              {/* Animated icon container */}
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">ClawBoy</h2>
                <p className="text-xs text-muted-foreground">Your AI Assistant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-foreground rounded-xl hover:bg-secondary transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* New Chat Button */}
        <div className="px-4 pb-4">
          <button
            onClick={() => {
              onNewSession()
              onClose()
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            <Zap className="w-4 h-4" />
            <span>New Chat</span>
          </button>
        </div>
        
        {/* Navigation Section */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 px-1 pb-2">
            <Home className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Navigation</span>
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-1.5 space-y-0.5">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
              <Search className="w-4 h-4" />
              Search
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
              <Home className="w-4 h-4" />
              Home
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-sm">
              <FolderOpen className="w-4 h-4" />
              Projects
            </button>
          </div>
        </div>
        
        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-thin">
          {/* Favorites/Pinned Section */}
          {filteredPinned.length > 0 && (
            <div className="mb-4">
              <button 
                onClick={() => setFavoritesExpanded(!favoritesExpanded)}
                className="w-full flex items-center gap-2 px-1 pb-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-medium text-primary uppercase tracking-wider">Favorites</span>
                <div className="flex-1" />
                <ChevronRight className={cn(
                  "w-4 h-4 text-muted-foreground transition-transform duration-200",
                  favoritesExpanded && "rotate-90"
                )} />
              </button>
              
              {favoritesExpanded && (
                <div className="bg-card rounded-2xl border border-border p-1.5 space-y-0.5 animate-in slide-in-from-top-2 duration-200">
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
            </div>
          )}
          
          {/* Recent Chats Section */}
          <div>
            <button 
              onClick={() => setRecentsExpanded(!recentsExpanded)}
              className="w-full flex items-center gap-2 px-1 pb-2"
            >
              <MessageSquare className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Recent Chats</span>
              <div className="flex-1" />
              <ChevronDown className={cn(
                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                !recentsExpanded && "-rotate-90"
              )} />
            </button>
            
            {recentsExpanded && (
              <div className="bg-card rounded-2xl border border-border p-1.5 space-y-0.5 animate-in slide-in-from-top-2 duration-200">
                {filteredUnpinned.length > 0 ? (
                  <>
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
                      <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                        <span>View More</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-3">
                      <MessageSquare className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground text-sm">No recent chats</p>
                    <p className="text-muted-foreground/60 text-xs mt-1">Start a new conversation</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        
        {/* Footer */}
        <div className="border-t border-border bg-card/50 backdrop-blur-sm px-5 py-4">
          <p className="text-xs text-muted-foreground text-center">
            {sessions.length} conversation{sessions.length !== 1 ? 's' : ''} total
          </p>
        </div>
      </div>
    </>
  )
}
