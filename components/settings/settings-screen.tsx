'use client'

import { useState } from 'react'
import { ArrowLeft, Server, Moon, Sun, Plus, Trash2, Check, ScrollText, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ServerProfile, ConnectionStatus } from '@/lib/types'
import { AddServerSheet } from './add-server-sheet'

interface SettingsScreenProps {
  isOpen: boolean
  onClose: () => void
  serverProfiles: ServerProfile[]
  activeProfile: ServerProfile | null
  connectionStatus: ConnectionStatus
  isDarkMode: boolean
  onToggleTheme: () => void
  onSelectProfile: (id: string) => void
  onAddProfile: (profile: Omit<ServerProfile, 'id'>) => void
  onDeleteProfile: (id: string) => void
}

export function SettingsScreen({
  isOpen,
  onClose,
  serverProfiles,
  activeProfile,
  connectionStatus,
  isDarkMode,
  onToggleTheme,
  onSelectProfile,
  onAddProfile,
  onDeleteProfile,
}: SettingsScreenProps) {
  const [showAddProfile, setShowAddProfile] = useState(false)
  const [editingProfile, setEditingProfile] = useState<ServerProfile | null>(null)

  const handleAddProfile = async (profile: {
    name: string
    url: string
    port: string
    authType: 'token' | 'password'
    authValue: string
  }): Promise<boolean> => {
    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Build the full URL with port
    const fullUrl = profile.port 
      ? `${profile.url}:${profile.port}`
      : profile.url

    onAddProfile({
      name: profile.name,
      url: fullUrl,
      authToken: profile.authValue,
      isActive: false,
    })
    
    return true // Return true if connection succeeded
  }

  const statusColors = {
    connected: 'bg-success',
    connecting: 'bg-warning animate-pulse',
    disconnected: 'bg-destructive',
  }

  const statusLabels = {
    connected: 'Connected',
    connecting: 'Connecting...',
    disconnected: 'Disconnected',
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col animate-fade-in">
      {/* Header */}
      <header className="safe-area-top border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={onClose}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Server Connection Section */}
        <section className="px-4 py-4">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Server Connection
          </h2>
          
          <div className="space-y-3">
            {/* Active connection status */}
            {activeProfile && (
              <div className="bg-card rounded-xl border border-border p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <Server className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activeProfile.name}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                        {activeProfile.url}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", statusColors[connectionStatus])} />
                    <span className="text-xs text-muted-foreground">{statusLabels[connectionStatus]}</span>
                  </div>
                </div>
                
                {/* Gateway action buttons */}
                <div className="flex gap-2 pt-3 border-t border-border">
                  <button
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-secondary hover:bg-muted transition-colors text-foreground"
                  >
                    <ScrollText className="w-4 h-4" />
                    Gateway Logs
                  </button>
                  <button
                    onClick={() => {
                      setEditingProfile(activeProfile)
                      setShowAddProfile(true)
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-secondary hover:bg-muted transition-colors text-foreground"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                </div>
              </div>
            )}
            
            {/* Server profiles list */}
            <div className="space-y-2">
              {serverProfiles.map(profile => (
                <button
                  key={profile.id}
                  onClick={() => onSelectProfile(profile.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-xl border transition-colors",
                    profile.isActive
                      ? "bg-primary/10 border-primary/30"
                      : "bg-card border-border hover:border-ring"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                      profile.isActive ? "border-primary bg-primary" : "border-muted"
                    )}>
                      {profile.isActive && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-foreground">{profile.name}</p>
                      <p className="text-xs text-muted-foreground">{profile.url}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setEditingProfile(profile)
                        setShowAddProfile(true)
                      }}
                      className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
                      aria-label="Configure profile"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteProfile(profile.id)
                      }}
                      className="p-2 text-muted-foreground hover:text-destructive rounded-lg hover:bg-secondary transition-colors"
                      aria-label="Delete profile"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </button>
              ))}
            </div>
            
            {/* Add new profile button */}
            <button
              onClick={() => {
                setEditingProfile(null)
                setShowAddProfile(true)
              }}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-border text-muted-foreground hover:border-ring hover:text-foreground transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">Add Server Profile</span>
            </button>
          </div>
        </section>
        
        {/* Appearance Section */}
        <section className="px-4 py-4 border-t border-border">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Appearance
          </h2>
          
          <button
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-card border border-border hover:border-ring transition-colors"
          >
            <div className="flex items-center gap-3">
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-muted-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-muted-foreground" />
              )}
              <span className="text-sm font-medium text-foreground">Theme</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {isDarkMode ? 'Dark' : 'Light'}
            </span>
          </button>
        </section>
        
        
        
        {/* App Info */}
        <section className="px-4 py-6 border-t border-border">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">ClawBoy v1.0.0</p>
            <p className="text-xs text-muted-foreground mt-1">Built with care</p>
          </div>
        </section>
      </div>

      {/* Add/Edit Server Sheet */}
      <AddServerSheet
        isOpen={showAddProfile}
        onClose={() => {
          setShowAddProfile(false)
          setEditingProfile(null)
        }}
        onSave={handleAddProfile}
        editingProfile={editingProfile}
      />
    </div>
  )
}
