<template>
  <div class="relative w-28 h-28">
    <svg class="w-full h-full -rotate-90" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" stroke-width="10" />
      <circle
        cx="50" cy="50" r="42" fill="none"
        :stroke="scoreColor"
        stroke-width="10"
        stroke-linecap="round"
        :stroke-dasharray="`${circumference}`"
        :stroke-dashoffset="dashOffset"
        class="transition-all duration-700"
      />
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <span class="text-2xl font-bold" :style="{ color: scoreColor }">{{ score }}</span>
      <span class="text-xs text-gray-400">/ 100</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ score: number }>()

const circumference = 2 * Math.PI * 42
const dashOffset = computed(() => circumference - (props.score / 100) * circumference)
const scoreColor = computed(() => {
  if (props.score >= 80) return '#16a34a'
  if (props.score >= 60) return '#2563eb'
  if (props.score >= 40) return '#d97706'
  return '#dc2626'
})
</script>
