import { Navbar } from '@/components/marketing/navbar'
import { Hero } from '@/components/marketing/hero'
import { Features } from '@/components/marketing/features'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { Pricing } from '@/components/marketing/pricing'
import { Footer } from '@/components/marketing/footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />

        {/* Social proof / before-after */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-cyan opacity-50" />
          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="section-tag mb-4">Real Results</div>
              <h2 className="font-display font-bold text-4xl text-text-primary">
                What changes when you use <span className="gradient-text-cyan">TalentForge</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Before */}
              <div className="card-glass rounded-2xl p-6 border-pink/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-pink" />
                  <span className="text-sm font-semibold text-pink">Before TalentForge</span>
                </div>
                <ul className="space-y-3 text-sm text-text-secondary">
                  {[
                    'ATS score: 34/100 — auto-rejected',
                    'Applied to 80+ jobs with same resume',
                    'Missing 15 critical keywords',
                    'Heard nothing back for 3 months',
                    'No idea why you\'re getting rejected',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-pink mt-0.5">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div className="rounded-2xl p-6 border border-cyan/25" style={{ background: 'rgba(0,229,213,0.05)' }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" />
                  <span className="text-sm font-semibold text-cyan">After TalentForge</span>
                </div>
                <ul className="space-y-3 text-sm text-text-secondary">
                  {[
                    'ATS score: 91/100 — passes every filter',
                    'Tailored resume for each role in 30 seconds',
                    'All critical keywords naturally integrated',
                    '3 interviews in the first 2 weeks',
                    'Know exactly why you\'re a strong match',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-cyan mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <Pricing />

        {/* Final CTA */}
        <section className="py-24 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-4">
              Your next job is waiting.
              <br />
              <span className="gradient-text-full">Stop sending dead resumes.</span>
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              Join thousands of job seekers who stopped applying blind and started landing interviews.
            </p>
            <Link href="/dashboard" className="btn-primary text-base px-10 py-4 rounded-xl shadow-cyan-glow">
              Analyze My Resume Now — It&apos;s Free
              <ArrowRight size={18} />
            </Link>
            <p className="text-text-muted text-sm mt-4">No credit card required · Takes 30 seconds</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
