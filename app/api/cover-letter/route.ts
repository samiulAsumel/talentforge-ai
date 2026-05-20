import { NextRequest, NextResponse } from 'next/server'
import { generateCoverLetter } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription, companyName } = await req.json()

    if (!resumeText?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: 'Resume text and job description are required' },
        { status: 400 }
      )
    }

    const coverLetter = await generateCoverLetter(
      resumeText,
      jobDescription,
      companyName || 'the company'
    )
    return NextResponse.json({ content: coverLetter })
  } catch (error) {
    console.error('Cover letter error:', error)
    return NextResponse.json(
      { error: 'Cover letter generation failed.' },
      { status: 500 }
    )
  }
}
