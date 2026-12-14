<script setup lang="ts">
import { contact, topics, workPath } from '#shared/site'
const { t, link } = usePortfolio()
usePortfolioPage('home')
const { ready, fragment } = useFragment()
const active = computed(() => topics.find((item) => item.hash === fragment.value))
const portrait = computed(() => !!active.value)
const router = useRouter()
const ask = ref<HTMLAnchorElement>()
const heading = ref<HTMLElement>()
const stage = ref<HTMLElement>()
let returnToArt = false

function rememberTrigger(event: MouseEvent) {
  returnToArt = (event.target as Element).closest('.art') !== null
}
function escape(event: KeyboardEvent) {
  if (event.key === 'Escape' && active.value && !event.defaultPrevented) router.push(link('/'))
}
onMounted(() => window.addEventListener('keydown', escape))
onBeforeUnmount(() => window.removeEventListener('keydown', escape))
watch(
  portrait,
  (opened) => {
    const target = opened ? heading.value : returnToArt ? stage.value?.querySelector('a') : ask.value
    target?.focus({ preventScroll: true })
  },
  { flush: 'post' },
)
useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Charles Dzadu',
        jobTitle: 'Engineering Manager',
        url: 'https://dzadu.dev/',
        sameAs: [contact.github, contact.linkedin],
        worksFor: { '@type': 'Organization', name: 'EdoMatch' },
      }),
    },
  ],
})
</script>

<template>
  <div class="spread" :class="portrait ? 'edith' : 'home'">
    <section v-if="!active" class="copy">
      <p class="label">{{ t('home.role') }}</p>
      <h1 class="name">
        Charles <br /><em>Dzadu<span>.</span></em>
      </h1>
      <p class="intro">{{ t('home.description') }}</p>
      <div class="actions">
        <NuxtLink class="primary" :to="link(workPath)">{{ t('home.work') }} <Arrow /></NuxtLink>
        <NuxtLink v-slot="{ href, navigate }" custom :to="link('/') + '#edith'">
          <a
            ref="ask"
            class="voice"
            :href="href || undefined"
            @click.capture="rememberTrigger"
            @click="navigate"
            ><VoiceMark />{{ t('home.ask') }}</a
          >
        </NuxtLink>
      </div>
      <div v-if="!ready" id="edith" class="plain-answers">
        <p class="label">{{ t('edith.label') }}</p>
        <section v-for="q in topics" :key="q.hash" :id="q.id === 'leadership' ? undefined : q.hash.slice(1)">
          <h2>{{ t('edith.' + q.id + '.title') }}</h2>
          <p>{{ t('edith.' + q.id + '.text') }}</p>
          <a :href="link('/work/' + q.project.slug) + q.section">{{ q.project.name }} →</a>
        </section>
      </div>
    </section>
    <section v-else class="copy">
      <p class="label"><VoiceMark />{{ t('edith.label') }}</p>
      <div aria-live="polite" aria-atomic="true">
        <h1 ref="heading" tabindex="-1">{{ t('edith.' + active.id + '.title') }}</h1>
        <p class="prose">{{ t('edith.' + active.id + '.text') }}</p>
      </div>
      <nav class="lenses" :aria-label="t('edith.select')">
        <NuxtLink
          v-for="item in topics"
          :key="item.id"
          :to="link('/') + item.hash"
          :class="{ current: active.id === item.id }"
          :aria-current="active.id === item.id ? 'location' : undefined"
          >{{ t('edith.' + item.id + '.name') }}</NuxtLink
        >
      </nav>
      <div class="tools">
        <NuxtLink :to="link('/work/' + active.project.slug) + active.section"
          >{{ active.project.name }} <Arrow
        /></NuxtLink>
        <NuxtLink :to="link('/')" class="quiet"><Arrow direction="back" />{{ t('edith.back') }}</NuxtLink>
      </div>
    </section>
    <div ref="stage" class="art" @click.capture="rememberTrigger">
      <NuxtLink
        :aria-current="undefined"
        :to="link('/') + (portrait ? '' : '#edith')"
        :aria-label="portrait ? t('edith.back') : t('home.art')"
      >
        <ArtThread :portrait="portrait" />
      </NuxtLink>
    </div>
  </div>
</template>
