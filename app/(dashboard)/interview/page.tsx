'use client'
import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { TrendingUp, Loader2, ChevronRight, Brain, Heart, Lightbulb } from 'lucide-react'

interface Questions {
  technical: string[]
  behavioral: string[]
  situational: string[]
}

const categoryConfig = {
  technical: { label: 'Technical', icon: Brain, color: '#00E5D5', badge: 'cyan' as const },
  behavioral: { label: 'Behavioral', icon: Heart, color: '#FF2D78', badge: 'pink' as const },
  situational: { label: 'Situational', icon: Lightbulb, color: '#F5A623', badge: 'gold' as const },
}

export default function InterviewPage() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [questions, setQuestions] = useState<Questions | null>(null)
  const [activeCategory, setActiveCategory] = useState<keyof Questions>('technical')
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

  async function generate() {
    if (!jobDescription.trim()) {
      toast.error('Job description is required')
      return
    }
    setLoading(true)
    setQuestions(null)
    try {
      const response = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
      })
      if (!response.ok) throw new Error('Generation failed')
      const data: Questions = await response.json()
      setQuestions(data)
      toast.success('Interview questions ready!')
    } catch {
      toast.error('Generation failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="Interview Prep" subtitle="AI generates questions tailored to your role and resume" />
      <div className="p-6">
        {!questions ? (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="card-glass rounded-2xl p-5">
                <h2 className="font-semibold text-text-primary text-sm mb-3">Job Description <span className="text-pink ml-1">*</span></h2>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description (required)…"
                  className="input-field resize-none"
                  rows={10}
                />
              </div>
              <div className="card-glass rounded-2xl p-5">
                <h2 className="font-semibold text-text-primary text-sm mb-3">Your Resume <span className="text-text-muted ml-1">(optional — improves personalization)</span></h2>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume for more personalized questions…"
                  className="input-field resize-none"
                  rows={8}
                />
              </div>
              <button
                onClick={generate}
                disabled={loading}
                className="btn-primary w-full py-3.5 rounded-xl disabled:opacity-50"
              >
                {loading ? <><Loader2 size={18} className="animate-spin" /> Generating Questions…</> : <><TrendingUp size={18} /> Generate Interview Questions</>}
              </button>
            </div>

            <div className="card-glass rounded-2xl p-5">
              <h2 className="font-semibold text-text-primary mb-4">What to expect</h2>
              {Object.entries(categoryConfig).map(([key, cfg]) => {
                const Icon = cfg.icon
                return (
                  <div key={key} className="flex items-start gap-3 mb-5 last:mb-0">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${cfg.color}12`, border: `1px solid ${cfg.color}25` }}>
                      <Icon size={18} style={{ color: cfg.color }} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-text-primary">{cfg.label} Questions</div>
                      <div className="text-xs text-text-muted mt-0.5">
                        {key === 'technical' && 'Role-specific technical knowledge, tools, frameworks relevant to the job'}
                        {key === 'behavioral' && 'Past experiences, teamwork, conflict resolution — STAR format questions'}
                        {key === 'situational' && 'Hypothetical scenarios to assess your decision-making approach'}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Category tabs */}
            <div className="card-glass rounded-2xl overflow-hidden">
              <div className="flex border-b border-border">
                {(Object.entries(categoryConfig) as [keyof Questions, typeof categoryConfig[keyof typeof categoryConfig]][]).map(([key, cfg]) => {
                  const Icon = cfg.icon
                  return (
                    <button
                      key={key}
                      onClick={() => { setActiveCategory(key); setExpandedIdx(null) }}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all ${
                        activeCategory === key
                          ? 'bg-base-raised border-b-2'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                      style={activeCategory === key ? { borderBottomColor: cfg.color, color: cfg.color } : {}}
                    >
                      <Icon size={15} />
                      {cfg.label}
                      <Badge variant={cfg.badge} className="text-xs">{questions[key].length}</Badge>
                    </button>
                  )
                })}
              </div>

              <div className="p-4 space-y-2">
                {questions[activeCategory].map((question, i) => (
                  <div key={i} className="rounded-xl border border-border hover:border-border-bright transition-all overflow-hidden">
                    <button
                      onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                      className="w-full flex items-start gap-3 p-4 text-left"
                    >
                      <span
                        className="font-mono text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ color: categoryConfig[activeCategory].color }}
                      >
                        Q{String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-sm text-text-primary">{question}</span>
                      <ChevronRight
                        size={14}
                        className={`flex-shrink-0 mt-0.5 text-text-muted transition-transform ${expandedIdx === i ? 'rotate-90' : ''}`}
                      />
                    </button>
                    {expandedIdx === i && (
                      <div className="px-4 pb-4 ml-7">
                        <div className="p-3 rounded-lg bg-base-raised border border-border">
                          <p className="text-xs text-text-muted font-semibold mb-1">PREPARATION TIP</p>
                          <p className="text-xs text-text-secondary">
                            {activeCategory === 'technical' && 'Prepare a concise, accurate answer. Use specific technologies and examples from your experience. Show depth of understanding.'}
                            {activeCategory === 'behavioral' && 'Use the STAR method: Situation → Task → Action → Result. Quantify outcomes wherever possible.'}
                            {activeCategory === 'situational' && 'Show your thought process clearly. Identify the problem, evaluate options, explain your reasoning, and describe the expected outcome.'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={() => setQuestions(null)} className="btn-ghost px-6 py-2.5 text-sm rounded-xl">
                Generate New Set
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
