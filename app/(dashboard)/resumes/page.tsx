'use client'
import { useState, useCallback } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Badge } from '@/components/ui/badge'
import { ScoreRing } from '@/components/ui/score-ring'
import { toast } from 'sonner'
import {
  FileText, Plus, Upload, Trash2, ExternalLink, Clock,
  CheckCircle2, MoreVertical, Search,
} from 'lucide-react'

interface Resume {
  id: string
  name: string
  content: string
  atsScore: number | null
  updatedAt: string
  size: string
}

const mockResumes: Resume[] = [
  {
    id: '1',
    name: 'DevOps Engineer — Senior',
    content: '',
    atsScore: 91,
    updatedAt: '2025-05-18',
    size: '2.1 KB',
  },
  {
    id: '2',
    name: 'Cloud Architect Resume',
    content: '',
    atsScore: 78,
    updatedAt: '2025-05-15',
    size: '1.8 KB',
  },
  {
    id: '3',
    name: 'Linux Admin — General',
    content: '',
    atsScore: null,
    updatedAt: '2025-05-10',
    size: '1.4 KB',
  },
]

export default function ResumesPage() {
  const [resumes, setResumes] = useState<Resume[]>(mockResumes)
  const [search, setSearch] = useState('')
  const [showUpload, setShowUpload] = useState(false)
  const [newResumeName, setNewResumeName] = useState('')
  const [newResumeContent, setNewResumeContent] = useState('')
  const [dragging, setDragging] = useState(false)

  const filtered = resumes.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  )

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (!file) return
    if (file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (ev) => {
        setNewResumeContent(ev.target?.result as string || '')
        setNewResumeName(file.name.replace(/\.[^.]+$/, ''))
      }
      reader.readAsText(file)
    } else {
      toast.info('For PDF/DOCX, paste the text content below.')
      setNewResumeName(file.name.replace(/\.[^.]+$/, ''))
    }
  }, [])

  function saveResume() {
    if (!newResumeName.trim()) {
      toast.error('Give your resume a name')
      return
    }
    const resume: Resume = {
      id: Date.now().toString(),
      name: newResumeName,
      content: newResumeContent,
      atsScore: null,
      updatedAt: new Date().toISOString().split('T')[0],
      size: `${Math.round(newResumeContent.length / 1024 * 10) / 10} KB`,
    }
    setResumes((prev) => [resume, ...prev])
    setShowUpload(false)
    setNewResumeName('')
    setNewResumeContent('')
    toast.success('Resume saved!')
  }

  function deleteResume(id: string) {
    setResumes((prev) => prev.filter((r) => r.id !== id))
    toast.success('Resume deleted')
  }

  return (
    <div className="flex-1">
      <DashboardHeader title="My Resumes" subtitle="Manage and organize your resume library" />

      <div className="p-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search resumes…"
              className="input-field pl-9"
            />
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="btn-primary px-5 py-2.5 rounded-xl text-sm"
          >
            <Plus size={16} />
            Add Resume
          </button>
        </div>

        {/* Upload modal */}
        {showUpload && (
          <div className="card-glass rounded-2xl p-6 mb-6 border-cyan/20">
            <h2 className="font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Plus size={18} className="text-cyan" />
              Add New Resume
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Resume Name</label>
                <input
                  value={newResumeName}
                  onChange={(e) => setNewResumeName(e.target.value)}
                  placeholder="e.g. DevOps Engineer — AWS"
                  className="input-field"
                />
              </div>

              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={`rounded-xl border-2 border-dashed p-6 text-center transition-all ${
                  dragging ? 'border-cyan bg-cyan/5' : 'border-border hover:border-border-bright'
                }`}
              >
                <Upload size={24} className="mx-auto mb-2 text-text-muted" />
                <p className="text-sm text-text-secondary mb-1">Drop a .txt resume file here</p>
                <p className="text-xs text-text-muted">For PDF/DOCX — copy text and paste below</p>
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Resume Content</label>
                <textarea
                  value={newResumeContent}
                  onChange={(e) => setNewResumeContent(e.target.value)}
                  placeholder="Paste your resume text here…"
                  className="input-field resize-none"
                  rows={10}
                />
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => { setShowUpload(false); setNewResumeName(''); setNewResumeContent('') }}
                  className="btn-ghost text-sm px-4 py-2"
                >
                  Cancel
                </button>
                <button onClick={saveResume} className="btn-primary text-sm px-6 py-2">
                  Save Resume
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Resumes list */}
        {filtered.length === 0 ? (
          <div className="card-glass rounded-2xl p-12 text-center">
            <FileText size={40} className="mx-auto mb-3 text-text-muted" />
            <p className="text-text-secondary font-medium mb-1">No resumes yet</p>
            <p className="text-sm text-text-muted mb-4">Add your first resume to get started with AI optimization</p>
            <button onClick={() => setShowUpload(true)} className="btn-primary text-sm px-6 py-2.5">
              <Plus size={16} /> Add Your First Resume
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((resume) => (
              <div
                key={resume.id}
                className="card-glass rounded-2xl p-4 flex items-center gap-4 hover:border-border-bright transition-all group"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/15 to-pink/15 border border-border flex items-center justify-center flex-shrink-0">
                  <FileText size={20} className="text-text-secondary" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-text-primary truncate">{resume.name}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-text-muted flex items-center gap-1">
                      <Clock size={10} />
                      {resume.updatedAt}
                    </span>
                    <span className="text-xs text-text-muted">{resume.size}</span>
                    {resume.atsScore ? (
                      <Badge variant={resume.atsScore >= 80 ? 'cyan' : resume.atsScore >= 60 ? 'gold' : 'pink'}>
                        ATS: {resume.atsScore}
                      </Badge>
                    ) : (
                      <Badge variant="default">Not analyzed</Badge>
                    )}
                  </div>
                </div>

                {/* Score ring (compact) */}
                {resume.atsScore && (
                  <div className="hidden md:block flex-shrink-0">
                    <ScoreRing score={resume.atsScore} size={56} strokeWidth={5} showLabel={false} />
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={`/analyzer`}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-bright transition-all"
                    title="Analyze"
                  >
                    <ExternalLink size={14} />
                  </a>
                  <button
                    onClick={() => deleteResume(resume.id)}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-pink hover:border-pink/30 transition-all"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
