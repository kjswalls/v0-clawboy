'use client'

import { useState, useEffect } from 'react'
import { Loader2, Server, Wifi, Key, Lock, Zap, ChevronRight, AlertCircle, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EditingProfile {
  id: string
  name: string
  url: string
  authToken?: string
}

interface AddServerSheetProps {
  isOpen: boolean
  onClose: () => void
  onSave: (profile: {
    name: string
    url: string
    port: string
    authType: 'token' | 'password'
    authValue: string
  }) => Promise<boolean>
  editingProfile?: EditingProfile | null
}

export function AddServerSheet({ isOpen, onClose, onSave, editingProfile }: AddServerSheetProps) {
  // Parse URL and port from editingProfile if present
  const parseUrlAndPort = (fullUrl: string) => {
    const match = fullUrl.match(/^(.+):(\d+)$/)
    if (match) {
      return { url: match[1], port: match[2] }
    }
    return { url: fullUrl, port: '18789' }
  }

  const initialValues = editingProfile 
    ? parseUrlAndPort(editingProfile.url)
    : { url: '', port: '18789' }

  const [name, setName] = useState(editingProfile?.name || '')
  const [address, setAddress] = useState(initialValues.url)
  const [port, setPort] = useState(initialValues.port)
  const [authType, setAuthType] = useState<'token' | 'password'>('token')
  const [authValue, setAuthValue] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ name?: boolean; address?: boolean }>({})

  // Reset form when editingProfile changes
  useEffect(() => {
    if (editingProfile) {
      const parsed = parseUrlAndPort(editingProfile.url)
      setName(editingProfile.name)
      setAddress(parsed.url)
      setPort(parsed.port)
      setAuthValue(editingProfile.authToken || '')
    } else {
      setName('')
      setAddress('')
      setPort('18789')
      setAuthValue('')
    }
    setError(null)
    setFieldErrors({})
  }, [editingProfile])

  // Detect Tailscale/tailnet URLs
  const isTailnetUrl = address.includes('.ts.net') || address.includes('tailscale') || address.endsWith('.tail')

  const handleClear = () => {
    setName('')
    setAddress('')
    setPort('18789')
    setAuthType('token')
    setAuthValue('')
    setError(null)
    setFieldErrors({})
  }

  const handleCancel = () => {
    handleClear()
    onClose()
  }

  const handleSave = async () => {
    const errors: { name?: boolean; address?: boolean } = {}
    if (!name.trim()) errors.name = true
    if (!address.trim()) errors.address = true
    
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setError('Please fill in the required fields highlighted above')
      return
    }
    
    setFieldErrors({})

    setIsConnecting(true)
    setError(null)

    try {
      const success = await onSave({
        name: name.trim(),
        url: address.trim(),
        port: port.trim() || '18789',
        authType,
        authValue: authValue.trim(),
      })

      if (success) {
        handleClear()
        onClose()
      } else {
        setError('Failed to connect to server. Please check your settings and try again.')
      }
    } catch (err) {
      setError('Connection failed. Please verify the server address and credentials.')
    } finally {
      setIsConnecting(false)
    }
  }

  const isValid = name.trim() && address.trim()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={handleCancel}
      />
      
      {/* Sheet */}
      <div className="relative mt-auto h-full bg-background flex flex-col animate-in slide-in-from-bottom duration-300">
        {/* Decorative top gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        {/* Header with visual flair */}
        <div className="relative px-6 pt-8 pb-6">
          {/* Background glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
          
          <div className="relative flex items-start justify-between">
            <div className="flex items-start gap-4">
              {/* Animated icon container */}
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
                  <Server className="w-7 h-7 text-primary" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-2.5 h-2.5 text-primary" />
                </div>
              </div>
              
              <div className="pt-1">
                <h2 className="text-xl font-semibold text-foreground">
                  {editingProfile ? editingProfile.name : 'New Connection'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {editingProfile ? editingProfile.url : 'Configure your server details below'}
                </p>
              </div>
            </div>
            
            <button
              onClick={handleCancel}
              className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground rounded-full border border-border hover:border-foreground/20 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
          {/* Connection Details Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Connection Details</span>
            </div>
            
            <div className="bg-card rounded-2xl border border-border p-4 space-y-4">
              {/* Server Name */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className={cn("text-sm font-medium", fieldErrors.name ? "text-destructive" : "text-foreground")}>Server Name</label>
                  <span className={cn("text-xs", fieldErrors.name ? "text-destructive" : "text-muted-foreground")}>Required</span>
                </div>
                <p className="text-xs text-muted-foreground">A friendly name to identify this connection</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (fieldErrors.name) setFieldErrors(prev => ({ ...prev, name: false }))
                  }}
                  placeholder="e.g. Home Server, Cloud GPU, Lab Machine"
                  className={cn(
                    "w-full bg-secondary/50 border rounded-xl px-4 py-3 text-sm outline-none focus:bg-secondary transition-all placeholder:text-muted-foreground/50",
                    fieldErrors.name 
                      ? "border-destructive focus:border-destructive" 
                      : "border-border focus:border-primary/50"
                  )}
                />
              </div>

              {/* Server Address */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className={cn("text-sm font-medium", fieldErrors.address ? "text-destructive" : "text-foreground")}>Server Address</label>
                  <span className={cn("text-xs", fieldErrors.address ? "text-destructive" : "text-muted-foreground")}>Required</span>
                </div>
                <p className="text-xs text-muted-foreground">IP address or domain name of your server</p>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value)
                    if (fieldErrors.address) setFieldErrors(prev => ({ ...prev, address: false }))
                  }}
                  placeholder="192.168.1.100 or api.myserver.com"
                  className={cn(
                    "w-full bg-secondary/50 border rounded-xl px-4 py-3 text-sm outline-none focus:bg-secondary transition-all placeholder:text-muted-foreground/50 font-mono",
                    fieldErrors.address 
                      ? "border-destructive focus:border-destructive" 
                      : "border-border focus:border-primary/50"
                  )}
                />
              </div>

              {/* Tailscale Warning */}
              {isTailnetUrl && (
                <div className="flex items-start gap-3 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3 animate-in slide-in-from-top-2 duration-200">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                    <Wifi className="w-4 h-4 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-amber-500">Tailnet URL Detected</p>
                    <p className="text-xs text-amber-500/80 mt-1">
                      Make sure the Tailscale app is running and you&apos;re logged in on this device to connect to your tailnet.
                    </p>
                  </div>
                </div>
              )}

              {/* Port */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Port</label>
                  <span className="text-xs text-muted-foreground">Default: 18789</span>
                </div>
                <input
                  type="text"
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  placeholder="18789"
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 focus:bg-secondary transition-all placeholder:text-muted-foreground/50 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Authentication Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Authentication</span>
            </div>
            
            <div className="bg-card rounded-2xl border border-border p-4 space-y-4">
              {/* Auth Type Toggle */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setAuthType('token')}
                    className={cn(
                      "relative flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all",
                      authType === 'token'
                        ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_rgba(167,139,250,0.15)]"
                        : "bg-secondary/50 border-border hover:border-foreground/20"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                      authType === 'token' ? "bg-primary/20" : "bg-muted"
                    )}>
                      <Key className={cn("w-4 h-4", authType === 'token' ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <div className="text-left">
                      <div className={cn("text-sm font-medium", authType === 'token' ? "text-foreground" : "text-muted-foreground")}>
                        Auth Token
                      </div>
                      <div className="text-xs text-muted-foreground">Secure key</div>
                    </div>
                    {authType === 'token' && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
                    )}
                  </button>
                  
                  <button
                    onClick={() => setAuthType('password')}
                    className={cn(
                      "relative flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all",
                      authType === 'password'
                        ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_rgba(167,139,250,0.15)]"
                        : "bg-secondary/50 border-border hover:border-foreground/20"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                      authType === 'password' ? "bg-primary/20" : "bg-muted"
                    )}>
                      <Lock className={cn("w-4 h-4", authType === 'password' ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <div className="text-left">
                      <div className={cn("text-sm font-medium", authType === 'password' ? "text-foreground" : "text-muted-foreground")}>
                        Password
                      </div>
                      <div className="text-xs text-muted-foreground">User credentials</div>
                    </div>
                    {authType === 'password' && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
                    )}
                  </button>
                </div>
              </div>

              {/* Auth Value */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {authType === 'token' ? 'Auth Token' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={authValue}
                    onChange={(e) => setAuthValue(e.target.value)}
                    placeholder={authType === 'token' ? 'sk-xxxx-xxxx-xxxx' : 'Enter your password'}
                    className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 focus:bg-secondary transition-all placeholder:text-muted-foreground/50 font-mono"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {authType === 'token' 
                    ? 'Your API token will be stored securely on this device'
                    : 'Your password will be encrypted and stored locally'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-3 bg-destructive/10 border border-destructive/20 rounded-2xl px-4 py-4 animate-in slide-in-from-top-2 duration-200">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-destructive">Connection Failed</p>
                <p className="text-xs text-destructive/80 mt-1">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-border bg-card/50 backdrop-blur-sm px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleClear}
              className="px-4 py-2.5 text-sm font-medium rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              Clear Form
            </button>
            
            <div className="flex-1" />
            
            <button
              onClick={handleSave}
              disabled={isConnecting}
              className={cn(
                "relative px-6 py-2.5 text-sm font-medium rounded-xl transition-all flex items-center gap-2 overflow-hidden",
                Object.keys(fieldErrors).length > 0
                  ? "bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/20"
                  : isValid && !isConnecting
                    ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                    : "bg-muted text-muted-foreground"
              )}
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Testing Connection...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>{editingProfile ? 'Save Changes' : 'Connect Server'}</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          
          {/* Connection hint */}
          <p className="text-xs text-muted-foreground text-center mt-3">
            We&apos;ll test the connection before saving your profile
          </p>
        </div>
      </div>
    </div>
  )
}
