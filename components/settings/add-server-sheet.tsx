'use client'

import { useState } from 'react'
import { Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet'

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
}

export function AddServerSheet({ isOpen, onClose, onSave }: AddServerSheetProps) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [port, setPort] = useState('8080')
  const [authType, setAuthType] = useState<'token' | 'password'>('token')
  const [authValue, setAuthValue] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleClear = () => {
    setName('')
    setAddress('')
    setPort('8080')
    setAuthType('token')
    setAuthValue('')
    setError(null)
  }

  const handleCancel = () => {
    handleClear()
    onClose()
  }

  const handleSave = async () => {
    if (!name.trim() || !address.trim()) {
      setError('Server name and address are required')
      return
    }

    setIsConnecting(true)
    setError(null)

    try {
      const success = await onSave({
        name: name.trim(),
        url: address.trim(),
        port: port.trim() || '8080',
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

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && handleCancel()}>
      <SheetContent 
        side="bottom" 
        className="h-[85vh] rounded-t-2xl px-0 pb-0 flex flex-col"
      >
        {/* Custom close button - hide the default one */}
        <style jsx global>{`
          [data-slot="sheet-content"] > button[data-slot="sheet-close"] {
            display: none;
          }
        `}</style>
        
        <SheetHeader className="px-4 pb-2">
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="text-lg">Add Server Profile</SheetTitle>
              <SheetDescription>
                Configure a new server connection
              </SheetDescription>
            </div>
            <button
              onClick={handleCancel}
              className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Server Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Server Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Home Server"
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-foreground/30 transition-colors placeholder:text-muted-foreground"
            />
          </div>

          {/* Server Address */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Server Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="192.168.1.100 or server.example.com"
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-foreground/30 transition-colors placeholder:text-muted-foreground"
            />
          </div>

          {/* Port */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Port
            </label>
            <input
              type="text"
              value={port}
              onChange={(e) => setPort(e.target.value)}
              placeholder="8080"
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-foreground/30 transition-colors placeholder:text-muted-foreground"
            />
          </div>

          {/* Authentication Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Authentication
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setAuthType('token')}
                className={cn(
                  "flex-1 px-4 py-3 text-sm font-medium rounded-xl border transition-colors",
                  authType === 'token'
                    ? "bg-primary/10 border-primary/30 text-foreground"
                    : "bg-secondary border-border text-muted-foreground hover:text-foreground"
                )}
              >
                Token
              </button>
              <button
                onClick={() => setAuthType('password')}
                className={cn(
                  "flex-1 px-4 py-3 text-sm font-medium rounded-xl border transition-colors",
                  authType === 'password'
                    ? "bg-primary/10 border-primary/30 text-foreground"
                    : "bg-secondary border-border text-muted-foreground hover:text-foreground"
                )}
              >
                Password
              </button>
            </div>
          </div>

          {/* Auth Value */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {authType === 'token' ? 'API Token' : 'Password'}
            </label>
            <input
              type="password"
              value={authValue}
              onChange={(e) => setAuthValue(e.target.value)}
              placeholder={authType === 'token' ? 'Enter your API token' : 'Enter your password'}
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-foreground/30 transition-colors placeholder:text-muted-foreground"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-xl px-4 py-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </div>

        <SheetFooter className="border-t border-border px-4 py-4 gap-2 flex-row">
          <button
            onClick={handleClear}
            className="px-4 py-2.5 text-sm font-medium rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Clear
          </button>
          <div className="flex-1" />
          <button
            onClick={handleCancel}
            className="px-4 py-2.5 text-sm font-medium rounded-xl border border-border hover:bg-secondary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!isValid || isConnecting}
            className={cn(
              "px-6 py-2.5 text-sm font-medium rounded-xl transition-colors flex items-center gap-2",
              isValid && !isConnecting
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground"
            )}
          >
            {isConnecting && <Loader2 className="w-4 h-4 animate-spin" />}
            {isConnecting ? 'Connecting...' : 'Save'}
          </button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
