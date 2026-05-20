import { NextRequest, NextResponse } from 'next/server'
import { matchJob } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription } = await req.json()

    if (!resumeText?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: 'Resume text and job description are required' },
        { status: 400 }
      )
    }

    const match = await matchJob(resumeText, jobDescription)
    return NextResponse.json(match)
  } catch (error) {
    console.error('Match error:', error)
    return NextResponse.json(
      { error: 'Job matching failed. Try again.' },
      { status: 500 }
    )
  }
}
