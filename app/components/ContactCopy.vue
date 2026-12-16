<script setup lang="ts">
const props = defineProps<{ value: string; label: string }>()
const { t } = usePortfolio()
const copied = ref(false)
const manual = ref(false)
const textBox = ref<HTMLInputElement>()
const trigger = ref<HTMLButtonElement>()
let reset: ReturnType<typeof setTimeout>

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value)
    copied.value = true
    clearTimeout(reset)
    reset = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    manual.value = true
    await nextTick()
    textBox.value?.focus()
    textBox.value?.select()
  }
}

function close() {
  manual.value = false
  nextTick(() => trigger.value?.focus())
}
onBeforeUnmount(() => clearTimeout(reset))
</script>

<template>
  <div v-if="manual" class="manual" @keydown.esc.stop="close">
    <input
      ref="textBox"
      type="text"
      :aria-label="t('contact.manual')"
      readonly
      :value="value"
      @click="textBox?.select()"
    />
    <button type="button" @click="close">{{ t('contact.close') }}</button>
  </div>
  <button
    v-else
    ref="trigger"
    class="copy-value"
    type="button"
    :aria-label="copied ? t('contact.copyDone') : label"
    @click="copy"
  >
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="1.7"
      aria-hidden="true"
    >
      <path v-if="copied" d="m4 12 5 5L20 6" />
      <g v-else>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
      </g>
    </svg>
    <span>{{ copied ? t('contact.copyDone') : label }}</span>
  </button>
  <span class="status" role="status">{{ copied ? t('contact.copyDone') : '' }}</span>
</template>

<style scoped>
button {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.55em;
  min-width: 44px;
  min-height: 44px;
  border: 0;
  padding: 0;
  background: none;
  color: var(--terra);
  cursor: pointer;
  font: inherit;
  font-weight: 550;
  letter-spacing: inherit;
}
button:hover {
  color: var(--ink);
}
.status {
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  overflow: hidden;
}
.manual {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--paper);
  position: absolute;
  inset: 0;
  z-index: 2;
}
input {
  flex: 1;
  min-width: 0;
  padding: 0.35rem 0.5rem;
  font: 500 1rem var(--sans);
  color: var(--ink);
  border: 1px solid var(--hair);
  background: none;
}
@container (max-width:34rem) {
  button span {
    display: none;
  }
  button {
    justify-content: center;
  }
}
</style>
