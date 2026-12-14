<script setup lang="ts">
import { projects, views } from '#shared/site'

definePageMeta({
  validate: (route) => projects.some((item) => item.slug === route.params.slug),
})
const { t, link } = usePortfolio()
const route = useRoute()
const { ready, fragment } = useFragment()
const index = computed(() =>
  Math.max(
    0,
    projects.findIndex((item) => item.slug === route.params.slug),
  ),
)
const item = computed(() => projects[index.value]!)
const path = computed(() => link('/work/' + item.value.slug))
const section = computed(() =>
  Math.max(
    0,
    views.findIndex((name) => '#' + name === fragment.value),
  ),
)
const next = computed(
  () =>
    [
      { label: 'work.choices', to: path.value + '#engineering' },
      { label: 'work.role', to: path.value + '#role' },
      { label: 'work.next', to: link('/work/' + projects[(index.value + 1) % projects.length]!.slug) },
    ][section.value]!,
)
usePortfolioPage(() => item.value.id)
</script>
<template>
  <article class="spread work">
    <div class="copy">
      <p class="label">
        {{ String(index + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }} &nbsp; ·
        &nbsp; {{ t('work.' + item.id + '.type') }}
      </p>
      <h1>{{ item.name }}</h1>
      <p class="caption">{{ t('work.' + item.id + '.description') }}</p>
      <nav class="lenses" :aria-label="t('work.section')">
        <NuxtLink
          v-for="(view, i) in views"
          :key="view"
          :to="path + '#' + view"
          :class="{ current: i === section }"
          :aria-current="i === section ? 'location' : undefined"
          >{{ t('work.' + view) }}</NuxtLink
        >
      </nav>
      <div class="perspectives" aria-live="polite" aria-atomic="true">
        <section v-for="(view, i) in views" :id="view" :key="view" :hidden="ready && i !== section">
          <h2>{{ t('work.' + view) }}</h2>
          <p class="prose">{{ t('work.' + item.id + '.' + view) }}</p>
          <details v-if="item.id === 'edo' && view === 'engineering'" class="experiment permission-example">
            <summary>{{ t('work.edo.example') }} <span aria-hidden="true">+</span></summary>
            <p class="caption">{{ t('work.edo.scenario') }}</p>
          </details>
        </section>
      </div>
      <div class="tools">
        <NuxtLink :to="next.to">{{ t(next.label) }} <Arrow /></NuxtLink>
        <a :href="item.url" target="_blank" rel="noopener noreferrer" class="quiet"
          >{{ t('work.visit') }} <Arrow direction="external"
        /></a>
        <NuxtLink v-if="section === 2" :to="link('/contact')" class="quiet">{{ t('work.reach') }}</NuxtLink>
        <NuxtLink v-else :to="link('/')" class="quiet"
          ><Arrow direction="back" />{{ t('nav.home') }}</NuxtLink
        >
      </div>
    </div>
    <div class="art">
      <NuxtLink :to="next.to" :aria-label="item.name + ' · ' + t(next.label)">
        <ArtProject :key="item.slug" :index="index" :section="section" :slug="item.slug" />
      </NuxtLink>
    </div>
  </article>
</template>
