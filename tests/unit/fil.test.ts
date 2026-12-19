import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { decode } from '../../shared/art/fil/decode.mjs'
import {
  animateLines,
  closest,
  grip,
  launchAt,
  livingScene,
  pointOn,
  signals,
} from '../../shared/art/fil/motion.mjs'

const artwork = JSON.parse(readFileSync('public/art/fil-vivant.v1.json', 'utf8'))

describe('Fil vivant', () => {
  it('respects the motion preference and can cancel decoding on navigation', async () => {
    expect(signals(2.83).blink).toBe(1)
    expect(signals(2.83, {}, true)).toEqual(signals(0, {}, true))
    await expect(decode(artwork, AbortSignal.abort())).rejects.toMatchObject({ name: 'AbortError' })
  })

  it.each(['mobile', 'desktop'])(
    'keeps the same point under the pointer in both directions on %s',
    async (density) => {
      const scene = await livingScene(await decode(artwork, undefined), artwork[density], undefined)
      expect(scene.wires).toHaveLength(3601)
      function draw(t: number, overrides: Record<string, unknown> = {}) {
        animateLines(scene, { t, signals: signals(1.5), lookX: 0, lookY: 0, ...overrides })
      }
      for (const start of [0, 1]) {
        draw(start)
        const selected = closest(scene, 350, 460, 300)!
        const wire = scene.wires[selected.id - 1]!
        const original = wire.xy.slice()
        const hand = grip(scene, selected)
        Object.assign(hand, { x: 686, y: 338, age: 0.54 })
        launchAt(scene, hand.start, start)
        for (const progress of [0, 0.23, 0.48, 0.75, 1, 0.59, 0.14, 0]) {
          draw(start ? 1 - progress : progress, { hand })
          const point = pointOn(wire.xy, selected.index, selected.u)
          expect(point.x).toBeCloseTo(hand.x, 3)
          expect(point.y).toBeCloseTo(hand.y, 3)
          for (const w of scene.wires) {
            if (!w.xy.every(Number.isFinite)) throw new Error('Invalid coordinates on thread ' + w.id)
          }
        }
        draw(start)
        expect(wire.xy).toEqual(original)
      }
      const iris = scene.wires[2599]!
      const before = iris.xy[0]
      draw(1, { lookX: 1 })
      expect(Math.abs(iris.xy[0] - before)).toBeGreaterThan(6)
    },
  )
})
