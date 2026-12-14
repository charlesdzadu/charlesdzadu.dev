import { expect, describe, it } from 'vitest'
import { existsSync } from 'node:fs'
import { languages, pages, projects, redirects, routes, topics, views } from '../../shared/site'
import { ease } from '../../shared/art/thread'
import en from '../../i18n/locales/en.json'
import fr from '../../i18n/locales/fr.json'

describe('Published portfolio', () => {
  it('has fourteen distinct pages and redirects with no chains', () => {
    expect(new Set(routes).size).toBe(14)
    for (const [from, to] of Object.entries(redirects)) {
      expect(routes).toContain(to)
      expect(routes).not.toContain(from)
    }
  })
  it('contains all page images and case illustrations', () => {
    for (const { id } of pages)
      for (const lang of languages)
        expect(existsSync('public/images/share/' + id + '-' + lang + '.jpg')).toBe(true)
    for (const { slug } of projects) expect(existsSync('public/images/' + slug + '.webp')).toBe(true)
  })
  it('keeps every guided answer and case perspective in both languages', () => {
    function paths(data: Record<string, unknown>): string[] {
      return Object.entries(data)
        .flatMap(([key, value]) => {
          if (typeof value === 'string') {
            expect(value.trim()).toBeTruthy()
            return [key]
          }
          return paths(value as Record<string, unknown>).map((path) => key + '.' + path)
        })
        .sort()
    }
    expect(paths(fr)).toEqual(paths(en))
    for (const messages of [en, fr]) {
      for (const { id } of projects)
        for (const view of views) expect(messages.work[id][view].length).toBeGreaterThan(50)
      for (const topic of topics) {
        expect(messages.edith[topic.id].text).toBeTruthy()
        expect(views).toContain(topic.section.slice(1))
        expect(projects).toContain(topic.project)
      }
    }
  })
  it('clamps the portrait reveal and keeps reversal continuous', () => {
    expect(ease(0.25, 0.75, 0)).toBe(0)
    expect(ease(0.25, 0.75, 0.5)).toBe(0.5)
    expect(ease(0.25, 0.75, 1)).toBe(1)
  })
})
