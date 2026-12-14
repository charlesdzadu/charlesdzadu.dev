<script setup lang="ts">
defineProps<{ direction?: 'back' | 'external' }>()
</script>

<template>
  <svg
    class="arrow"
    :class="direction"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.7"
    aria-hidden="true"
  >
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>
</template>
