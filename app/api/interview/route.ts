import { NextRequest, NextResponse } from 'next/server'
import { generateInterviewQuestions } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription } = await req.json()

    if (!jobDescription?.trim()) {
      return NextResponse.json(
        { error: 'Job description is required' },
        { status: 400 }
      )
    }

    const questions = await generateInterviewQuestions(
      jobDescription,
      resumeText || ''
    )
    return NextResponse.json(questions)
  } catch (error) {
    console.error('Interview prep error:', error)
    return NextResponse.json(
      { error: 'Interview question generation failed.' },
      { status: 500 }
    )
  }
}
