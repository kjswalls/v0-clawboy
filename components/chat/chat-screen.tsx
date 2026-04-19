'use client'

import { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import type { Message, ConnectionStatus } from '@/lib/types'
import { ChatHeader } from './chat-header'
import { ChatInput } from './chat-input'
import { MessageBubble } from './message-bubble'
import { EmptyState } from './empty-state'

interface ChatScreenProps {
  messages: Message[]
  connectionStatus: ConnectionStatus
  onSend: (message: string) => void
  onMenuClick: () => void
  onSettingsClick: () => void
  disabled?: boolean
  isThinking?: boolean
  onStop?: () => void
  model?: string
  agent?: string
  contextUsed?: number
  contextTotal?: number
}

export function ChatScreen({ 
  messages, 
  connectionStatus, 
  onSend, 
  onMenuClick, 
  onSettingsClick,
  disabled = false,
  isThinking = false,
  onStop,
  model = 'Claude 4',
  agent = 'main',
  contextUsed = 0,
  contextTotal = 200000,
}: ChatScreenProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const isEmpty = messages.length === 0

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="flex flex-col h-full bg-background">
      <ChatHeader 
        onMenuClick={onMenuClick}
        onSettingsClick={onSettingsClick}
        connectionStatus={connectionStatus}
        agent={agent}
        model={model}
        contextUsed={contextUsed}
        contextTotal={contextTotal}
        isThinking={isThinking}
      />
      
      {isEmpty ? (
        <EmptyState onSuggestionClick={onSend} />
      ) : (
        <div 
          ref={scrollRef}
          className={cn(
            "flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin"
          )}
        >
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>
      )}
      
      <ChatInput 
        onSend={onSend} 
        disabled={disabled}
        isThinking={isThinking}
        onStop={onStop}
        model={model}
        agent={agent}
      />
    </div>
  )
}
