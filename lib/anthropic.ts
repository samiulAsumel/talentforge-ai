import Anthropic from '@anthropic-ai/sdk'

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export const MODEL = 'claude-sonnet-4-6'

export interface ATSAnalysis {
  overallScore: number
  keywordScore: number
  formatScore: number
  relevanceScore: number
  readabilityScore: number
  missingKeywords: string[]
  presentKeywords: string[]
  strengths: string[]
  improvements: string[]
  summary: string
}

export interface JobMatch {
  score: number
  matchedSkills: string[]
  missingSkills: string[]
  experienceMatch: string
  summary: string
  recommendation: string
}

export interface TailoredResume {
  content: string
  changes: string[]
  addedKeywords: string[]
  scoreEstimate: number
}

export async function analyzeResume(resumeText: string, jobDescription: string): Promise<ATSAnalysis> {
  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 2000,
    system: `You are an expert ATS (Applicant Tracking System) analyst with deep knowledge of resume optimization and hiring systems. Analyze resumes against job descriptions and return structured JSON analysis.`,
    messages: [
      {
        role: 'user',
        content: `Analyze this resume against the job description and return ONLY valid JSON matching this exact structure:

{
  "overallScore": <0-100>,
  "keywordScore": <0-100>,
  "formatScore": <0-100>,
  "relevanceScore": <0-100>,
  "readabilityScore": <0-100>,
  "missingKeywords": ["keyword1", "keyword2"],
  "presentKeywords": ["keyword1", "keyword2"],
  "strengths": ["strength1", "strength2", "strength3"],
  "improvements": ["improvement1", "improvement2", "improvement3"],
  "summary": "One paragraph summary of the analysis"
}

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return ONLY the JSON object, no markdown, no explanation.`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  try {
    return JSON.parse(content.text) as ATSAnalysis
  } catch {
    throw new Error('Failed to parse ATS analysis response')
  }
}

export async function matchJob(resumeText: string, jobDescription: string): Promise<JobMatch> {
  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1500,
    system: `You are an expert recruiter and career advisor. Analyze resume-to-job compatibility and return structured JSON.`,
    messages: [
      {
        role: 'user',
        content: `Compare this resume to the job description and return ONLY valid JSON:

{
  "score": <0-100>,
  "matchedSkills": ["skill1", "skill2"],
  "missingSkills": ["skill1", "skill2"],
  "experienceMatch": "strong|moderate|weak",
  "summary": "2-3 sentence match analysis",
  "recommendation": "Specific actionable recommendation"
}

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return ONLY the JSON object.`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  return JSON.parse(content.text) as JobMatch
}

export async function tailorResume(resumeText: string, jobDescription: string): Promise<TailoredResume> {
  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 4000,
    system: `You are an expert resume writer and ATS optimization specialist. Tailor resumes to maximize ATS scores and recruiter appeal while maintaining authenticity.`,
    messages: [
      {
        role: 'user',
        content: `Tailor this resume for the job description below. Return ONLY valid JSON:

{
  "content": "The full tailored resume text, preserving structure but optimizing keywords and phrasing",
  "changes": ["Change description 1", "Change description 2"],
  "addedKeywords": ["keyword1", "keyword2"],
  "scoreEstimate": <0-100>
}

ORIGINAL RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Guidelines:
- Integrate missing keywords naturally into existing bullet points
- Quantify achievements where possible
- Match the job title/seniority language
- Reorder sections to prioritize relevant experience
- Keep all truthful — never fabricate

Return ONLY the JSON object.`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  return JSON.parse(content.text) as TailoredResume
}

export async function generateCoverLetter(resumeText: string, jobDescription: string, companyName: string): Promise<string> {
  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1500,
    system: `You are an expert cover letter writer. Create compelling, personalized cover letters that get interviews.`,
    messages: [
      {
        role: 'user',
        content: `Write a professional cover letter for this candidate applying to ${companyName}.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Write a 3-paragraph cover letter that:
- Opens with a compelling hook specific to ${companyName}
- Highlights 2-3 most relevant achievements with metrics
- Closes with confidence and a clear call to action
- Sounds human, not AI-generated
- Is 250-300 words

Return ONLY the cover letter text, ready to send.`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')
  return content.text
}

export async function generateInterviewQuestions(jobDescription: string, resumeText: string): Promise<{ technical: string[], behavioral: string[], situational: string[] }> {
  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 2000,
    system: `You are an expert technical interviewer and hiring manager. Generate realistic interview questions.`,
    messages: [
      {
        role: 'user',
        content: `Generate interview questions for this role based on the job description and candidate's resume. Return ONLY valid JSON:

{
  "technical": ["question1", "question2", "question3", "question4", "question5"],
  "behavioral": ["question1", "question2", "question3", "question4"],
  "situational": ["question1", "question2", "question3"]
}

JOB DESCRIPTION:
${jobDescription}

CANDIDATE RESUME:
${resumeText}

Return ONLY the JSON object.`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')
  return JSON.parse(content.text)
}
