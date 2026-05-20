'use client'
import Link from 'next/link'
import { DashboardHeader } from '@/components/dashboard/header'
import { ScoreRing } from '@/components/ui/score-ring'
import { ProgressBar } from '@/components/ui/progress-bar'
import { Badge } from '@/components/ui/badge'
import {
  FileText, Target, Wand2, MessageSquare, TrendingUp,
  ArrowUpRight, Clock, Briefcase, CheckCircle2, AlertCircle,
} from 'lucide-react'

const quickActions = [
  { icon: Target, label: 'Analyze ATS Score', desc: 'Check against a job', href: '/analyzer', color: '#00E5D5' },
  { icon: Wand2, label: 'Tailor Resume', desc: 'AI customization', href: '/tailor', color: '#F5A623' },
  { icon: MessageSquare, label: 'Cover Letter', desc: 'Generate in 30s', href: '/cover-letter', color: '#FF2D78' },
  { icon: TrendingUp, label: 'Interview Prep', desc: 'Custom questions', href: '/interview', color: '#00B8FF' },
]

const recentApplications = [
  { company: 'Aramco', role: 'DevOps Engineer', status: 'interview', score: 91, date: 'Today' },
  { company: 'STC', role: 'Cloud Architect', status: 'applied', score: 78, date: '2 days ago' },
  { company: 'KAUST', role: 'Systems Admin', status: 'screening', score: 85, date: '3 days ago' },
  { company: 'Maersk', role: 'Linux Engineer', status: 'saved', score: 64, date: '5 days ago' },
]

const statusConfig: Record<string, { label: string; variant: 'cyan' | 'gold' | 'success' | 'pink' | 'default' }> = {
  interview: { label: 'Interview', variant: 'cyan' },
  applied: { label: 'Applied', variant: 'default' },
  screening: { label: 'Screening', variant: 'gold' },
  saved: { label: 'Saved', variant: 'default' },
  offer: { label: 'Offer!', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'pink' },
}

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <DashboardHeader title="Dashboard" subtitle="Welcome back — here's your hiring snapshot" />

      <div className="p-6 space-y-6">
        {/* Top stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Avg ATS Score', value: '78', unit: '/100', icon: Target, color: '#00E5D5', change: '+12' },
            { label: 'Applications', value: '24', unit: 'total', icon: Briefcase, color: '#F5A623', change: '+3' },
            { label: 'Interviews', value: '4', unit: 'scheduled', icon: CheckCircle2, color: '#00E564', change: '+1' },
            { label: 'Resumes', value: '3', unit: 'saved', icon: FileText, color: '#FF2D78', change: null },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card-glass rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
                  >
                    <Icon size={16} style={{ color: stat.color }} />
                  </div>
                  {stat.change && (
                    <span className="text-xs font-medium text-[#00E564]">{stat.change} this week</span>
                  )}
                </div>
                <div className="font-display font-bold text-2xl text-text-primary">
                  {stat.value}<span className="text-sm text-text-muted ml-1">{stat.unit}</span>
                </div>
                <div className="text-xs text-text-secondary mt-0.5">{stat.label}</div>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick actions */}
          <div className="lg:col-span-2 card-glass rounded-2xl p-5">
            <h2 className="font-display font-semibold text-text-primary mb-4">Quick Actions</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-border-bright transition-all group bg-base-raised hover:bg-base-card"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                      style={{ background: `${action.color}12`, border: `1px solid ${action.color}25` }}
                    >
                      <Icon size={18} style={{ color: action.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-text-primary group-hover:text-white transition-colors">
                        {action.label}
                      </div>
                      <div className="text-xs text-text-muted">{action.desc}</div>
                    </div>
                    <ArrowUpRight size={14} className="text-text-muted group-hover:text-text-secondary flex-shrink-0" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Score overview */}
          <div className="card-glass rounded-2xl p-5 flex flex-col items-center">
            <h2 className="font-display font-semibold text-text-primary mb-4 self-start">Latest ATS Score</h2>
            <ScoreRing score={91} size={160} />
            <div className="w-full mt-5 space-y-3">
              <ProgressBar value={94} label="Keywords" />
              <ProgressBar value={88} label="Format" />
              <ProgressBar value={85} label="Relevance" />
            </div>
            <Link href="/analyzer" className="btn-ghost w-full text-sm mt-4 justify-center py-2 rounded-xl">
              Run New Analysis
            </Link>
          </div>
        </div>

        {/* Recent applications */}
        <div className="card-glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-text-primary">Recent Applications</h2>
            <Link href="/jobs" className="text-xs text-cyan hover:text-cyan-dim flex items-center gap-1 transition-colors">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="space-y-2">
            {recentApplications.map((app) => {
              const status = statusConfig[app.status]
              return (
                <div
                  key={`${app.company}-${app.role}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-base-raised transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan/20 to-pink/20 border border-border flex items-center justify-center text-sm font-bold text-text-primary flex-shrink-0">
                    {app.company[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-text-primary truncate">{app.role}</div>
                    <div className="text-xs text-text-muted">{app.company}</div>
                  </div>
                  <Badge variant={status.variant}>{status.label}</Badge>
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-mono font-semibold" style={{ color: app.score >= 80 ? '#00E5D5' : app.score >= 60 ? '#F5A623' : '#FF2D78' }}>
                      {app.score}
                    </div>
                    <div className="text-xs text-text-muted flex items-center gap-1 justify-end">
                      <Clock size={10} />{app.date}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tips */}
        <div className="flex items-start gap-3 p-4 rounded-xl border border-gold/20 bg-gold/5">
          <AlertCircle size={18} className="text-gold flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-gold mb-0.5">Pro Tip</p>
            <p className="text-xs text-text-secondary">
              Upload your resume and a specific job description to the ATS Analyzer to see exactly which keywords you&apos;re missing. Users who tailor resumes see 3× higher callback rates.
            </p>
          </div>
          <Link href="/analyzer" className="flex-shrink-0 text-xs text-gold hover:text-gold/80 transition-colors font-medium">
            Try it →
          </Link>
        </div>
      </div>
    </div>
  )
}
