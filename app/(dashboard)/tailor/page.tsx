'use client'
import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { ScoreRing } from '@/components/ui/score-ring'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Wand2, Loader2, Copy, Check, Download, Sparkles, Plus } from 'lucide-react'
import type { TailoredResume } from '@/lib/anthropic'

export default function TailorPage() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TailoredResume | null>(null)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<'original' | 'tailored'>('tailored')

  async function tailor() {
    if (!resumeText.trim() || !jobDescription.trim()) {
      toast.error('Please provide both your resume and a job description')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const response = await fetch('/api/tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Tailoring failed')
      }
      const data: TailoredResume = await response.json()
      setResult(data)
      toast.success('Resume tailored!')
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Tailoring failed')
    } finally {
      setLoading(false)
    }
  }

  async function copyTailored() {
    if (!result) return
    await navigator.clipboard.writeText(result.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Tailored resume copied!')
  }

  function downloadTailored() {
    if (!result) return
    const blob = new Blob([result.content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tailored-resume.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="Resume Tailor" subtitle="AI rewrites your resume to match any job description" />

      <div className="p-6">
        {!result ? (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="card-glass rounded-2xl p-5">
                <h2 className="font-semibold text-text-primary text-sm mb-3 flex items-center gap-2">
                  <Wand2 size={16} className="text-gold" />
                  Your Resume
                </h2>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your current resume text…"
                  className="input-field resize-none"
                  rows={16}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-glass rounded-2xl p-5">
                <h2 className="font-semibold text-text-primary text-sm mb-3 flex items-center gap-2">
                  <Sparkles size={16} className="text-cyan" />
                  Target Job Description
                </h2>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description you're targeting…"
                  className="input-field resize-none"
                  rows={16}
                />
              </div>

              <div className="card-glass rounded-2xl p-4 border-cyan/15">
                <h3 className="text-xs font-semibold text-text-secondary mb-3">What AI will do:</h3>
                <ul className="space-y-2">
                  {[
                    'Integrate missing keywords naturally',
                    'Reorder bullet points by relevance',
                    'Match the job\'s language and seniority level',
                    'Quantify achievements where possible',
                    'Prioritize most relevant experience sections',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-text-secondary">
                      <Plus size={12} className="text-cyan flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-2 flex justify-center">
              <button
                onClick={tailor}
                disabled={loading}
                className="btn-primary px-12 py-4 rounded-xl text-base shadow-cyan-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    AI Tailoring Your Resume…
                  </>
                ) : (
                  <>
                    <Wand2 size={18} />
                    Tailor My Resume
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Result header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-glass rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <ScoreRing score={result.scoreEstimate} size={80} strokeWidth={6} />
                <div>
                  <h2 className="font-display font-bold text-text-primary">Resume Tailored!</h2>
                  <p className="text-sm text-text-secondary">Estimated ATS score with this tailored version</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {result.addedKeywords.slice(0, 5).map((kw) => (
                      <Badge key={kw} variant="cyan">{kw}</Badge>
                    ))}
                    {result.addedKeywords.length > 5 && (
                      <Badge variant="default">+{result.addedKeywords.length - 5} more</Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={copyTailored} className="btn-ghost text-sm py-2 px-3 flex items-center gap-1.5">
                  {copied ? <Check size={14} className="text-cyan" /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button onClick={downloadTailored} className="btn-primary text-sm py-2 px-3 flex items-center gap-1.5">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </div>

            {/* Changes made */}
            {result.changes.length > 0 && (
              <div className="card-glass rounded-2xl p-5">
                <h3 className="font-semibold text-text-primary mb-3">Changes Made ({result.changes.length})</h3>
                <ul className="space-y-2">
                  {result.changes.map((change, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <span className="text-cyan font-mono text-xs mt-0.5 flex-shrink-0">✓</span>
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Content tabs */}
            <div className="card-glass rounded-2xl overflow-hidden">
              <div className="flex border-b border-border">
                {(['tailored', 'original'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab ? 'tab-active bg-base-raised' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tab === 'tailored' ? 'Tailored Resume' : 'Original Resume'}
                  </button>
                ))}
              </div>
              <div className="p-5">
                <pre className="whitespace-pre-wrap font-mono text-sm text-text-secondary leading-relaxed max-h-[600px] overflow-y-auto">
                  {activeTab === 'tailored' ? result.content : resumeText}
                </pre>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={() => setResult(null)} className="btn-ghost px-6 py-2.5 rounded-xl text-sm">
                Tailor Another Job
              </button>
              <a href="/analyzer" className="btn-primary px-6 py-2.5 rounded-xl text-sm">
                Check New ATS Score →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
