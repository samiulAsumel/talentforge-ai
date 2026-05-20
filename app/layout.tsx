import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'TalentForge AI — AI Hiring Optimization Platform',
  description: 'Beat the ATS. Land the interview. TalentForge uses AI to analyze, tailor, and optimize your resume for any job in seconds.',
  keywords: 'ATS resume, AI resume builder, job matching, resume optimizer, hiring platform',
  authors: [{ name: 'TalentForge AI' }],
  openGraph: {
    title: 'TalentForge AI — Beat the ATS. Land the Interview.',
    description: 'AI-powered resume optimization and job matching platform.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body bg-base text-text-primary antialiased">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: '#101020',
              border: '1px solid #1E1E3A',
              color: '#F0F0FF',
            },
          }}
        />
      </body>
    </html>
  )
}
