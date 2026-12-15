<script setup lang="ts">
import { projects, localPath, topics } from '#shared/site'
const { t, link, locale } = usePortfolio()
const route = useRoute()
const { fragment } = useFragment()
const other = computed(() => (locale.value === 'fr' ? 'en' : 'fr'))
const path = computed(() => route.path.replace(/^\/fr(?=\/|$)/, '') || '/')
const alternate = computed(() => localPath(path.value, other.value) + fragment.value)
const showHome = computed(() => path.value !== '/' || topics.some((topic) => topic.hash === fragment.value))
const menu = ref<HTMLDetailsElement>()
function close(returnFocus = false) {
  if (!menu.value?.open) return
  menu.value.open = false
  if (returnFocus) menu.value.querySelector('summary')?.focus()
}
function onEscape(event: KeyboardEvent) {
  if (menu.value?.open) {
    event.preventDefault()
    close(true)
  }
}
function closeOutside(e: Event) {
  if (!menu.value?.contains(e.target as Node)) close()
}
onMounted(() => {
  document.addEventListener('pointerdown', closeOutside)
  document.addEventListener('focusin', closeOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOutside)
  document.removeEventListener('focusin', closeOutside)
})
watch(
  () => route.fullPath,
  () => close(),
)
</script>

<template>
  <div class="site" @keydown.esc="onEscape">
    <a class="skip" href="#main">{{ t('nav.skip') }}</a>
    <header class="masthead">
      <NuxtLink :to="link('/')" class="wordmark" :aria-label="'dzadu.dev · ' + t('nav.home')"
        >dzadu<span>.</span></NuxtLink
      >
      <NuxtLink v-if="showHome" class="home-link" :to="link('/')" :aria-current="undefined">
        <Arrow direction="back" />{{ t('nav.home') }}
      </NuxtLink>
      <div class="navigation">
        <SiteLinks class="desktop-links" />
        <NuxtLink
          :to="alternate"
          :lang="other"
          :hreflang="other"
          class="language"
          :aria-label="other.toUpperCase() + ' · ' + t('nav.lang')"
          >{{ other.toUpperCase() }}</NuxtLink
        >
        <details ref="menu" class="mobile-menu">
          <summary>{{ t('nav.menu') }}<span class="menu-icon" aria-hidden="true" /></summary>
          <SiteLinks @click="close()" />
        </details>
      </div>
    </header>
    <main id="main" tabindex="-1"><slot /></main>
    <footer class="foot">
      <span class="label">{{ t('nav.selected') }}</span>
      <nav :aria-label="t('nav.footer')">
        <NuxtLink v-for="p in projects" :key="p.id" :to="link('/work/' + p.slug)">
          {{ p.name }} <Arrow direction="external" />
        </NuxtLink>
      </nav>
    </footer>
  </div>
</template>
