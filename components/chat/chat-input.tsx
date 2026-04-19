'use client'

import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { Send, Paperclip } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CommandPalette } from './command-palette'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [showCommands, setShowCommands] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')
  const [selectedCommandIndex, setSelectedCommandIndex] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`
    }
  }, [value])

  useEffect(() => {
    // Check for slash command
    if (value.startsWith('/')) {
      setShowCommands(true)
      setCommandQuery(value.slice(1))
      setSelectedCommandIndex(0)
    } else {
      setShowCommands(false)
      setCommandQuery('')
    }
  }, [value])

  const handleSend = () => {
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
    setShowCommands(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (showCommands) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedCommandIndex(prev => prev + 1)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedCommandIndex(prev => Math.max(0, prev - 1))
      } else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        // Handle command selection
        setShowCommands(false)
        setValue('')
      } else if (e.key === 'Escape') {
        setShowCommands(false)
      }
      return
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative px-4 py-3 safe-area-bottom bg-background border-t border-border">
      {showCommands && (
        <CommandPalette 
          query={commandQuery}
          selectedIndex={selectedCommandIndex}
          onSelect={(cmd) => {
            setValue(`/${cmd.name} `)
            setShowCommands(false)
            textareaRef.current?.focus()
          }}
        />
      )}
      
      <div className="flex items-end gap-2 bg-secondary rounded-2xl px-3 py-2 border border-border focus-within:border-ring transition-colors">
        <button
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Attach file"
        >
          <Paperclip className="w-5 h-5" />
        </button>
        
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message ClawBoy..."
          disabled={disabled}
          rows={1}
          className={cn(
            "flex-1 bg-transparent resize-none outline-none py-2 text-[15px] placeholder:text-muted-foreground",
            "max-h-[150px] min-h-[24px]"
          )}
        />
        
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className={cn(
            "p-2 rounded-xl transition-all",
            value.trim() && !disabled
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "text-muted-foreground"
          )}
          aria-label="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
      
      <p className="text-[11px] text-muted-foreground text-center mt-2">
        Type / for commands
      </p>
    </div>
  )
}
