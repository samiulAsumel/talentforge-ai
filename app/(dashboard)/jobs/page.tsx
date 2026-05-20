'use client'
import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Badge } from '@/components/ui/badge'
import { ScoreRing } from '@/components/ui/score-ring'
import { Briefcase, MapPin, Clock, ExternalLink, Search, Filter, Building2, DollarSign } from 'lucide-react'

const mockJobs = [
  {
    id: '1',
    title: 'Senior DevOps Engineer',
    company: 'Saudi Aramco',
    location: 'Dhahran, Saudi Arabia',
    type: 'Full-time',
    salary: '$90K – $130K',
    posted: '2 days ago',
    matchScore: 91,
    tags: ['Kubernetes', 'AWS', 'Terraform', 'Linux', 'CI/CD'],
    remote: false,
  },
  {
    id: '2',
    title: 'Cloud Infrastructure Engineer',
    company: 'STC Solutions',
    location: 'Riyadh, Saudi Arabia',
    type: 'Full-time',
    salary: '$75K – $105K',
    posted: '3 days ago',
    matchScore: 84,
    tags: ['Azure', 'Linux', 'Ansible', 'Python'],
    remote: false,
  },
  {
    id: '3',
    title: 'Linux Systems Administrator',
    company: 'KAUST',
    location: 'Thuwal, Saudi Arabia',
    type: 'Full-time',
    salary: '$65K – $90K',
    posted: '5 days ago',
    matchScore: 78,
    tags: ['RHEL', 'Bash', 'Security', 'VMware'],
    remote: false,
  },
  {
    id: '4',
    title: 'Site Reliability Engineer',
    company: 'Careem (Uber)',
    location: 'Dubai, UAE',
    type: 'Full-time',
    salary: '$100K – $140K',
    posted: '1 week ago',
    matchScore: 72,
    tags: ['Go', 'Kubernetes', 'Prometheus', 'AWS'],
    remote: true,
  },
  {
    id: '5',
    title: 'DevOps Lead — Maritime',
    company: 'Maersk Technology',
    location: 'Copenhagen / Remote',
    type: 'Full-time',
    salary: '$110K – $150K',
    posted: '1 week ago',
    matchScore: 65,
    tags: ['Docker', 'Jenkins', 'Terraform', 'Azure'],
    remote: true,
  },
  {
    id: '6',
    title: 'Cloud Security Engineer',
    company: 'stc pay',
    location: 'Riyadh, Saudi Arabia',
    type: 'Full-time',
    salary: '$85K – $115K',
    posted: '2 weeks ago',
    matchScore: 59,
    tags: ['AWS', 'IAM', 'Security', 'Compliance', 'Python'],
    remote: false,
  },
]

export default function JobsPage() {
  const [search, setSearch] = useState('')
  const [filterRemote, setFilterRemote] = useState(false)
  const [sortBy, setSortBy] = useState<'match' | 'recent'>('match')

  const filtered = mockJobs
    .filter((j) => {
      const q = search.toLowerCase()
      return (
        (j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.some((t) => t.toLowerCase().includes(q))) &&
        (!filterRemote || j.remote)
      )
    })
    .sort((a, b) => sortBy === 'match' ? b.matchScore - a.matchScore : 0)

  return (
    <div className="flex-1">
      <DashboardHeader title="Job Board" subtitle="Curated jobs matched to your profile" />
      <div className="p-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, company, or skill…"
              className="input-field pl-9"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterRemote(!filterRemote)}
              className={`btn-ghost text-sm px-4 py-2 flex items-center gap-1.5 ${filterRemote ? 'border-cyan/50 text-cyan' : ''}`}
            >
              <Filter size={14} />
              Remote Only
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'match' | 'recent')}
              className="input-field text-sm py-2 w-auto cursor-pointer"
            >
              <option value="match">Best Match</option>
              <option value="recent">Most Recent</option>
            </select>
          </div>
        </div>

        <div className="mb-4 text-sm text-text-muted">
          {filtered.length} job{filtered.length !== 1 ? 's' : ''} found
        </div>

        <div className="space-y-3">
          {filtered.map((job) => (
            <div key={job.id} className="card-glass rounded-2xl p-5 hover:border-border-bright transition-all group">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Company avatar */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/15 to-pink/15 border border-border flex items-center justify-center text-lg font-bold text-text-primary flex-shrink-0">
                  {job.company[0]}
                </div>

                {/* Job info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start gap-2 mb-1">
                    <h3 className="font-display font-bold text-text-primary group-hover:text-white transition-colors">
                      {job.title}
                    </h3>
                    {job.remote && <Badge variant="cyan">Remote</Badge>}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary mb-3">
                    <span className="flex items-center gap-1">
                      <Building2 size={13} />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={13} />
                      {job.salary}
                    </span>
                    <span className="flex items-center gap-1 text-text-muted">
                      <Clock size={13} />
                      {job.posted}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-0.5 rounded-md bg-base-raised border border-border text-text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Match score + actions */}
                <div className="flex flex-row md:flex-col items-center gap-3 flex-shrink-0">
                  <ScoreRing score={job.matchScore} size={72} strokeWidth={6} showLabel={false} />
                  <div className="text-center">
                    <div className="text-xs text-text-muted">Match</div>
                  </div>
                  <div className="flex gap-2 md:flex-col">
                    <a
                      href="#"
                      className="btn-primary text-xs py-2 px-3 flex items-center gap-1"
                    >
                      Apply <ExternalLink size={11} />
                    </a>
                    <a
                      href="/tailor"
                      className="btn-ghost text-xs py-2 px-3"
                    >
                      Tailor
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="card-glass rounded-2xl p-12 text-center">
            <Briefcase size={40} className="mx-auto mb-3 text-text-muted" />
            <p className="text-text-secondary">No jobs match your search</p>
          </div>
        )}
      </div>
    </div>
  )
}
