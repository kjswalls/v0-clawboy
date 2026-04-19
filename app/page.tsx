'use client'

import { useState } from 'react'
import { ChatScreen } from '@/components/chat/chat-screen'
import { SessionSidebar } from '@/components/sidebar/session-sidebar'
import { SettingsScreen } from '@/components/settings/settings-screen'
import { 
  demoSessions, 
  demoMessages, 
  demoServerProfiles 
} from '@/lib/demo-data'
import type { Message, Session, ServerProfile, ConnectionStatus } from '@/lib/types'

export default function Home() {
  // State management
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [sessions, setSessions] = useState<Session[]>(demoSessions)
  const [activeSessionId, setActiveSessionId] = useState<string>('1')
  const [messages, setMessages] = useState<Message[]>(demoMessages)
  const [serverProfiles, setServerProfiles] = useState<ServerProfile[]>(demoServerProfiles)
  const [connectionStatus] = useState<ConnectionStatus>('connected')
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [currentAgent, setCurrentAgent] = useState('claude-sonnet')
  const [isLoading, setIsLoading] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [selectedModel, setSelectedModel] = useState('Claude 4')
  const [selectedAgent, setSelectedAgent] = useState('main')
  const [contextUsed, setContextUsed] = useState(24000)

  // Get active profile
  const activeProfile = serverProfiles.find(p => p.isActive) || null

  // Handlers
  const handleSend = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setIsThinking(true)

    // Simulate AI response with thinking
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        isStreaming: true,
        thinking: [
          {
            id: 'think-' + Date.now(),
            content: 'Analyzing the user\'s request and formulating a comprehensive response...',
            isExpanded: true,
          },
        ],
      }
      setMessages(prev => [...prev, aiMessage])

      // Simulate streaming response
      setTimeout(() => {
        setMessages(prev => prev.map(m => 
          m.id === aiMessage.id 
            ? {
                ...m,
                isStreaming: false,
                content: 'I understand your question. Let me help you with that. This is a demo response showing how the chat interface handles AI responses with markdown support, **bold text**, and `inline code`.',
              }
            : m
        ))
        setIsLoading(false)
        setIsThinking(false)
      }, 2000)
    }, 500)
  }

  const handleStop = () => {
    setIsLoading(false)
    setIsThinking(false)
  }

  const handleNewSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      title: 'New Session',
      preview: 'Start a new conversation...',
      timestamp: new Date(),
      isPinned: false,
      messageCount: 0,
    }
    setSessions(prev => [newSession, ...prev])
    setActiveSessionId(newSession.id)
    setMessages([])
  }

  const handleSelectSession = (id: string) => {
    setActiveSessionId(id)
    // In a real app, you would fetch messages for this session
    if (id === '1') {
      setMessages(demoMessages)
    } else {
      setMessages([])
    }
  }

  const handlePinSession = (id: string) => {
    setSessions(prev => prev.map(s => 
      s.id === id ? { ...s, isPinned: !s.isPinned } : s
    ))
  }

  const handleDeleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id))
    if (activeSessionId === id && sessions.length > 1) {
      setActiveSessionId(sessions.find(s => s.id !== id)?.id || '')
    }
  }

  const handleRenameSession = (id: string, newTitle: string) => {
    setSessions(prev => prev.map(s => 
      s.id === id ? { ...s, title: newTitle } : s
    ))
  }

  const handleSelectProfile = (id: string) => {
    setServerProfiles(prev => prev.map(p => ({
      ...p,
      isActive: p.id === id,
    })))
  }

  const handleAddProfile = (profile: Omit<ServerProfile, 'id'>) => {
    const newProfile: ServerProfile = {
      ...profile,
      id: Date.now().toString(),
    }
    setServerProfiles(prev => [...prev, newProfile])
  }

  const handleDeleteProfile = (id: string) => {
    setServerProfiles(prev => prev.filter(p => p.id !== id))
  }

  return (
    <main className="h-dvh w-full overflow-hidden relative">
      {/* Main Chat Screen */}
      <ChatScreen
        messages={messages}
        connectionStatus={connectionStatus}
        onSend={handleSend}
        onMenuClick={() => setSidebarOpen(true)}
        onSettingsClick={() => setSettingsOpen(true)}
        disabled={isLoading && !isThinking}
        isThinking={isThinking}
        onStop={handleStop}
        model={selectedModel}
        agent={selectedAgent}
        contextUsed={contextUsed}
        contextTotal={200000}
      />

      {/* Session Sidebar */}
      <SessionSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onPinSession={handlePinSession}
        onDeleteSession={handleDeleteSession}
        onRenameSession={handleRenameSession}
      />

      {/* Settings Screen */}
      <SettingsScreen
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        serverProfiles={serverProfiles}
        activeProfile={activeProfile}
        connectionStatus={connectionStatus}
        isDarkMode={isDarkMode}
        currentAgent={currentAgent}
        pairingCode="ABC-123-XYZ"
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onSelectProfile={handleSelectProfile}
        onAddProfile={handleAddProfile}
        onDeleteProfile={handleDeleteProfile}
        onSelectAgent={setCurrentAgent}
      />
    </main>
  )
}
