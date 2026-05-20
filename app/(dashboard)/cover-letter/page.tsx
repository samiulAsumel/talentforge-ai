'use client'
import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { toast } from 'sonner'
import { MessageSquare, Loader2, Copy, Check, Download, Sparkles } from 'lucide-react'

export default function CoverLetterPage() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  async function generate() {
    if (!resumeText.trim() || !jobDescription.trim()) {
      toast.error('Please provide your resume and job description')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const response = await fetch('/api/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription, companyName }),
      })
      if (!response.ok) throw new Error('Generation failed')
      const data = await response.json()
      setResult(data.content)
      toast.success('Cover letter generated!')
    } catch {
      toast.error('Generation failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    if (!result) return
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Copied to clipboard!')
  }

  function download() {
    if (!result) return
    const blob = new Blob([result], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cover-letter-${companyName || 'company'}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="Cover Letter Generator" subtitle="AI writes personalized cover letters in seconds" />
      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="card-glass rounded-2xl p-5">
              <h2 className="font-semibold text-text-primary text-sm mb-3 flex items-center gap-2">
                <MessageSquare size={16} className="text-pink" />
                Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Company Name</label>
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Aramco, Google, Maersk"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Your Resume</label>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text…"
                    className="input-field resize-none"
                    rows={8}
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Job Description</label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the job description…"
                    className="input-field resize-none"
                    rows={8}
                  />
                </div>
              </div>
            </div>
            <button
              onClick={generate}
              disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <><Loader2 size={18} className="animate-spin" /> Generating…</> : <><Sparkles size={18} /> Generate Cover Letter</>}
            </button>
          </div>

          <div className="card-glass rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-text-primary text-sm flex items-center gap-2">
                <Sparkles size={16} className="text-cyan" />
                Generated Cover Letter
              </h2>
              {result && (
                <div className="flex gap-2">
                  <button onClick={handleCopy} className="btn-ghost text-xs py-1.5 px-2.5 flex items-center gap-1">
                    {copied ? <Check size={12} className="text-cyan" /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button onClick={download} className="btn-ghost text-xs py-1.5 px-2.5 flex items-center gap-1">
                    <Download size={12} /> Download
                  </button>
                </div>
              )}
            </div>

            {result ? (
              <div className="flex-1 overflow-y-auto">
                <div className="p-4 rounded-xl bg-base-raised border border-border">
                  <pre className="whitespace-pre-wrap font-body text-sm text-text-secondary leading-relaxed">
                    {result}
                  </pre>
                </div>
                <p className="text-xs text-text-muted mt-3 text-center">
                  {result.split(' ').length} words · Personalized for {companyName || 'the role'}
                </p>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center rounded-xl border-2 border-dashed border-border">
                <div className="text-center">
                  <MessageSquare size={32} className="mx-auto mb-2 text-text-muted" />
                  <p className="text-sm text-text-muted">Your cover letter will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
