import OpenAI from 'openai'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { jobDescription, resume } = await readBody(event)

  if (!jobDescription || !resume) {
    throw createError({ statusCode: 400, message: 'Both job description and resume are required' })
  }

  const client = new OpenAI({ apiKey: config.openaiApiKey })

  const prompt = `You are a professional recruiter and resume expert. Analyze how well this resume matches the job description.

Job Description:
${jobDescription}

Resume:
${resume}

Return ONLY a JSON object with this exact structure:
{
  "score": <number 0-100>,
  "matchingSkills": [<list of skills/keywords found in both>],
  "missingSkills": [<list of skills required in job but missing from resume>],
  "tips": [<3-5 specific actionable tips to improve the resume for this job>]
}`

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  const content = response.choices[0].message.content
  if (!content) throw createError({ statusCode: 500, message: 'No response from OpenAI' })

  return JSON.parse(content)
})
