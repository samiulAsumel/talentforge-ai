'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, Zap, Building2, Sparkles } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    icon: Zap,
    price: { monthly: 0, annual: 0 },
    description: 'For job seekers just getting started.',
    accentColor: '#8080A8',
    features: [
      '3 ATS analyses per month',
      '1 resume stored',
      'Basic keyword scoring',
      'Job match analysis',
      'Application tracker (up to 10)',
    ],
    cta: 'Get Started Free',
    href: '/signup',
    highlighted: false,
  },
  {
    name: 'Pro',
    icon: Sparkles,
    price: { monthly: 19, annual: 14 },
    description: 'For serious job seekers who want results.',
    accentColor: '#00E5D5',
    features: [
      'Unlimited ATS analyses',
      'Unlimited resumes',
      'AI resume tailoring',
      'Cover letter generator',
      'Interview prep questions',
      'Application tracker (unlimited)',
      'Priority support',
      'Export optimized PDFs',
    ],
    cta: 'Start Pro Free',
    href: '/signup?plan=pro',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: { monthly: 79, annual: 59 },
    description: 'For teams, recruiters, and agencies.',
    accentColor: '#F5A623',
    features: [
      'Everything in Pro',
      'Recruiter dashboard',
      'Candidate database',
      'AI candidate ranking',
      'Team workspaces (5 seats)',
      'Bulk resume analysis',
      'API access',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    href: '/signup?plan=enterprise',
    highlighted: false,
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-tag mb-4">Pricing</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-4">
            Invest in your career,
            <br />
            <span className="gradient-text-cyan">not in your resume builder</span>
          </h2>
          <p className="text-text-secondary mb-8">Cancel anytime. No commitments.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full border border-border bg-base-surface">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 text-sm rounded-full transition-all ${!annual ? 'bg-cyan text-base font-semibold' : 'text-text-secondary hover:text-text-primary'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 text-sm rounded-full transition-all ${annual ? 'bg-cyan text-base font-semibold' : 'text-text-secondary hover:text-text-primary'}`}
            >
              Annual
              <span className="ml-1.5 text-xs font-medium text-gold">(Save 25%)</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => {
            const Icon = plan.icon
            const price = annual ? plan.price.annual : plan.price.monthly

            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 relative transition-all duration-300 ${
                  plan.highlighted
                    ? 'border-2 shadow-cyan-glow scale-105'
                    : 'card-glass hover:-translate-y-1'
                }`}
                style={
                  plan.highlighted
                    ? {
                        borderColor: plan.accentColor,
                        background: `linear-gradient(135deg, ${plan.accentColor}08 0%, #101020 100%)`,
                      }
                    : {}
                }
              >
                {plan.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: plan.accentColor,
                      color: '#06060E',
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${plan.accentColor}15`, border: `1px solid ${plan.accentColor}30` }}
                  >
                    <Icon size={18} style={{ color: plan.accentColor }} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-text-primary">{plan.name}</div>
                    <div className="text-xs text-text-muted">{plan.description}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="font-display font-bold text-4xl text-text-primary">
                      ${price}
                    </span>
                    {price > 0 && (
                      <span className="text-text-secondary text-sm mb-1">/mo</span>
                    )}
                    {price === 0 && (
                      <span className="text-text-secondary text-sm mb-1">forever</span>
                    )}
                  </div>
                  {annual && price > 0 && (
                    <div className="text-xs text-text-muted mt-1">
                      Billed annually (${price * 12}/yr)
                    </div>
                  )}
                </div>

                <Link
                  href={plan.href}
                  className={`w-full flex items-center justify-center py-2.5 px-4 rounded-xl font-semibold text-sm mb-6 transition-all duration-200 ${
                    plan.highlighted
                      ? 'btn-primary'
                      : 'btn-ghost hover:border-opacity-60'
                  }`}
                  style={!plan.highlighted ? { borderColor: plan.accentColor + '50', color: plan.accentColor } : {}}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.accentColor }} />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
