'use client'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, TrendingUp, Zap, Target } from 'lucide-react'

const stats = [
  { value: '94%', label: 'ATS Pass Rate' },
  { value: '3.2×', label: 'More Interviews' },
  { value: '48h', label: 'Avg. Time to Interview' },
  { value: '50K+', label: 'Resumes Optimized' },
]

const floatingTags = [
  { text: 'ATS Score: 94', color: '#00E5D5', top: '15%', left: '5%', delay: '0s' },
  { text: '+12 Keywords Added', color: '#F5A623', top: '60%', left: '2%', delay: '1s' },
  { text: 'Match: 87%', color: '#00E5D5', top: '25%', right: '5%', delay: '0.5s' },
  { text: 'Interview Ready', color: '#FF2D78', top: '65%', right: '3%', delay: '1.5s' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute inset-0 bg-radial-cyan" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-radial-pink" />

      {/* Floating gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-pink/5 blur-3xl animate-pulse-slow animate-delay-500" />

      {/* Floating tags */}
      {floatingTags.map((tag, i) => (
        <div
          key={i}
          className="absolute hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-medium animate-float"
          style={{
            top: tag.top,
            left: tag.left,
            right: tag.right,
            color: tag.color,
            borderColor: `${tag.color}40`,
            background: `${tag.color}0D`,
            animationDelay: tag.delay,
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tag.color }} />
          {tag.text}
        </div>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan/25 bg-cyan/8 mb-8 animate-fade-in">
          <Zap size={12} className="text-cyan" />
          <span className="text-xs font-semibold text-cyan tracking-widest uppercase">
            AI Hiring Optimization Platform
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 animate-slide-up">
          <span className="text-text-primary">Beat the ATS.</span>
          <br />
          <span className="gradient-text-full">Land the Job.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animate-delay-100">
          AI analyzes your resume against any job in seconds — scoring keywords, fixing gaps,
          tailoring your application, and predicting your interview odds before you apply.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up animate-delay-200">
          <Link href="/dashboard" className="btn-primary text-base px-8 py-4 rounded-xl shadow-cyan-glow">
            Analyze My Resume Free
            <ArrowRight size={18} />
          </Link>
          <a href="#how-it-works" className="btn-ghost text-base px-8 py-4 rounded-xl">
            See How It Works
          </a>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-muted mb-16 animate-slide-up animate-delay-300">
          {['No credit card required', 'Free forever plan', 'Works with any ATS'].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-cyan" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px border border-border rounded-2xl overflow-hidden bg-border animate-fade-in animate-delay-400">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-base-card px-6 py-6 flex flex-col items-center gap-1">
              <div className="font-display font-bold text-3xl gradient-text-cyan">{stat.value}</div>
              <div className="text-xs text-text-secondary font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base to-transparent" />
    </section>
  )
}
