import { NextRequest, NextResponse } from 'next/server'
import { tailorResume } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription } = await req.json()

    if (!resumeText?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: 'Resume text and job description are required' },
        { status: 400 }
      )
    }

    const tailored = await tailorResume(resumeText, jobDescription)
    return NextResponse.json(tailored)
  } catch (error) {
    console.error('Tailor error:', error)
    return NextResponse.json(
      { error: 'Resume tailoring failed. Try again.' },
      { status: 500 }
    )
  }
}
