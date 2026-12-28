import Link from 'next/link'
import { Zap, Twitter, Linkedin, Github } from 'lucide-react'

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  Support: ['Documentation', 'Contact', 'Status'],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-base-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-[#00B8FF] flex items-center justify-center">
                <Zap size={16} className="text-base" />
              </div>
              <span className="font-display font-bold">TalentForge<span className="gradient-text-cyan"> AI</span></span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed mb-4">
              Beat the ATS. Land the interview. Built for serious job seekers.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-bright transition-all"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-semibold text-text-primary text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} TalentForge AI. All rights reserved. Designed &amp; developed by samiulAsumel · Built with Claude Code.
          </p>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <div className="w-2 h-2 rounded-full bg-[#00E564] animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
