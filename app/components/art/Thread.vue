<script setup lang="ts">
type Reaction = 'rest' | 'listen' | 'think' | 'talk'
const reactions: Reaction[] = ['rest', 'listen', 'think', 'talk']
const props = defineProps<{ portrait?: boolean; interactive?: boolean; topic?: string }>()
const emit = defineEmits<{ activate: [] }>()
const { t, link } = usePortfolio()
const router = useRouter()
const canvas = ref<HTMLCanvasElement>()
const sample = ref<SVGPathElement>()
const active = ref(false)
const failed = ref(false)
const paused = ref(false)
const reduced = ref(false)
const selection = ref<{ id: string; zone: string }>()
const reaction = ref<Reaction>('rest')
const back = computed(() => props.interactive && props.portrait)
const label = computed(() => (back.value ? t('edith.back') : props.interactive ? t('home.art') : t('home.ask')))
const poster = computed(() => props.portrait && (!props.interactive || failed.value))
const stop = new AbortController()
let player: Awaited<ReturnType<typeof import('~/art/living.mjs').mountThread>> | undefined
let timeout: ReturnType<typeof setTimeout> | undefined

function inspect(id: number, area: string) {
  selection.value = id
    ? {
        id: String(id).padStart(4, '0'),
        zone: id === 3600 ? 'temple' : id === 3601 ? 'jaw' : area,
      }
    : undefined
}

function choose(mode: Reaction, delay = 6200, next: Reaction = 'rest') {
  clearTimeout(timeout)
  reaction.value = mode
  player?.react(mode)
  if (mode !== 'rest') timeout = setTimeout(() => choose(next), delay)
}

// The three replies are scripted. Eye and voice movements never access a microphone.
function answer() {
  if (!props.interactive || !props.portrait || paused.value || reduced.value) return
  choose('think', 900, 'talk')
}

function togglePause() {
  paused.value = !paused.value
  choose('rest')
  player?.pause(paused.value)
}
function activate(event: MouseEvent) {
  if (player?.consumeClick(event)) {
    event.preventDefault()
    return
  }
  emit('activate')
}
function destination(show: boolean) {
  emit('activate')
  void router.push(link('/') + (show ? '#edith' : ''))
}
function fallback() {
  if (stop.signal.aborted) return
  failed.value = true
  active.value = false
  clearTimeout(timeout)
  stop.abort()
}
watch(
  () => props.portrait,
  (show) => {
    if (!show) choose('rest')
    player?.show(!!show)
  },
)
watch(
  () => props.topic,
  () => {
    if (active.value) answer()
  },
)

onMounted(async () => {
  const { signal } = stop
  try {
    // Keep both the engine and its artwork out of SSR payloads and the critical path.
    const [{ mountThread }, payload] = await Promise.all([
      import('~/art/living.mjs'),
      fetch('/art/fil-vivant.v1.json', { signal }).then((response) => {
        if (!response.ok) throw new Error('Thread data unavailable')
        return response.json()
      }),
    ])
    if (signal.aborted) return
    player = await mountThread(canvas.value!, payload, {
      signal,
      interactive: props.interactive,
      sample: sample.value,
      portrait: () => !!props.portrait,
      inspect,
      onDestination: destination,
      onFailure: fallback,
      onMotion(value: boolean) {
        reduced.value = value
        if (value) {
          paused.value = false
          choose('rest')
          player?.pause(false)
        }
      },
    })
    if (signal.aborted) return
    active.value = true
    answer()
  } catch {
    fallback()
  }
})
onBeforeUnmount(() => {
  clearTimeout(timeout)
  stop.abort()
})
</script>

<template>
  <NuxtLink
    :to="link('/') + (back ? '' : '#edith')"
    class="fil-link"
    :aria-current="undefined"
    :aria-label="label"
    draggable="false"
    @click.capture="activate"
  >
    <img
      v-if="!active && poster"
      class="still"
      src="/images/fil-portrait.webp"
      alt=""
      width="920"
      height="920"
      draggable="false"
    />
    <img
      v-else-if="!active"
      class="still"
      src="/images/sculpture.webp"
      srcset="/images/sculpture-small.webp 490w, /images/sculpture.webp 900w"
      sizes="(max-width: 688px) 90vw, 47vw"
      width="900"
      height="900"
      alt=""
      fetchpriority="high"
      draggable="false"
    />
    <canvas ref="canvas" :class="{painted:active, tactile:interactive}" aria-hidden="true" />
  </NuxtLink>
  <div class="fil-tools" v-show="active && !reduced">
    <div v-if="interactive" class="fil-legend">
      <div v-show="selection" class="fil-sample" :class="{ over: portrait }" aria-hidden="true">
        <span>{{ t('fil.thread') }} {{ selection?.id }}</span>
        <svg viewBox="0 0 100 38" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path ref="sample" />
        </svg>
        <span v-if="selection">{{ t('fil.area.'+selection.zone) }}</span>
      </div>
      <div v-if="portrait" class="fil-modes" role="group" :aria-label="t('fil.simulation')">
        <button
          v-for="mode in reactions"
          :key="mode"
          type="button"
          :disabled="paused"
          :aria-pressed="mode===reaction"
          @click="choose(mode)"
        >
          {{ t('fil.'+mode) }}
        </button>
      </div>
      <span v-else-if="!selection" class="fil-hint" aria-hidden="true">
        <svg width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M1 7h26m-5-5 5 5-5 5M6 2 1 7l5 5" /></svg
        >{{ t('fil.drag') }}
      </span>
    </div>
    <button
      class="fil-pause"
      type="button"
      :aria-label="t(paused ? 'fil.resume' : 'fil.pause')"
      :title="t(paused ? 'fil.resume' : 'fil.pause')"
      @click="togglePause"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path v-if="paused" d="M3 1 13 7 3 13Z" fill="currentColor" />
        <path v-else d="M4.5 1.5v11m5-11v11" stroke="currentColor" stroke-width="1.8" />
      </svg>
    </button>
  </div>
</template>
