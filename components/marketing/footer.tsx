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
          <div className="text-text-muted"><style>{`.sa-credit{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;box-sizing:border-box;width:100%;margin:12px 0 0;padding:14px 16px;border-top:1px solid rgba(127,127,127,.25);font-size:13px;line-height:1.5}.sa-credit a{color:inherit;font-weight:700;text-decoration:none;border-bottom:2px solid #ffb000}.sa-pill{border:1px solid rgba(127,127,127,.35);border-radius:999px;padding:3px 12px}.sa-center{justify-content:center;text-align:center}@media(max-width:520px){.sa-credit{justify-content:center;text-align:center} }`}</style><div className="sa-credit"><span>© {new Date().getFullYear()} TalentForge AI. All rights reserved. · Designed &amp; developed by <a href="https://github.com/samiulAsumel" target="_blank" rel="noopener noreferrer">samiulAsumel</a></span><span className="sa-pill">Built with Claude Code</span></div></div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <div className="w-2 h-2 rounded-full bg-[#00E564] animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
