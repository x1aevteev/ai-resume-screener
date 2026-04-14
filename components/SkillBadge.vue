<template>
  <span :class="classes" class="px-2.5 py-1 rounded-full text-xs font-medium">{{ label }}</span>
</template>

<script setup lang="ts">
const props = defineProps<{ label: string; color: 'green' | 'red' | 'blue' }>()
const classes = computed(() => ({
  'bg-green-100 text-green-800': props.color === 'green',
  'bg-red-100 text-red-700': props.color === 'red',
  'bg-blue-100 text-blue-800': props.color === 'blue',
}))
</script>
