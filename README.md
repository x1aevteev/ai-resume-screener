# AI Resume Screener

Paste a job description and your resume — get an AI-powered match score (0–100), list of matching skills, missing skills, and actionable tips to improve your resume.

## Stack

- **Nuxt 3** — fullstack framework
- **OpenAI GPT-4o** — resume analysis
- **Tailwind CSS** — styling

## Features

- Match score 0–100 with visual indicator
- Matching skills highlighted
- Missing skills identified
- Personalized tips to improve resume
- Clean responsive UI

## Getting Started

```bash
npm install
cp .env.example .env
# Add your OpenAI API key to .env
npm run dev
```

Open http://localhost:3000

## Environment Variables

```
OPENAI_API_KEY=sk-...
```

## Project Structure

```
├── pages/index.vue              # Main UI
├── server/api/analyze.post.ts   # OpenAI integration
├── components/ScoreCircle.vue   # Score visualization
├── components/SkillBadge.vue    # Skill tag component
└── nuxt.config.ts
```
