<script setup lang="ts">
import { drawProject } from '#shared/art/project'
const props = defineProps<{ index: number; section: number; slug: string }>()
const { canvas, running } = useArtwork(
  () => props.section,
  300,
  (ctx, w, h, angle, step) => drawProject(ctx, w, h, props.index, angle, step),
)
</script>
<template>
  <img v-show="!running" alt="" class="still" :src="'/images/' + slug + '.webp'" width="840" height="840" />
  <canvas ref="canvas" aria-hidden="true" />
</template>
