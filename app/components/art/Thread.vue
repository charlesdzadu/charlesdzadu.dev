<script setup lang="ts">
import { drawThread, ease } from '#shared/art/thread'
const props = defineProps<{ portrait?: boolean; miniature?: boolean }>()
const requested = ref(!!props.portrait)
const image = ref<HTMLImageElement>()
const available = ref(false)
const failed = ref(false)
watch(
  () => props.portrait,
  (show) => {
    if (show) requested.value = true
  },
)
function unavailable() {
  available.value = false
  failed.value = true
}

async function decoded() {
  try {
    await image.value?.decode()
    failed.value = false
    available.value = true
  } catch {
    available.value = false
  }
}
onMounted(() => {
  if (image.value?.complete) decoded()
})
const { canvas, running } = useArtwork(
  () => (props.portrait && available.value ? 1 : 0),
  1550,
  (ctx, w, h, rotation, phase) => {
    drawThread(ctx, w, h, rotation, phase, props.miniature)
    if (image.value) image.value.style.opacity = String(ease(0.38, 0.94, phase))
  },
)
</script>
<template>
  <img
    v-show="!running && !(available && portrait)"
    alt=""
    class="still"
    src="/images/sculpture.webp"
    srcset="/images/sculpture-small.webp 490w, /images/sculpture.webp 900w"
    :sizes="miniature ? '100px' : '(max-width: 688px) 90vw, 47vw'"
    :fetchpriority="miniature ? 'auto' : 'high'"
    width="900"
    height="900"
  />
  <img
    v-if="requested"
    ref="image"
    class="portrait"
    :class="{ fallback: !running && portrait && available, failed }"
    src="/images/charles-820.webp"
    srcset="/images/charles-480.webp 480w, /images/charles-820.webp 820w, /images/charles-1254.webp 1254w"
    sizes="(max-width: 680px) 85vw, (min-width: 1440px) 690px, 48vw"
    width="820"
    height="820"
    alt=""
    draggable="false"
    @load="decoded"
    @error="unavailable"
  />
  <canvas ref="canvas" aria-hidden="true" />
</template>
