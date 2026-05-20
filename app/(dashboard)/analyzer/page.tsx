'use client'
import { useState, useCallback } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { ScoreRing } from '@/components/ui/score-ring'
import { ProgressBar } from '@/components/ui/progress-bar'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Target, Upload, Loader2, CheckCircle2, XCircle, AlertCircle,
  ChevronDown, ChevronUp, Sparkles, Copy, Check,
} from 'lucide-react'
import type { ATSAnalysis } from '@/lib/anthropic'

export default function AnalyzerPage() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ATSAnalysis | null>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>('improvements')
  const [copied, setCopied] = useState(false)

  async function analyze() {
    if (!resumeText.trim() || !jobDescription.trim()) {
      toast.error('Please provide both your resume and the job description')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Analysis failed')
      }
      const data: ATSAnalysis = await response.json()
      setResult(data)
      toast.success('Analysis complete!')
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  async function copyReport() {
    if (!result) return
    const report = `ATS Analysis Report\n${'─'.repeat(40)}\nOverall Score: ${result.overallScore}/100\nKeywords: ${result.keywordScore}/100\nFormat: ${result.formatScore}/100\nRelevance: ${result.relevanceScore}/100\nReadability: ${result.readabilityScore}/100\n\nSummary:\n${result.summary}\n\nMissing Keywords:\n${result.missingKeywords.join(', ')}\n\nStrengths:\n${result.strengths.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nImprovements:\n${result.improvements.map((s, i) => `${i + 1}. ${s}`).join('\n')}`
    await navigator.clipboard.writeText(report)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Report copied!')
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="ATS Analyzer" subtitle="Score your resume against any job description" />

      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Resume input */}
          <div className="card-glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Upload size={16} className="text-cyan" />
              <h2 className="font-semibold text-text-primary text-sm">Your Resume</h2>
              <Badge variant="cyan" className="text-xs">Required</Badge>
            </div>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume text here...

Name, contact info, summary, experience, education, skills — paste the full text content of your resume."
              className="input-field resize-none"
              rows={14}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-text-muted">{resumeText.length} characters</span>
              {resumeText.length > 0 && (
                <button onClick={() => setResumeText('')} className="text-xs text-text-muted hover:text-text-secondary transition-colors">
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Job description input */}
          <div className="card-glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target size={16} className="text-gold" />
              <h2 className="font-semibold text-text-primary text-sm">Job Description</h2>
              <Badge variant="gold" className="text-xs">Required</Badge>
            </div>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here...

Include the role title, requirements, responsibilities, qualifications, and any keywords from the posting."
              className="input-field resize-none"
              rows={14}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-text-muted">{jobDescription.length} characters</span>
              {jobDescription.length > 0 && (
                <button onClick={() => setJobDescription('')} className="text-xs text-text-muted hover:text-text-secondary transition-colors">
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Analyze button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={analyze}
            disabled={loading}
            className="btn-primary px-10 py-4 rounded-xl text-base shadow-cyan-glow disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing with AI…
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze ATS Score
              </>
            )}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {/* Score overview */}
            <div className="card-glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-lg text-text-primary">Analysis Results</h2>
                <button onClick={copyReport} className="btn-ghost text-sm py-1.5 px-3 flex items-center gap-1.5">
                  {copied ? <Check size={14} className="text-cyan" /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Report'}
                </button>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="flex-shrink-0">
                  <ScoreRing score={result.overallScore} size={180} />
                </div>

                <div className="flex-1 w-full space-y-4">
                  <ProgressBar value={result.keywordScore} label="Keyword Match" height={8} />
                  <ProgressBar value={result.formatScore} label="Format & Structure" height={8} />
                  <ProgressBar value={result.relevanceScore} label="Content Relevance" height={8} />
                  <ProgressBar value={result.readabilityScore} label="Readability" height={8} />

                  <div className="mt-4 p-4 rounded-xl bg-base-raised border border-border">
                    <p className="text-sm text-text-secondary leading-relaxed">{result.summary}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Keywords */}
              <div className="card-glass rounded-2xl p-5">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'keywords' ? null : 'keywords')}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <h3 className="font-semibold text-text-primary flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan" />
                    Keywords Found ({result.presentKeywords.length})
                  </h3>
                  {expandedSection === 'keywords' ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {result.presentKeywords.slice(0, expandedSection === 'keywords' ? undefined : 8).map((kw) => (
                    <Badge key={kw} variant="cyan">{kw}</Badge>
                  ))}
                  {expandedSection !== 'keywords' && result.presentKeywords.length > 8 && (
                    <button onClick={() => setExpandedSection('keywords')} className="text-xs text-text-muted hover:text-text-secondary px-2">
                      +{result.presentKeywords.length - 8} more
                    </button>
                  )}
                </div>
              </div>

              <div className="card-glass rounded-2xl p-5">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'missing' ? null : 'missing')}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <h3 className="font-semibold text-text-primary flex items-center gap-2">
                    <XCircle size={16} className="text-pink" />
                    Missing Keywords ({result.missingKeywords.length})
                  </h3>
                  {expandedSection === 'missing' ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {result.missingKeywords.slice(0, expandedSection === 'missing' ? undefined : 8).map((kw) => (
                    <Badge key={kw} variant="pink">{kw}</Badge>
                  ))}
                  {expandedSection !== 'missing' && result.missingKeywords.length > 8 && (
                    <button onClick={() => setExpandedSection('missing')} className="text-xs text-text-muted hover:text-text-secondary px-2">
                      +{result.missingKeywords.length - 8} more
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass rounded-2xl p-5">
                <h3 className="font-semibold text-text-primary flex items-center gap-2 mb-3">
                  <CheckCircle2 size={16} className="text-[#00E564]" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {result.strengths.map((strength, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <span className="text-[#00E564] font-mono text-xs mt-1 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-glass rounded-2xl p-5">
                <h3 className="font-semibold text-text-primary flex items-center gap-2 mb-3">
                  <AlertCircle size={16} className="text-gold" />
                  Improvements
                </h3>
                <ul className="space-y-2">
                  {result.improvements.map((improvement, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <span className="text-gold font-mono text-xs mt-1 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            {result.overallScore < 80 && (
              <div className="flex items-center gap-4 p-4 rounded-xl border border-cyan/20 bg-cyan/5">
                <Sparkles size={20} className="text-cyan flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text-primary">Your score could be higher.</p>
                  <p className="text-xs text-text-secondary">Use the Resume Tailor to let AI automatically fix these issues and integrate the missing keywords.</p>
                </div>
                <a href="/tailor" className="btn-primary text-sm py-2 px-4 flex-shrink-0">
                  Tailor Resume →
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
