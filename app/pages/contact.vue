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
  <div class="contact-page">
    <article class="contact-card" aria-labelledby="card-title" @keydown.esc="focusView('email')">
      <div class="card-heading">
        <div>
          <h1 id="card-title" class="wordmark" :aria-label="t('contact.title') + ' · ' + values.name">
            dzadu<span>.</span>
          </h1>
          <p>{{ t('contact.position') }}</p>
        </div>
        <div class="art stamp">
          <NuxtLink :to="link('/') + '#edith'" :aria-label="t('home.ask')"><ArtThread miniature /></NuxtLink>
        </div>
      </div>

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

      <div v-if="ready" class="card-controls">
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
    </article>
  </div>
</template>

<style scoped>
.contact-page {
  width: min(100%, clamp(39rem, 135svh - 24rem, 60rem));
  min-width: 0;
  container-type: inline-size;
  align-self: center;
  margin: clamp(1rem, 3svh, 2.75rem) auto;
}
.contact-card {
  --rule: color-mix(in srgb, var(--terra) 72%, var(--paper));
  --edge: 5.5cqw;
  --center: 44%;
  --address-size: 14.25cqw;
  --line-height: clamp(1.45rem, 4.7cqw, 2.55rem);
  color: var(--ink);
  background: color-mix(in srgb, var(--paper), white 17%);
  border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);
  box-shadow:
    0 1px 4px #19211d0a,
    0 9px 25px #19211d08;
  font-size: clamp(0.875rem, 2.1cqw, 1.125rem);
  font-weight: 500;
}
.card-heading,
.card-controls,
.card-controls [role='group'],
.destinations,
.social-links,
.domain span {
  display: flex;
  align-items: center;
}
.card-heading,
.card-controls {
  margin-inline: var(--edge);
  justify-content: space-between;
}
.card-heading {
  min-height: clamp(6rem, 16.6cqw, 9.5rem);
}
.card-heading .wordmark {
  margin: 0;
  font-size: clamp(1.5rem, 4.6cqw, 2.55rem);
}
.card-heading p {
  color: var(--quiet);
  font: 450 clamp(0.75rem, 1.96cqw, 1.05rem)/1.3 var(--sans);
  margin-top: 0.45em;
  text-wrap: balance;
}
.card-heading .stamp {
  flex: none;
  align-self: center;
  height: clamp(4rem, 13.6cqw, 7.5rem);
  aspect-ratio: 1;
  min-height: 0;
  margin: 0;
  order: 0;
}
.identity {
  position: relative;
  height: clamp(14rem, 45.7cqw, 26rem);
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
.card-controls {
  position: relative;
  border-top: 1px solid var(--hair);
  min-height: clamp(4.1rem, 10.9cqw, 5.7rem);
  font-size: clamp(0.875rem, 2.15cqw, 1.125rem);
}
@media (scripting: enabled) {
  .identity:last-child::after {
    content: '';
    position: absolute;
    left: var(--edge);
    right: var(--edge);
    top: 100%;
    border-top: 1px solid var(--hair);
  }
  .identity:last-child {
    margin-bottom: clamp(4.1rem, 10.9cqw, 5.7rem);
  }
}
.card-controls [role='group'] {
  gap: clamp(0.75rem, 3.6cqw, 2rem);
}
.card-controls button {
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
.card-controls button[aria-pressed='true'] {
  font-weight: 600;
  color: var(--ink);
}
.card-controls button[aria-pressed='true']::after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 2px;
  content: '';
  background: var(--terra);
}
.card-controls button:hover {
  color: var(--terra);
}
@container (max-width:34rem) {
  .contact-card {
    --center: 43%;
    --edge: 4.5cqw;
  }
  .card-controls [role='group'] {
    gap: 3.2cqw;
  }
  .card-controls {
    font-size: clamp(0.8125rem, 3.7cqw, 0.9375rem);
  }
  .card-heading p {
    max-width: 22ch;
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
  .card-controls {
    font-size: 0.75rem;
  }
  .card-controls [role='group'] {
    gap: 2.6cqw;
  }
  [data-mode='email'] .social-links {
    font-size: 0.75rem;
  }
}
</style>
