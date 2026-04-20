'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { ArrowDown } from 'lucide-react'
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
  const [isScrolledFromBottom, setIsScrolledFromBottom] = useState(false)
  const [hasNewMessages, setHasNewMessages] = useState(false)
  const prevMessageCountRef = useRef(messages.length)
  const isEmpty = messages.length === 0

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      })
      setHasNewMessages(false)
    }
  }, [])

  // Auto-scroll to bottom when new messages arrive (if already at bottom)
  useEffect(() => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
      const distanceFromBottom = scrollHeight - scrollTop - clientHeight
      
      // If we're near the bottom, auto-scroll
      if (distanceFromBottom < 100) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      } else if (messages.length > prevMessageCountRef.current) {
        // New messages arrived while scrolled up
        setHasNewMessages(true)
      }
    }
    prevMessageCountRef.current = messages.length
  }, [messages])

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
      const distanceFromBottom = scrollHeight - scrollTop - clientHeight
      
      setIsScrolledFromTop(scrollTop > 10)
      setIsScrolledFromBottom(distanceFromBottom > 200)
      
      // Clear new message indicator when scrolled to bottom
      if (distanceFromBottom < 50) {
        setHasNewMessages(false)
      }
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
          
          {/* Scroll to bottom button */}
          <button
            onClick={scrollToBottom}
            className={cn(
              "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary border border-border shadow-lg transition-all duration-200",
              isScrolledFromBottom 
                ? "opacity-100 translate-y-0" 
                : "opacity-0 translate-y-4 pointer-events-none"
            )}
          >
            {hasNewMessages && (
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            )}
            <ArrowDown className="w-3.5 h-3.5 text-foreground" />
            <span className="text-xs font-medium text-foreground">
              {hasNewMessages ? 'New messages' : 'Scroll to bottom'}
            </span>
          </button>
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
