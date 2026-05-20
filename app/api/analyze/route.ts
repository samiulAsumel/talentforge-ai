import { NextRequest, NextResponse } from 'next/server'
import { analyzeResume } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription } = await req.json()

    if (!resumeText?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: 'Resume text and job description are required' },
        { status: 400 }
      )
    }

    if (resumeText.length > 15000 || jobDescription.length > 10000) {
      return NextResponse.json(
        { error: 'Text exceeds maximum length' },
        { status: 400 }
      )
    }

    const analysis = await analyzeResume(resumeText, jobDescription)
    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Analysis failed. Check your API key and try again.' },
      { status: 500 }
    )
  }
}
