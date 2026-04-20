'use client'

import { useState } from 'react'
import { Pin, Trash2, Edit2, MoreHorizontal, MessageSquare } from 'lucide-react'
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
        "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all",
        isActive 
          ? "bg-primary/10 shadow-[0_0_20px_rgba(167,139,250,0.1)]" 
          : "hover:bg-secondary/50"
      )}
      onClick={onSelect}
    >
      {/* Icon */}
      <div className={cn(
        "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
        isActive ? "bg-primary/20" : "bg-secondary"
      )}>
        {session.isPinned ? (
          <Pin className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
        ) : (
          <MessageSquare className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
        )}
      </div>
      
      {/* Title */}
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
            className="w-full bg-transparent text-sm text-foreground outline-none border-b border-primary"
          />
        ) : (
          <span className={cn(
            "text-sm truncate block",
            isActive ? "text-foreground" : "text-foreground/80"
          )}>
            {session.title}
          </span>
        )}
      </div>
      
      {/* More button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          setShowActions(!showActions)
        }}
        className={cn(
          "p-1.5 rounded-lg transition-all flex-shrink-0",
          showActions ? "opacity-100 bg-secondary" : "opacity-0 group-hover:opacity-100",
          "hover:bg-secondary"
        )}
      >
        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
      </button>
      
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
          <div className="absolute right-0 top-full mt-1 z-20 bg-card border border-border rounded-xl shadow-xl p-1.5 min-w-[150px] animate-in fade-in slide-in-from-top-2 duration-150">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onPin()
                setShowActions(false)
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-foreground hover:bg-secondary/50 transition-colors rounded-lg"
            >
              <Pin className="w-4 h-4 text-muted-foreground" />
              {session.isPinned ? 'Unpin' : 'Pin'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsRenaming(true)
                setShowActions(false)
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-foreground hover:bg-secondary/50 transition-colors rounded-lg"
            >
              <Edit2 className="w-4 h-4 text-muted-foreground" />
              Rename
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
                setShowActions(false)
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-colors rounded-lg"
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
