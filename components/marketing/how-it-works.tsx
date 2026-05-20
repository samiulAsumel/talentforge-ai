import { Upload, Cpu, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload Your Resume',
    description: 'Paste your resume text or upload a PDF/DOCX. TalentForge parses every section — experience, skills, education, keywords.',
    accent: '#00E5D5',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'AI Analyzes the Gap',
    description: "Paste any job description. AI compares it to your resume, finds keyword gaps, scores your ATS compatibility, and maps your strengths.",
    accent: '#F5A623',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Apply with Confidence',
    description: 'Get a tailored resume, personalized cover letter, ATS score report, and interview prep questions — ready in under 60 seconds.',
    accent: '#FF2D78',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 px-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="section-tag mb-4">How It Works</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-4">
            From upload to interview-ready
            <br />
            <span className="gradient-text-pink">in under 60 seconds</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-cyan via-gold to-pink opacity-30" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative text-center group">
                <div className="flex flex-col items-center gap-6">
                  {/* Step number + icon */}
                  <div className="relative">
                    <div
                      className="w-24 h-24 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `${step.accent}10`,
                        border: `1px solid ${step.accent}30`,
                        boxShadow: `0 0 40px ${step.accent}15`,
                      }}
                    >
                      <Icon size={36} style={{ color: step.accent }} />
                    </div>
                    <div
                      className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                      style={{
                        background: step.accent,
                        color: '#06060E',
                      }}
                    >
                      {step.number}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl text-text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow for mobile */}
                {i < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <div className="w-px h-8 bg-gradient-to-b from-border to-transparent" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
