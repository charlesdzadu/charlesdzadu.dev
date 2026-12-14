<script setup lang="ts">
import type { NuxtError } from '#app'
import en from '../i18n/locales/en.json'
import fr from '../i18n/locales/fr.json'

const props = defineProps<{ error: NuxtError }>()
const french = /^\/fr(?:\/|$)/.test(useRoute().path)
const copy = (french ? fr : en).error
const title = props.error.statusCode === 404 ? copy.title : copy.other
useSeoMeta({ title, robots: 'noindex' })
useHead({ htmlAttrs: { lang: french ? 'fr' : 'en' } })
</script>
<template>
  <main class="site error-page">
    <span class="wordmark">dzadu<span>.</span></span>
    <p class="label">{{ error.statusCode }}</p>
    <h1>{{ title }}<span>.</span></h1>
    <a :href="french ? '/fr' : '/'"><Arrow direction="back" />{{ copy.back }}</a>
  </main>
</template>
