<script setup lang="ts">
import { workPath } from '#shared/site'
const { t, link } = usePortfolio()
const route = useRoute()
const links = { work: workPath, lab: '/lab', about: '/about', contact: '/contact' }
</script>
<template>
  <nav :aria-label="t('nav.main')">
    <NuxtLink
      v-for="(path, key) in links"
      :key="key"
      :to="link(path)"
      :class="{ selected: key === 'work' && route.path.includes('/work/') }"
    >
      {{ t('nav.' + key) }}
    </NuxtLink>
  </nav>
</template>
