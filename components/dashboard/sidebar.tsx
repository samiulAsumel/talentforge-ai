'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Zap, LayoutDashboard, FileText, Target, Wand2, Briefcase,
  MessageSquare, TrendingUp, Settings, LogOut, ChevronRight,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/resumes', icon: FileText, label: 'My Resumes' },
  { href: '/analyzer', icon: Target, label: 'ATS Analyzer' },
  { href: '/tailor', icon: Wand2, label: 'Resume Tailor' },
  { href: '/jobs', icon: Briefcase, label: 'Job Board' },
  { href: '/cover-letter', icon: MessageSquare, label: 'Cover Letter' },
  { href: '/interview', icon: TrendingUp, label: 'Interview Prep' },
]

const bottomItems = [
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  function handleSignOut() {
    router.push('/')
  }

  return (
    <aside className="w-60 flex-shrink-0 h-screen sticky top-0 flex flex-col bg-base-surface border-r border-border">
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-[#00B8FF] flex items-center justify-center shadow-cyan-glow group-hover:scale-105 transition-transform">
            <Zap size={15} className="text-base" />
          </div>
          <span className="font-display font-bold text-base">
            TalentForge<span className="gradient-text-cyan"> AI</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        <div className="text-xs font-semibold text-text-muted uppercase tracking-widest px-2 py-2 mt-1 mb-1">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href} className={`sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={17} />
              <span>{item.label}</span>
              {isActive && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </Link>
          )
        })}

        <div className="text-xs font-semibold text-text-muted uppercase tracking-widest px-2 py-2 mt-4 mb-1">
          Account
        </div>
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href} className={`sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-border">
        {/* Plan badge */}
        <div className="flex items-center gap-2 px-2 py-2 mb-2 rounded-lg bg-cyan/8 border border-cyan/15">
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="text-xs font-medium text-cyan">Free Plan</span>
          <Link href="/pricing" className="ml-auto text-xs text-cyan/70 hover:text-cyan transition-colors">
            Upgrade →
          </Link>
        </div>

        <button
          onClick={handleSignOut}
          className="sidebar-link w-full hover:text-pink hover:bg-pink/5 hover:border-pink/15"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
