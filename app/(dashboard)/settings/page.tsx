'use client'
import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Settings, User, Bell, Shield, CreditCard, Save } from 'lucide-react'

export default function SettingsPage() {
  const [fullName, setFullName] = useState('Samiul Ahmed')
  const [email, setEmail] = useState('samiul@example.com')
  const [jobTitle, setJobTitle] = useState('DevOps Engineer')
  const [location, setLocation] = useState('Saudi Arabia')
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [jobAlerts, setJobAlerts] = useState(true)

  function save() {
    toast.success('Settings saved!')
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="Settings" subtitle="Manage your account and preferences" />
      <div className="p-6 max-w-2xl">
        {/* Profile */}
        <div className="card-glass rounded-2xl p-6 mb-5">
          <h2 className="font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
            <User size={18} className="text-cyan" />
            Profile
          </h2>
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Full Name</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="input-field" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Job Title</label>
                <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} className="input-field" />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card-glass rounded-2xl p-6 mb-5">
          <h2 className="font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Bell size={18} className="text-gold" />
            Notifications
          </h2>
          <div className="space-y-4">
            {[
              { label: 'Email Notifications', desc: 'Analysis results, tips, and updates', value: emailNotifs, set: setEmailNotifs },
              { label: 'Job Alerts', desc: 'New jobs matching your profile', value: jobAlerts, set: setJobAlerts },
            ].map(({ label, desc, value, set }) => (
              <div key={label} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-text-primary">{label}</div>
                  <div className="text-xs text-text-muted">{desc}</div>
                </div>
                <button
                  onClick={() => set(!value)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-cyan' : 'bg-border-bright'}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Plan */}
        <div className="card-glass rounded-2xl p-6 mb-5">
          <h2 className="font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
            <CreditCard size={18} className="text-pink" />
            Subscription
          </h2>
          <div className="flex items-center justify-between p-4 rounded-xl bg-base-raised border border-border">
            <div>
              <div className="font-semibold text-text-primary flex items-center gap-2">
                Free Plan
                <Badge variant="default">Current</Badge>
              </div>
              <div className="text-xs text-text-muted mt-0.5">3 analyses/month · 1 resume · Basic features</div>
            </div>
            <a href="/pricing" className="btn-primary text-sm py-2 px-4">
              Upgrade to Pro
            </a>
          </div>
        </div>

        <button onClick={save} className="btn-primary px-6 py-2.5 rounded-xl flex items-center gap-2">
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  )
}
