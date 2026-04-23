<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-bold text-gray-900 mb-2">AI Resume Screener</h1>
    <p class="text-gray-500 mb-8">Paste a job description and your resume to get an AI-powered match analysis.</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
        <textarea
          v-model="jobDescription"
          rows="14"
          placeholder="Paste the job description here..."
          class="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Your Resume</label>
        <textarea
          v-model="resume"
          rows="14"
          placeholder="Paste your resume here..."
          class="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </div>
    </div>

    <button
      @click="analyze"
      :disabled="loading || !jobDescription || !resume"
      class="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      {{ loading ? 'Analyzing...' : 'Analyze Match' }}
    </button>

    <div v-if="result" class="mt-10">
      <div class="flex items-center gap-8 mb-8">
        <ScoreCircle :score="result.score" />
        <div>
          <div class="text-2xl font-bold text-gray-900">{{ scoreLabel }}</div>
          <div class="text-gray-500 text-sm mt-1">Match score between your resume and this job</div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="bg-white rounded-xl border border-gray-200 p-5">
          <h2 class="font-semibold text-green-700 mb-3">Matching Skills</h2>
          <div class="flex flex-wrap gap-2">
            <SkillBadge v-for="s in result.matchingSkills" :key="s" :label="s" color="green" />
          </div>
          <p v-if="!result.matchingSkills.length" class="text-gray-400 text-sm">No matching skills found</p>
        </div>
        <div class="bg-white rounded-xl border border-gray-200 p-5">
          <h2 class="font-semibold text-red-600 mb-3">Missing Skills</h2>
          <div class="flex flex-wrap gap-2">
            <SkillBadge v-for="s in result.missingSkills" :key="s" :label="s" color="red" />
          </div>
          <p v-if="!result.missingSkills.length" class="text-gray-400 text-sm">No missing skills!</p>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <h2 class="font-semibold text-gray-800 mb-3">Tips to Improve Your Resume</h2>
        <ul class="list-disc list-inside space-y-2">
          <li v-for="tip in result.tips" :key="tip" class="text-gray-700 text-sm">{{ tip }}</li>
        </ul>
      </div>
    </div>

    <div v-if="error" class="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface AnalysisResult {
  score: number
  matchingSkills: string[]
  missingSkills: string[]
  tips: string[]
}

const jobDescription = ref('')
const resume = ref('')
const loading = ref(false)
const result = ref<AnalysisResult | null>(null)
const error = ref('')

const scoreLabel = computed(() => {
  if (!result.value) return ''
  const s = result.value.score
  if (s >= 80) return 'Excellent Match'
  if (s >= 60) return 'Good Match'
  if (s >= 40) return 'Moderate Match'
  return 'Low Match'
})

async function analyze() {
  loading.value = true
  error.value = ''
  result.value = null
  try {
    const data = await $fetch<AnalysisResult>('/api/analyze', {
      method: 'POST',
      body: { jobDescription: jobDescription.value, resume: resume.value },
    })
    result.value = data
  } catch (e: any) {
    error.value = e?.data?.message || 'Something went wrong. Check your API key.'
  } finally {
    loading.value = false
  }
}
</script>
