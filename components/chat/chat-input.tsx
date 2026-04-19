'use client'

import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { 
  Plus, 
  Sparkles, 
  Search, 
  Compass, 
  Globe, 
  Circle,
  Mic,
  ArrowUp,
  X,
  Square,
  Settings2,
  Clock,
  Loader2,
  Image as ImageIcon,
  FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { CommandPalette } from './command-palette'

interface Attachment {
  id: string
  name: string
  type: 'image' | 'file'
  preview?: string
}

interface ChatInputProps {
  onSend: (message: string, attachments?: Attachment[]) => void
  disabled?: boolean
  isThinking?: boolean
  onStop?: () => void
  model?: string
  agent?: string
}

const suggestionChips = [
  { icon: '💡', label: 'Clarify user problem', color: 'text-blue-400' },
  { icon: '✨', label: 'Define user context', color: 'text-purple-400' },
  { icon: '📋', label: 'Select deliverable', color: 'text-green-400' },
  { icon: '🔧', label: 'Refine requirements', color: 'text-pink-400' },
]

export function ChatInput({ 
  onSend, 
  disabled, 
  isThinking = false,
  onStop,
  model = 'Claude 4',
  agent = 'ClawBoy Agent'
}: ChatInputProps) {
  const [value, setValue] = useState('')
  const [showCommands, setShowCommands] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')
  const [selectedCommandIndex, setSelectedCommandIndex] = useState(0)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [autocomplete, setAutocomplete] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`
    }
  }, [value])

  useEffect(() => {
    if (value.startsWith('/')) {
      setShowCommands(true)
      setCommandQuery(value.slice(1))
      setSelectedCommandIndex(0)
    } else {
      setShowCommands(false)
      setCommandQuery('')
    }

    // Demo autocomplete
    if (value.toLowerCase().startsWith('analyze the attached') && !value.includes('usability')) {
      setAutocomplete(' interface screenshot and identify potential usability issues')
    } else if (value.toLowerCase().startsWith('help me understand') && !value.includes('dropping')) {
      setAutocomplete(' why users are dropping off during onboarding')
    } else {
      setAutocomplete('')
    }
  }, [value])

  const handleSend = () => {
    if ((!value.trim() && attachments.length === 0) || disabled || isThinking) return
    onSend(value.trim(), attachments)
    setValue('')
    setAttachments([])
    setShowCommands(false)
    setAutocomplete('')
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
        setShowCommands(false)
        setValue('')
      } else if (e.key === 'Escape') {
        setShowCommands(false)
      }
      return
    }

    // Accept autocomplete with Tab
    if (e.key === 'Tab' && autocomplete) {
      e.preventDefault()
      setValue(value + autocomplete)
      setAutocomplete('')
      return
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    
    const newAttachments: Attachment[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.startsWith('image/') ? 'image' : 'file',
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
    }))
    
    setAttachments(prev => [...prev, ...newAttachments])
    e.target.value = ''
  }

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id))
  }

  const handleChipClick = (label: string) => {
    setValue(label)
    textareaRef.current?.focus()
  }

  return (
    <div className="relative px-4 py-3 safe-area-bottom bg-background">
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

      {/* Header Bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {/* Model Indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full border border-border">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">C</span>
            </div>
            <span className="text-xs font-medium text-foreground">{model}</span>
          </div>
          {/* Agent Indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full border border-border">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-[8px]">🐾</span>
            </div>
            <span className="text-xs font-medium text-foreground">{agent}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary">
            <Settings2 className="w-4 h-4" />
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary">
            <Clock className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Main Input Container with Rainbow Glow */}
      <div className={cn(
        "relative rounded-2xl transition-all duration-300",
        isThinking && "rainbow-glow"
      )}>
        {/* Rainbow glow effect (visible when thinking) */}
        {isThinking && (
          <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-cyan-500 via-green-500 via-yellow-500 to-pink-500 opacity-75 blur-sm animate-rainbow-rotate" />
        )}
        
        <div className={cn(
          "relative bg-secondary rounded-2xl border border-border overflow-hidden",
          isThinking && "border-transparent"
        )}>
          {/* Image Attachments Preview */}
          {attachments.some(a => a.type === 'image') && (
            <div className="flex gap-2 p-3 pb-0">
              {attachments.filter(a => a.type === 'image').map((attachment) => (
                <div key={attachment.id} className="relative group">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted border border-border">
                    {attachment.preview ? (
                      <img 
                        src={attachment.preview} 
                        alt={attachment.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => removeAttachment(attachment.id)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-foreground text-background rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* File Attachments as Pills */}
          {attachments.some(a => a.type === 'file') && (
            <div className="flex flex-wrap gap-2 p-3 pb-0">
              {attachments.filter(a => a.type === 'file').map((attachment) => (
                <div 
                  key={attachment.id}
                  className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg border border-border"
                >
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-foreground">{attachment.name}</span>
                  <button
                    onClick={() => removeAttachment(attachment.id)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Text Input Area */}
          <div className="relative px-4 pt-3 pb-2">
            {isThinking ? (
              <p className="text-purple-400 py-2">Working on your request ...</p>
            ) : (
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything, @models, /prompts ..."
                  disabled={disabled || isThinking}
                  rows={1}
                  className={cn(
                    "w-full bg-transparent resize-none outline-none text-[15px] placeholder:text-muted-foreground",
                    "max-h-[120px] min-h-[24px] leading-relaxed"
                  )}
                />
                {/* Autocomplete suggestion overlay */}
                {autocomplete && value && (
                  <div className="absolute top-0 left-0 pointer-events-none text-[15px] leading-relaxed whitespace-pre-wrap">
                    <span className="invisible">{value}</span>
                    <span className="text-muted-foreground/50">{autocomplete}</span>
                  </div>
                )}
              </div>
            )}
            
            {/* Prompt Improvement Button */}
            <button className="absolute top-3 right-0 p-1 text-purple-400 hover:text-purple-300 transition-colors">
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex items-center justify-between px-3 py-2 border-t border-border/50">
            {/* Left Actions */}
            <div className="flex items-center gap-1">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Attach content"
              >
                <Plus className="w-5 h-5" />
              </button>
              <input 
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.txt,.md,.json,.csv"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <div className="w-px h-5 bg-border mx-1" />
              
              <button 
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button 
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Deep research"
              >
                <Compass className="w-5 h-5" />
              </button>
              <button 
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Experimental space"
              >
                <Globe className="w-5 h-5" />
              </button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              <button 
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Record"
              >
                <Circle className="w-5 h-5" />
              </button>
              <button 
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                aria-label="Voice input"
              >
                <Mic className="w-5 h-5" />
              </button>
              
              {isThinking ? (
                <button
                  onClick={onStop}
                  className="p-2.5 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors"
                  aria-label="Stop"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              ) : (
                <button
                  onClick={handleSend}
                  disabled={(!value.trim() && attachments.length === 0) || disabled}
                  className={cn(
                    "p-2.5 rounded-xl transition-all",
                    (value.trim() || attachments.length > 0) && !disabled
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "bg-muted text-muted-foreground"
                  )}
                  aria-label="Send message"
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Thinking Status Bar */}
      {isThinking && (
        <div className="flex items-center justify-between mt-2 px-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-4 h-4 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
            <span>Thinking...</span>
          </div>
          <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
        </div>
      )}

      {/* Suggestion Chips */}
      {!isThinking && !value && attachments.length === 0 && (
        <div className="flex flex-wrap gap-2 mt-3 justify-center">
          {suggestionChips.map((chip) => (
            <button
              key={chip.label}
              onClick={() => handleChipClick(chip.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary border border-border rounded-full text-sm text-foreground hover:bg-muted transition-colors"
            >
              <span className={cn("text-xs", chip.color)}>{chip.icon}</span>
              <span>{chip.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
