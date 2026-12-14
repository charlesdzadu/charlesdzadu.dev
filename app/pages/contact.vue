<script setup lang="ts">
import { contact } from '#shared/site'
const { t, link } = usePortfolio()
usePortfolioPage('contact')
</script>
<template>
  <div class="spread contact">
    <section class="copy">
      <p class="label">{{ t('about.label') }}</p>
      <h1>{{ t('contact.title') }}<span>.</span></h1>
      <p class="prose">{{ t('contact.description') }}</p>
      <a class="mail" :href="'mailto:' + contact.email">{{ contact.email }} <Arrow direction="external" /></a>
      <div class="tools">
        <a :href="contact.github" target="_blank" rel="noopener noreferrer"
          >GitHub <Arrow direction="external"
        /></a>
        <a :href="contact.linkedin" target="_blank" rel="noopener noreferrer"
          >LinkedIn <Arrow direction="external"
        /></a>
        <NuxtLink :to="link('/')" class="quiet"><Arrow direction="back" />{{ t('nav.home') }}</NuxtLink>
      </div>
    </section>
    <div class="art">
      <NuxtLink :to="link('/') + '#edith'" :aria-label="t('home.ask')"><ArtThread /></NuxtLink>
    </div>
  </div>
</template>
