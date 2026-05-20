'use client'
import { Bell, Search } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle?: string
}

export function DashboardHeader({ title, subtitle }: HeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-base-surface/50 flex items-center justify-between px-6 sticky top-0 z-10 backdrop-blur-sm">
      <div>
        <h1 className="font-display font-bold text-lg text-text-primary">{title}</h1>
        {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            placeholder="Search…"
            className="input-field pl-9 pr-4 py-1.5 text-sm w-48 h-8"
          />
        </div>

        <button className="relative w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-bright transition-all">
          <Bell size={15} />
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-pink" />
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan/40 to-pink/40 border border-border flex items-center justify-center text-xs font-bold text-text-primary">
          U
        </div>
      </div>
    </header>
  )
}
