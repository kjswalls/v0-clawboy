'use client'

import { useState } from 'react'
import { Pin, Trash2, Edit2, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Session } from '@/lib/types'

interface SessionItemProps {
  session: Session
  isActive: boolean
  onSelect: () => void
  onPin: () => void
  onDelete: () => void
  onRename: (newTitle: string) => void
}

function formatRelativeTime(date: Date) {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function SessionItem({ 
  session, 
  isActive, 
  onSelect, 
  onPin, 
  onDelete, 
  onRename 
}: SessionItemProps) {
  const [showActions, setShowActions] = useState(false)
  const [isRenaming, setIsRenaming] = useState(false)
  const [renameValue, setRenameValue] = useState(session.title)

  const handleRename = () => {
    if (renameValue.trim() && renameValue !== session.title) {
      onRename(renameValue.trim())
    }
    setIsRenaming(false)
  }

  return (
    <div
      className={cn(
        "group relative px-3 py-3 rounded-xl cursor-pointer transition-all",
        isActive 
          ? "bg-sidebar-accent" 
          : "hover:bg-sidebar-accent/50"
      )}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {isRenaming ? (
            <input
              type="text"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onBlur={handleRename}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRename()
                if (e.key === 'Escape') {
                  setRenameValue(session.title)
                  setIsRenaming(false)
                }
              }}
              onClick={(e) => e.stopPropagation()}
              autoFocus
              className="w-full bg-transparent text-sm font-medium text-sidebar-foreground outline-none border-b border-sidebar-primary"
            />
          ) : (
            <h3 className="text-sm font-medium text-sidebar-foreground truncate flex items-center gap-1.5">
              {session.isPinned && (
                <Pin className="w-3 h-3 text-sidebar-primary flex-shrink-0" />
              )}
              {session.title}
            </h3>
          )}
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {session.preview}
          </p>
        </div>
        
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
            {formatRelativeTime(session.timestamp)}
          </span>
          
          <div className={cn(
            "flex items-center transition-opacity",
            showActions ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowActions(!showActions)
              }}
              className="p-1 rounded hover:bg-sidebar-accent"
            >
              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Actions dropdown */}
      {showActions && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={(e) => {
              e.stopPropagation()
              setShowActions(false)
            }} 
          />
          <div className="absolute right-2 top-full mt-1 z-20 bg-popover border border-border rounded-lg shadow-xl py-1 animate-fade-in">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onPin()
                setShowActions(false)
              }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted transition-colors"
            >
              <Pin className="w-4 h-4" />
              {session.isPinned ? 'Unpin' : 'Pin'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsRenaming(true)
                setShowActions(false)
              }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Rename
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
                setShowActions(false)
              }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}
