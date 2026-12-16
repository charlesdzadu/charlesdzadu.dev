<script setup lang="ts">
import { contact, type ContactView } from '#shared/site'

const props = defineProps<{ mode: ContactView; value: string; interactive: boolean }>()
defineEmits<{ role: [] }>()
const { t } = usePortfolio()
const line = ref<HTMLElement>()
const spelling = {
  email: ['first', 'at', 'last', 'dev'],
  name: ['first', 'last'],
  role: ['dev', 'ending'],
  socials: ['at', 'first', 'last'],
  website: ['last', 'dev'],
} as const
const parts = computed(() => {
  const isName = props.mode === 'name' || props.mode === 'socials'
  const role = t('contact.role')
  return {
    first: isName ? contact.first : contact.first.toLowerCase(),
    last: isName ? contact.last : contact.last.toLowerCase(),
    at: '@',
    dev: props.mode === 'role' ? role.slice(0, 3) : 'dev',
    ending: role.slice(3),
  }
})
const showNames = computed(() => props.mode === 'email' || props.mode === 'name')

// Record the current positions, including any in-flight motion, before Vue
// reorders the same letter groups. All destinations come from the live font.
const letters = () => line.value?.querySelectorAll<HTMLElement>('[data-piece]') ?? []
watch(
  () => props.mode,
  async () => {
    if (!line.value?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const previous = new Map<string, DOMRect>()
    for (const el of letters()) previous.set(el.dataset.piece!, el.getBoundingClientRect())
    await nextTick()
    line.value?.querySelectorAll('.annotation, .thread, .bracket').forEach((mark) => {
      mark.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 400, duration: 300, fill: 'backwards' })
    })
    for (const el of letters()) {
      el.getAnimations().forEach((animation) => animation.cancel())
      const part = el.dataset.piece!
      const from = previous.get(part)
      if (!from) {
        const suffix = part === 'ending'
        el.animate(
          [
            { opacity: 0, transform: 'translateX(-.12em)', clipPath: suffix ? 'inset(0 100% 0 0)' : 'none' },
            { opacity: 1, transform: 'none', clipPath: suffix ? 'inset(0 -10% -25% -10%)' : 'none' },
          ],
          { duration: 430, delay: suffix ? 375 : 140, fill: 'backwards', easing: 'ease-out' },
        )
        continue
      }
      const to = el.getBoundingClientRect()
      const dx = from.left - to.left,
        dy = from.top - to.top,
        scale = from.height / to.height
      const lift = part === 'at' ? -to.height * 0.84 : part === 'dev' ? to.height * 0.26 : 0
      el.animate(
        [
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')' },
          {
            transform:
              'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 + lift) + 'px) scale(' + (1 + scale) * 0.5 + ')',
          },
          { transform: 'none' },
        ],
        { duration: 800, easing: 'cubic-bezier(.42,0,.16,1)' },
      )
    }
  },
)
</script>

<template>
  <div ref="line" class="lettering" :class="mode">
    <span class="reader" aria-live="polite" aria-atomic="true">{{ value }}</span>
    <div v-for="part in spelling[mode]" :key="part" class="piece" :class="part">
      <span :data-piece="part" aria-hidden="true"
        ><span v-if="part === 'dev' && mode !== 'role'" class="dot">.</span>{{ parts[part] }}</span
      >
      <span v-if="showNames && (part === 'first' || part === 'last')" class="annotation">{{
        t('contact.' + part)
      }}</span>
      <template v-if="mode === 'email' && part === 'dev'">
        <button
          v-if="interactive"
          type="button"
          class="annotation"
          :aria-label="t('contact.dayJob') + ' · ' + t('contact.role')"
          @click="$emit('role')"
        >
          {{ t('contact.dayJob') }}
        </button>
        <span v-else class="annotation">{{ t('contact.dayJob') }}</span>
      </template>
    </div>
    <span v-if="!showNames" :key="mode" class="annotation single">
      {{ t(mode === 'socials' ? 'contact.handle' : mode === 'role' ? 'contact.dayJob' : 'contact.website') }}
    </span>
    <template v-if="mode === 'email'">
      <a
        class="mail"
        :href="'mailto:' + contact.email"
        :aria-label="t('contact.send') + ' · ' + contact.email"
        ><span class="reader">{{ contact.email }}</span></a
      >
      <span class="bracket" aria-hidden="true" />
      <svg class="thread" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none">
        <path
          d="M100 0C100 35 0 5 0 40"
          fill="none"
          stroke="currentColor"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    </template>
  </div>
</template>

<style scoped>
.lettering {
  position: absolute;
  inset-inline: 0;
  top: var(--center);
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  font: 400 18cqw/1 var(--serif);
  white-space: nowrap;
  letter-spacing: -0.052em;
  --pin: clamp(4px, 0.6cqw, 5px);
}
.email {
  font-size: var(--address-size);
}
.name {
  font-size: 16.7cqw;
  margin: 0;
}
.socials {
  font-size: 16cqw;
}
.piece {
  position: relative;
}
[data-piece] {
  display: block;
  transform-origin: left center;
}
.at,
.dot,
.role .dev {
  color: var(--terra);
}
.at {
  letter-spacing: -0.06em;
  margin-right: 0.035em;
}
.email .at {
  margin-left: 0.04em;
}
.last [data-piece] {
  font-style: italic;
}
.dev .dot {
  margin-left: 0.017em;
}
.name .last {
  margin-left: 0.19em;
}
.socials .last {
  margin-left: 0.04em;
}
.reader {
  position: absolute;
  height: 1px;
  width: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.mail {
  position: absolute;
  inset: 0 6%;
  height: 100%;
  min-height: 44px;
  margin: auto;
}
.annotation {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  color: var(--terra);
  text-transform: uppercase;
  font: 500 clamp(0.6875rem, 1.75cqw, 0.875rem)/1.2 var(--mono);
  letter-spacing: 0.055em;
  bottom: calc(100% + 0.25rem);
  height: 44px;
  width: calc(100% - 0.38rem);
  left: 0.19rem;
  padding: 0;
  border: 0;
  background: none;
}
button.annotation {
  cursor: pointer;
}
button.annotation:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.annotation::before,
.bracket::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  height: 7px;
  bottom: -5px;
  border: 1px solid var(--rule);
  border-bottom: 0;
  border-radius: 6px 6px 0 0;
}
.annotation::after,
.bracket::after,
.email::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: var(--pin);
  height: var(--pin);
  border-radius: 50%;
  background: var(--terra);
  transform: translate(-50%, 50%);
}
.single {
  width: auto;
  left: 50%;
  transform: translateX(-50%);
}
.single::after,
.single::before {
  display: none;
}
.bracket,
.thread {
  position: absolute;
  top: calc(100% + 2px);
  height: calc(var(--line-height) - 2px);
  pointer-events: none;
  color: var(--rule);
}
.bracket {
  left: 46%;
  right: 7%;
  background: linear-gradient(var(--rule), var(--rule)) center bottom / 1px calc(100% - 7px) no-repeat;
}
.bracket::before {
  bottom: auto;
  top: 0;
  transform: rotate(180deg);
}
.bracket::after {
  bottom: 0;
}
.thread {
  left: 26%;
  width: 15.4%;
}
.email::after {
  top: calc(100% + var(--line-height));
  bottom: auto;
  left: 26%;
  transform: translate(-50%, -50%);
}
@container (max-width:26rem) {
  .annotation {
    letter-spacing: 0.01em;
  }
  .role,
  .website {
    font-size: 19cqw;
  }
}
@container (max-width:20rem) {
  .email .last .annotation {
    left: -0.06rem;
  }
  .email .dev .annotation {
    left: 0.34rem;
  }
}
</style>
