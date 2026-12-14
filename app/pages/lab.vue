<script setup lang="ts">
const { t, link } = usePortfolio()
usePortfolioPage('lab')
</script>
<template>
  <div class="spread lab">
    <section class="copy">
      <p class="label">{{ t('lab.label') }}</p>
      <h1>Edith <em>&amp; Proofset</em><span>.</span></h1>
      <p class="prose">{{ t('lab.description') }}</p>
      <p class="caption">{{ t('lab.proof') }}</p>
      <details class="experiment">
        <summary>{{ t('lab.experiment') }} <span aria-hidden="true">+</span></summary>
        <p class="prose">{{ t('lab.result') }}</p>
        <p class="caption">{{ t('lab.limit') }}</p>
      </details>
      <div class="tools">
        <NuxtLink :to="link('/') + '#edith'" class="voice"><VoiceMark />{{ t('lab.preview') }}</NuxtLink>
        <NuxtLink :to="link('/')" class="quiet"><Arrow direction="back" />{{ t('nav.home') }}</NuxtLink>
      </div>
    </section>
    <div class="art">
      <NuxtLink :to="link('/') + '#edith'" :aria-label="t('home.ask')"><ArtThread /></NuxtLink>
    </div>
  </div>
</template>
