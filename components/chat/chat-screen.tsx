'use client'

import { useRef, useEffect, useState } from 'react'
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
  const [showThinking, setShowThinking] = useState(true)
  const [showToolCalls, setShowToolCalls] = useState(true)
  const [isScrolledFromTop, setIsScrolledFromTop] = useState(false)
  const isEmpty = messages.length === 0

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleScroll = () => {
    if (scrollRef.current) {
      setIsScrolledFromTop(scrollRef.current.scrollTop > 10)
    }
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <ChatHeader 
        onMenuClick={onMenuClick}
        onSettingsClick={onSettingsClick}
      />
      
      {isEmpty ? (
        <EmptyState onSuggestionClick={onSend} />
      ) : (
        <div className="relative flex-1 overflow-hidden">
          {/* Top fade gradient - only visible when scrolled */}
          <div 
            className={cn(
              "absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none transition-opacity duration-200",
              isScrolledFromTop ? "opacity-100" : "opacity-0"
            )} 
          />
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className={cn(
              "h-full overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin"
            )}
          >
            {messages.map((message, index) => {
            // Find if this is the latest assistant message
            const isLatestAssistant = message.role === 'assistant' && 
              !messages.slice(index + 1).some(m => m.role === 'assistant')
            
            return (
              <MessageBubble 
                key={message.id} 
                message={message} 
                isLatestAssistant={isLatestAssistant}
                isThinking={isThinking}
                showThinking={showThinking}
                showToolCalls={showToolCalls}
              />
            )
          })}
          </div>
        </div>
      )}
      
      <ChatInput 
        onSend={onSend} 
        disabled={disabled}
        isThinking={isThinking}
        onStop={onStop}
        model={model}
        agent={agent}
        connectionStatus={connectionStatus}
        contextUsed={contextUsed}
        contextTotal={contextTotal}
        showThinking={showThinking}
        showToolCalls={showToolCalls}
        onToggleThinking={() => setShowThinking(!showThinking)}
        onToggleToolCalls={() => setShowToolCalls(!showToolCalls)}
      />
    </div>
  )
}
