import { languages, localPath, origin, pages, projects, type Language } from '#shared/site'

export function usePortfolio() {
  const { t, locale } = useI18n()
  const link = (path: string) => localPath(path, locale.value as Language)
  return { t, locale, link }
}

// URL fragments are only visible to the browser. Keep the first render identical to the HTML.
export function useFragment() {
  const route = useRoute()
  const ready = ref(false)
  onMounted(() => {
    ready.value = true
  })
  return { ready, fragment: computed(() => (ready.value ? route.hash : '')) }
}

export function usePortfolioPage(id: MaybeRefOrGetter<string>) {
  const { t, locale, link } = usePortfolio()
  const page = computed(() => pages.find((p) => p.id === toValue(id))!)
  const study = computed(() => page.value.path.startsWith('/work/'))
  const title = computed(() => {
    if (page.value.id === 'home') return t('home.title')
    const name = study.value
      ? projects.find((p) => p.id === page.value.id)!.name
      : t(page.value.id + '.title')
    return name + ' · Charles Dzadu'
  })
  const description = computed(() => t((study.value ? 'work.' : '') + page.value.id + '.description'))
  const image = computed(() => origin + '/images/share/' + page.value.id + '-' + locale.value + '.jpg')
  const url = computed(() => origin + link(page.value.path))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: 'Charles Dzadu',
    ogLocale: () => (locale.value === 'fr' ? 'fr_FR' : 'en_US'),
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: title,
    twitterCard: 'summary_large_image',
    twitterImage: image,
    twitterTitle: title,
    twitterDescription: description,
  })
  useHead(() => ({
    htmlAttrs: { lang: locale.value },
    link: [
      { rel: 'canonical', href: url.value },
      ...languages.map((lang) => ({
        rel: 'alternate' as const,
        hreflang: lang,
        href: origin + localPath(page.value.path, lang),
      })),
      { rel: 'alternate', hreflang: 'x-default', href: origin + page.value.path },
    ],
  }))
}
