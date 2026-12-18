<script setup lang="ts">
import { contact, contactViews, origin, workPath, type ContactView } from '#shared/site'

const { t, link } = usePortfolio()
usePortfolioPage('contact')
const { fragment, ready } = useFragment()
const router = useRouter()
const mode = computed(() => contactViews.find((view) => fragment.value === '#' + view) ?? 'email')
const controls = ref<HTMLElement>()
const profiles = [
  { name: 'LinkedIn', href: contact.linkedin },
  { name: 'GitHub', href: contact.github },
  { name: 'X', href: contact.twitter },
]

const values = computed(() => ({
  email: contact.email,
  name: contact.first + ' ' + contact.last,
  role: t('contact.role'),
  socials: contact.handle,
  website: contact.website,
}))

function select(view: ContactView) {
  if (view !== mode.value) router.push({ hash: view === 'email' ? '' : '#' + view })
}

function focusView(view: ContactView) {
  select(view)
  controls.value
    ?.querySelector<HTMLButtonElement>('[data-view="' + view + '"]')
    ?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="contact-page" @keydown.esc="focusView('email')">
    <h1>{{ t('contact.title') }} · {{ values.name }}</h1>

    <div class="identity" :data-mode="mode">
      <ContactLettering :mode="mode" :value="values[mode]" :interactive="ready" @role="focusView('role')" />
      <div :key="mode" class="destinations">
        <div v-if="mode === 'email' || mode === 'socials'" class="accounts">
          <div v-if="mode === 'email'" class="handle"><span>@</span>{{ contact.handle.slice(1) }}</div>
          <div class="social-links">
            <a
              v-for="profile in profiles"
              :key="profile.name"
              :href="profile.href"
              :aria-label="profile.name === 'X' ? 'X (Twitter)' : undefined"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ profile.name }} <Arrow direction="external" />
            </a>
          </div>
        </div>
        <a v-if="mode === 'email'" class="domain" :href="origin">
          <span>{{ t('contact.website') }} <Arrow direction="external" /></span>
          <small>{{ contact.website }}</small>
        </a>
        <a v-if="mode === 'name'" :href="'mailto:' + contact.email"
          >{{ contact.email }} <Arrow direction="external"
        /></a>
        <NuxtLink v-if="mode === 'role'" :to="link(workPath)">{{ t('home.work') }} <Arrow /></NuxtLink>
        <a v-if="mode === 'website'" :href="origin"
          >{{ t('contact.visit') }} <Arrow direction="external"
        /></a>
      </div>
    </div>

    <div v-if="ready" class="contact-controls">
      <div ref="controls" role="group" :aria-label="t('contact.switcher')">
        <button
          v-for="view in contactViews"
          :key="view"
          :data-view="view"
          type="button"
          :aria-pressed="mode === view"
          @click="select(view)"
        >
          {{ t('contact.views.' + view) }}
        </button>
      </div>
      <ContactCopy :key="mode" :value="values[mode]" :label="t('contact.copy.' + mode)" />
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  --controls-height: clamp(4.1rem, 10.9cqw, 5.7rem);
  width: min(100%, 68rem);
  min-width: 0;
  container-type: inline-size;
  align-self: center;
  margin: clamp(1rem, 3svh, 2.75rem) auto;
  font-weight: 500;
}
h1 {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
}
.contact-controls,
.contact-controls [role='group'],
.destinations,
.social-links,
.domain span {
  display: flex;
  align-items: center;
}
.identity {
  --rule: color-mix(in srgb, var(--terra) 72%, var(--paper));
  --center: 40%;
  --address-size: 14.25cqw;
  --line-height: clamp(1.45rem, 4.7cqw, 2.55rem);
  position: relative;
  height: clamp(16rem, 43cqw, 29rem);
}
.destinations {
  position: absolute;
  inset-inline: 0;
  top: calc(var(--center) + var(--address-size) * 0.62 + var(--line-height));
  justify-content: center;
  font-size: clamp(1rem, 2.7cqw, 1.45rem);
}
.destinations:not(:has(.domain)) {
  animation: enter 0.38s var(--ease);
}
.destinations .arrow,
.handle span {
  color: var(--terra);
}
[data-mode='email'] .destinations {
  top: calc(var(--center) + var(--address-size) * 0.5 + var(--line-height) + 0.5rem);
  display: grid;
  grid-template-columns: 52% 35%;
  justify-content: start;
  align-items: start;
  justify-items: center;
  font-size: clamp(0.92rem, 2.77cqw, 1.45rem);
  letter-spacing: -0.045em;
}
.accounts,
.domain {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}
.handle,
.domain span {
  font-weight: 550;
  line-height: 1.2;
}
.domain span {
  gap: 0.24em;
}
.domain .arrow {
  height: 0.86em;
  width: 0.86em;
}
.social-links {
  gap: 4.6cqw;
}
.social-links a {
  gap: 0.16em;
  min-width: 2.75rem;
}
.social-links .arrow {
  height: 0.84em;
  width: 0.84em;
}
[data-mode='email'] .social-links,
.domain small {
  font-size: clamp(0.8rem, 1.93cqw, 1rem);
  color: var(--quiet);
  font-weight: 450;
  letter-spacing: -0.02em;
  gap: 1.9cqw;
  white-space: nowrap;
}
[data-mode='email'] .social-links a {
  min-width: 1.65rem;
}
[data-mode='email'] .social-links .arrow {
  color: inherit;
}
.domain small {
  display: flex;
  align-items: center;
  min-height: 44px;
}
.domain:hover small {
  color: var(--terra);
}
.contact-controls {
  position: relative;
  margin-inline: 7%;
  justify-content: space-between;
  border-top: 1px solid var(--hair);
  min-height: var(--controls-height);
  font-size: clamp(0.875rem, 2.15cqw, 1.125rem);
}
@media (scripting: enabled) {
  .identity:last-child {
    margin-bottom: var(--controls-height);
  }
}
.contact-controls [role='group'] {
  gap: clamp(0.75rem, 3.6cqw, 2rem);
}
.contact-controls button {
  position: relative;
  border: 0;
  background: none;
  padding: 0;
  min-height: 44px;
  color: var(--quiet);
  font: inherit;
  letter-spacing: -0.022em;
  cursor: pointer;
}
.contact-controls button[aria-pressed='true'] {
  font-weight: 600;
  color: var(--ink);
}
.contact-controls button[aria-pressed='true']::after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 2px;
  content: '';
  background: var(--terra);
}
.contact-controls button:hover {
  color: var(--terra);
}
@container (max-width:34rem) {
  .contact-controls [role='group'] {
    gap: 3.2cqw;
  }
  .contact-controls {
    margin-inline: 0;
    font-size: clamp(0.875rem, 4cqw, 1rem);
  }
  [data-mode='email'] .social-links .arrow {
    display: none;
  }
  [data-mode='email'] .social-links {
    gap: 2.3cqw;
  }
  [data-mode='email'] .social-links a {
    min-width: 1.5rem;
  }
  .domain small {
    min-height: 38px;
  }
}
@container (max-width:20rem) {
  .contact-controls {
    font-size: 0.8125rem;
  }
  .contact-controls [role='group'] {
    gap: 2.6cqw;
  }
  [data-mode='email'] .social-links {
    font-size: 0.75rem;
  }
}
</style>
