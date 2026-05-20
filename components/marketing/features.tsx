import { Brain, Target, FileText, Briefcase, MessageSquare, TrendingUp, Shield, Zap } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI ATS Scoring',
    description: 'Get an instant ATS score with keyword analysis, format check, and section-by-section breakdown against any job description.',
    accent: '#00E5D5',
    tag: 'Core Feature',
  },
  {
    icon: Target,
    title: 'Job Match Analysis',
    description: "See exactly how well you match a job before applying. Know your odds. Focus your energy on roles where you'll actually win.",
    accent: '#FF2D78',
    tag: 'Saves Time',
  },
  {
    icon: FileText,
    title: 'AI Resume Tailoring',
    description: 'AI rewrites your resume for each job — adding missing keywords, restructuring bullet points, and matching the job\'s language.',
    accent: '#F5A623',
    tag: 'Most Popular',
  },
  {
    icon: MessageSquare,
    title: 'Cover Letter Generator',
    description: 'Company-specific cover letters that sound human, not AI. Personalized to the job, highlighting your strongest relevant wins.',
    accent: '#00E5D5',
    tag: 'New',
  },
  {
    icon: Briefcase,
    title: 'Application Tracker',
    description: 'Track every application from saved to offer in one board. Set reminders, add notes, and never miss a follow-up again.',
    accent: '#FF2D78',
    tag: 'Organization',
  },
  {
    icon: TrendingUp,
    title: 'Interview Prep AI',
    description: 'AI generates technical and behavioral questions tailored to the specific role and your resume. Practice before the call.',
    accent: '#F5A623',
    tag: 'Prep',
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag mb-4">
            <Zap size={12} />
            Features
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-4 leading-tight">
            Everything you need to
            <br />
            <span className="gradient-text-cyan">win the hiring game</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            From first upload to final offer — TalentForge has every tool at every stage of your job search.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="card-glass rounded-2xl p-6 group transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${feature.accent}15`,
                      border: `1px solid ${feature.accent}30`,
                    }}
                  >
                    <Icon size={20} style={{ color: feature.accent }} />
                  </div>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      color: feature.accent,
                      background: `${feature.accent}12`,
                      border: `1px solid ${feature.accent}25`,
                    }}
                  >
                    {feature.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-text-primary mb-2 group-hover:text-white transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
                <div
                  className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                  style={{ backgroundColor: feature.accent }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
