'use client'

import { useState } from 'react'
import { ArrowLeft, Server, Moon, Sun, Plus, Trash2, Check, ScrollText, Settings, Bell, Shield, Wifi, ChevronRight, LogOut, User, Mail, CheckCircle } from 'lucide-react'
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
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const fullUrl = profile.port 
      ? `${profile.url}:${profile.port}`
      : profile.url

    onAddProfile({
      name: profile.name,
      url: fullUrl,
      authToken: profile.authValue,
      isActive: false,
    })
    
    return true
  }

  const statusColors = {
    connected: 'bg-green-500',
    connecting: 'bg-yellow-500 animate-pulse',
    disconnected: 'bg-red-500',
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
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={onClose}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Account Card */}
        <div className="px-4 pt-4">
          <div className="bg-primary/10 rounded-2xl p-1">
            <div className="bg-card rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">ClawBoy User</p>
                    <span className="text-sm text-muted-foreground">(@clawboy)</span>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                    user@clawboy.app
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Verified
                  </span>
                </div>
                <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                  Edit profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Active Connection Card */}
        {activeProfile && (
          <div className="px-4 pt-4">
            <div className="bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Server className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{activeProfile.name}</p>
                    <span className="text-xs text-muted-foreground">({activeProfile.url})</span>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <Wifi className="w-3.5 h-3.5" />
                    {activeProfile.url}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center gap-1.5">
                  <div className={cn("w-2 h-2 rounded-full", statusColors[connectionStatus])} />
                  <span className={cn(
                    "text-xs font-medium px-2 py-0.5 rounded-full",
                    connectionStatus === 'connected' ? "bg-green-500/10 text-green-500" :
                    connectionStatus === 'connecting' ? "bg-yellow-500/10 text-yellow-500" :
                    "bg-red-500/10 text-red-500"
                  )}>
                    {statusLabels[connectionStatus]}
                  </span>
                </div>
                <button 
                  onClick={() => {
                    setEditingProfile(activeProfile)
                    setShowAddProfile(true)
                  }}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Edit connection
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Connection Section */}
        <section className="px-4 pt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Connection</h2>
          
          <div className="bg-card rounded-xl border border-border divide-y divide-border">
            {/* Gateway Logs */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors first:rounded-t-xl last:rounded-b-xl">
              <ScrollText className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Gateway logs</p>
                <p className="text-xs text-muted-foreground">View connection history and debug info</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            
            {/* Server Settings */}
            <button 
              onClick={() => {
                if (activeProfile) {
                  setEditingProfile(activeProfile)
                  setShowAddProfile(true)
                }
              }}
              className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors first:rounded-t-xl last:rounded-b-xl"
            >
              <Settings className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Server settings</p>
                <p className="text-xs text-muted-foreground">Configure connection and authentication</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            
            {/* Notifications */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors first:rounded-t-xl last:rounded-b-xl">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Notifications</p>
                <p className="text-xs text-muted-foreground">Manage alerts and push notifications</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </section>
        
        {/* Server Profiles Section */}
        <section className="px-4 pt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Server Profiles</h2>
          
          <div className="bg-card rounded-xl border border-border divide-y divide-border">
            {serverProfiles.map((profile, index) => (
              <div 
                key={profile.id}
                className={cn(
                  "flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors cursor-pointer",
                  index === 0 && "rounded-t-xl",
                  index === serverProfiles.length - 1 && serverProfiles.length > 0 && "rounded-b-xl"
                )}
                onClick={() => onSelectProfile(profile.id)}
              >
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                  profile.isActive ? "border-primary bg-primary" : "border-muted-foreground/30"
                )}>
                  {profile.isActive && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{profile.name}</p>
                    {profile.isActive && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{profile.url}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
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
              </div>
            ))}
            
            {/* Add Profile Button */}
            <button
              onClick={() => {
                setEditingProfile(null)
                setShowAddProfile(true)
              }}
              className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors rounded-b-xl"
            >
              <Plus className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Add server profile</span>
            </button>
          </div>
        </section>
        
        {/* Appearance Section */}
        <section className="px-4 pt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Appearance</h2>
          
          <div className="bg-card rounded-xl border border-border">
            <button
              onClick={onToggleTheme}
              className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors rounded-xl"
            >
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-muted-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-muted-foreground" />
              )}
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Theme</p>
                <p className="text-xs text-muted-foreground">Switch between light and dark mode</p>
              </div>
              <span className="text-sm text-muted-foreground">
                {isDarkMode ? 'Dark' : 'Light'}
              </span>
            </button>
          </div>
        </section>
        
        {/* Security Section */}
        <section className="px-4 pt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Security</h2>
          
          <div className="bg-card rounded-xl border border-border">
            <button className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors rounded-xl">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">Privacy & Security</p>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">
                    Secure
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Manage tokens and data privacy</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </section>
        
        {/* Disconnect Button */}
        <section className="px-4 pt-6 pb-6">
          <button className="w-full flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:bg-destructive/5 hover:border-destructive/30 transition-colors">
            <LogOut className="w-5 h-5 text-destructive" />
            <span className="text-sm font-medium text-destructive">Disconnect</span>
          </button>
        </section>
        
        {/* App Info */}
        <section className="px-4 pb-8">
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
