<script setup lang="ts">
import { contact } from '#shared/site'
const { t, link } = usePortfolio()
usePortfolioPage('about')
</script>
<template>
  <div class="spread about">
    <section class="copy">
      <p class="label">{{ t('about.label') }}</p>
      <h1>{{ t('about.title') }}<span>.</span></h1>
      <p class="prose">{{ t('about.description') }}</p>
      <p class="caption">{{ t('about.extra') }}</p>
      <div class="tools">
        <NuxtLink :to="link('/contact')">{{ t('about.cta') }} <Arrow /></NuxtLink>
        <a :href="contact.cv" target="_blank" rel="noopener noreferrer" class="quiet"
          >{{ t('about.cv') }} <Arrow direction="external"
        /></a>
        <NuxtLink :to="link('/')" class="quiet"><Arrow direction="back" />{{ t('nav.home') }}</NuxtLink>
      </div>
    </section>
    <div class="art">
      <NuxtLink :to="link('/') + '#edith'" :aria-label="t('home.ask')"><ArtThread portrait /></NuxtLink>
    </div>
  </div>
</template>
