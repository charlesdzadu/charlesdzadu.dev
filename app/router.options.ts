import type { RouterConfig } from '@nuxt/schema'

export default {
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path === from.path) return false
    return { top: 0, left: 0 }
  },
} satisfies RouterConfig
