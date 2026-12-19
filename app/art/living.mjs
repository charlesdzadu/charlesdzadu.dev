import { SIZE } from '#shared/art/fil/geometry.mjs'
import { decode } from '#shared/art/fil/decode.mjs'
import { transport } from '#shared/art/fil/morph.mjs'
import { closest, grip, signals, livingScene, launchAt } from '#shared/art/fil/motion.mjs'
import { renderLife } from '#shared/art/fil/render.mjs'

const within = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))
const approach = (v, target, dt, k) => v + (target - v) * (1 - Math.exp(-k * dt))
const reactions = ['rest', 'listen', 'think', 'talk']

// La première portion du geste ne sert qu'à mettre les fils sous tension.
// La distance au point saisi pilote la suite, dans toutes les directions.
export function distanceToPose(distance) {
  const a = within((distance - 48) / 495)
  return a * (0.38 + 0.62 * a * (3 - 2 * a))
}

// Keep the draw loop outside Vue. The page owns the URL, text and keyboard navigation.
// An interruption only changes direction. A drag is committed to history on release.
export async function mountThread(art, payload, options) {
  const { signal, interactive, onDestination, inspect, sample } = options
  const ctx = art.getContext('2d', { alpha: false })
  if (!ctx) throw Error('Canvas unavailable')
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  const targets = await decode(payload, signal)
  const mode = () => (art.clientWidth < 510 ? 'mobile' : 'desktop')
  let variant = mode(),
    life = await livingScene(targets, payload[variant], signal)
  signal.throwIfAborted()
  let destination = Number(options.portrait())
  const clock = transport(destination)
  let dimension = 0,
    theme,
    frameId = 0,
    last = 0,
    live = true,
    disposed = false,
    elapsed = 0,
    paused = false
  let idleAt = 10,
    switching = false
  let choice = 'rest',
    levels = { listen: 0, think: 0, talk: 0 },
    press = null,
    hand = null,
    releaseAt = -1
  let pick = null,
    heat = 0,
    until = -1,
    flash = null,
    lastProbe = 0,
    ignoreHoverUntil = 0
  let aimX = 0,
    aimY = 0,
    lookX = 0,
    lookY = 0,
    leaveAt = 0,
    inspected = 0
  let probe = null,
    hover = false,
    dirty = true
  const mouse = { x: 620, y: 620, tx: 620, ty: 620, energy: 0, dx: 0, dy: 0, radius: 167 }
  const reduced = () => media.matches

  function on(target, event, handler, opts = {}) {
    target.addEventListener(event, handler, { ...opts, signal })
  }
  const invalidate = (duration = 7) => {
    idleAt = elapsed + duration
    dirty = true
    request()
  }
  function cancelFrame() {
    if (frameId) cancelAnimationFrame(frameId)
    frameId = 0
    last = 0
    clock.hold()
  }
  function request() {
    if (!frameId && live && !disposed && !document.hidden) frameId = requestAnimationFrame(frame)
  }

  function updateLabel() {
    const active = pick && heat > 0.14 ? life.wires[pick.id - 1] : null
    if (active?.id !== inspected) {
      inspected = active?.id
      inspect(active?.id ?? 0, active?.zone ?? '')
    }
    if (!active || !sample) return
    const path = active.xy
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity
    for (let j = 0; j < path.length; j += 2) {
      x0 = Math.min(x0, path[j])
      y0 = Math.min(y0, path[j + 1])
      x1 = Math.max(x1, path[j])
      y1 = Math.max(y1, path[j + 1])
    }
    const zoom = Math.min(91 / Math.max(1, x1 - x0), 30 / Math.max(1, y1 - y0))
    const ox = 50 - ((x1 + x0) * zoom) / 2,
      oy = 19 - ((y1 + y0) * zoom) / 2
    let d = ''
    for (let i = 0; i < path.length; i += 2) {
      d +=
        (i === 0 ? 'M' : i % 6 === 2 ? 'C' : ' ') +
        (ox + path[i] * zoom).toFixed(2) +
        ' ' +
        (oy + path[i + 1] * zoom).toFixed(2)
    }
    sample.setAttribute('d', d)
  }
  // Preserve the previous canvas until the new density has been prepared.
  async function resize() {
    if (disposed || !art.clientWidth) return
    dimension = art.getBoundingClientRect().width
    const px = Math.round(Math.min(870, dimension * Math.min(2.5, Math.max(2, window.devicePixelRatio || 1))))
    const style = getComputedStyle(art)
    theme = { ink: style.color, paper: style.backgroundColor, ratio: px / dimension }
    if (art.width !== px || art.height !== px) art.width = art.height = px
    drawNow()
    invalidate()
    if (switching || mode() === variant) return
    switching = true
    const next = mode()
    try {
      const prepared = await livingScene(targets, payload[next], signal)
      if (!disposed && next === mode()) {
        if (press) abort()
        life = prepared
        variant = next
        pick = hand = probe = null
        heat = 0
        drawNow()
      }
    } catch (error) {
      if (!signal.aborted) options.onFailure(error)
    } finally {
      switching = false
    }
  }
  function drawNow() {
    if (!life || !dimension) return
    if (hand) hand.age = elapsed - hand.begin
    const input = {
      t: clock.progress,
      signals: signals(elapsed, levels, reduced()),
      lookX,
      lookY,
      hand,
      selection: pick,
      emphasis: heat,
      mouse: reduced() ? null : mouse,
      reduced: reduced(),
      ripple: flash && !reduced() ? { ...flash, age: elapsed - flash.at } : null,
    }
    renderLife(ctx, life, input, theme)
    if (interactive) updateLabel()
    const step = String(Math.round(1000 * clock.progress))
    if (art.dataset.progress !== step) art.dataset.progress = step
    dirty = false
    // Never park the idle portrait with its eyes closed.
    if (input.signals.blink && clock.progress === 1) idleAt = Math.max(idleAt, elapsed + 0.23)
  }
  function frame(now) {
    frameId = 0
    if (disposed || !live || document.hidden) return
    const active =
      press ||
      clock.direction ||
      hand ||
      elapsed < until + 0.3 ||
      mouse.energy > 0.02 ||
      flash ||
      elapsed < leaveAt
    if (!active && !dirty && last && now - last < 31) {
      request()
      return
    }
    const dt = last ? Math.min(0.055, Math.max(0.001, (now - last) / 1000)) : 1 / 60
    last = now
    if (!paused && !reduced()) {
      elapsed += dt
      if (!press && clock.direction) {
        clock.tick(now)
        if (!clock.direction) {
          if (pick) until = elapsed + 0.1
          idleAt = elapsed + 8
        }
      }
      if (!press && hand) {
        const age = elapsed - releaseAt
        hand.amount = (1 + age * 19) * Math.exp(-age * 19)
        if (age > 0.47) hand = null
      }
      if (flash && elapsed - flash.at > 1.02) flash = null
      const keep = press || elapsed < until
      heat = approach(heat, keep && pick ? 1 : 0, dt, keep ? 22 : 8)
      if (!keep && heat < 0.005) {
        heat = 0
        pick = null
      }
      const moving = press || elapsed < leaveAt
      lookX = approach(lookX, moving ? aimX : 0, dt, moving ? 11 : 2.2)
      lookY = approach(lookY, moving ? aimY : 0, dt, moving ? 11 : 2.2)
      mouse.energy = approach(mouse.energy, hover && moving && !press && !clock.direction ? 1 : 0, dt, 11)
      const oldX = mouse.x,
        oldY = mouse.y
      mouse.x = approach(mouse.x, mouse.tx, dt, 25)
      mouse.y = approach(mouse.y, mouse.ty, dt, 25)
      mouse.dx = approach(mouse.dx, within(((mouse.x - oldX) / dt) * 0.036, -85, 85), dt, 13)
      mouse.dy = approach(mouse.dy, within(((mouse.y - oldY) / dt) * 0.036, -85, 85), dt, 13)
      for (const name of reactions.slice(1))
        levels[name] = approach(levels[name], choice === name ? 1 : 0, dt, 6.3)
    }
    drawNow()
    if (!paused && !reduced() && (active || elapsed < idleAt || choice !== 'rest')) request()
    else last = 0
  }
  function pulse(p) {
    flash = { x: p.x, y: p.y, at: elapsed }
  }

  function show(visible) {
    destination = Number(visible)
    if (press) abort()
    if (!visible) choice = 'rest'
    if (reduced() || paused || clock.progress === destination) {
      clock.seek(destination)
      hand = null
      pick = null
      heat = 0
    } else if (clock.direction !== Math.sign(destination - clock.progress)) {
      clock.play(destination ? 1 : -1)
    }
    if (pick) until = elapsed + Math.abs(destination - clock.progress) * 1.55 + 0.55
    invalidate()
  }
  function react(value) {
    if (!reactions.includes(value)) return
    choice = value
    if (!reduced() && !paused && value !== 'rest') pulse({ x: 497, y: value === 'talk' ? 755 : 518 })
    invalidate()
  }
  function pause(value) {
    if (press) abort()
    paused = value
    cancelFrame()
    if (paused) {
      hover = false
      hand = pick = flash = null
      heat = 0
      mouse.energy = 0
    }
    invalidate()
  }
  let suppress = false
  function relative(e) {
    const rect = art.getBoundingClientRect()
    return {
      x: (SIZE * (e.clientX - rect.left)) / rect.width,
      y: (SIZE * (e.clientY - rect.top)) / rect.height,
    }
  }
  function aim(p) {
    aimX = within((p.x - 460) / 490, -1, 1)
    aimY = within((p.y - 543) / 525, -1, 1)
    leaveAt = elapsed + 1.85
  }
  function follow(e) {
    if (press || reduced() || paused || e.pointerType === 'touch' || !life) return
    const p = relative(e)
    aim(p)
    hover = p.x >= 0 && p.x <= SIZE && p.y >= 0 && p.y <= SIZE
    if (hover || destination) invalidate()
    else leaveAt = elapsed
    if (!hover) {
      until = Math.min(until, elapsed + 0.16)
      return
    }
    if (mouse.energy < 0.02) {
      mouse.x = p.x
      mouse.y = p.y
    }
    mouse.tx = p.x
    mouse.ty = p.y
    if (!interactive || e.timeStamp < ignoreHoverUntil || clock.direction || hand) return
    if (pick && probe) {
      const delta = Math.hypot(p.x - probe.x, p.y - probe.y)
      if (delta < 9 || (e.timeStamp - lastProbe < 85 && delta < 32)) return
    }
    lastProbe = e.timeStamp
    const nearest = closest(life, p.x, p.y, 28)
    if (nearest) {
      pick = nearest
      probe = p
      until = elapsed + 1.6
    }
  }
  function down(e) {
    suppress = false
    if (!life || !e.isPrimary || press || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
      return
    const p = relative(e)
    art.setPointerCapture(e.pointerId)
    hover = false
    const at = clock.progress
    const dest = clock.direction ? Number(clock.direction < 0) : Number(at < 0.5)
    press = {
      p,
      id: e.pointerId,
      at,
      dest,
      downAt: e.timeStamp,
      moved: false,
      was: clock.direction,
      fraction: 0,
    }
    clock.seek(at)
    // Attraper le fil déjà soulevé, y compris lorsque le volume bouge au repos.
    if (!pick || !probe || e.pointerType === 'touch' || Math.hypot(p.x - probe.x, p.y - probe.y) > 39) {
      pick = closest(life, p.x, p.y, 48) || closest(life, p.x, p.y, SIZE)
    }
    probe = null
    heat = pick ? 1 : 0
    hand = pick && !reduced() ? grip(life, pick) : null
    if (hand) {
      hand.begin = elapsed
      if (Math.hypot(p.x - hand.start.x, p.y - hand.start.y) < 64) {
        hand.start.x = within(p.x, 15, SIZE - 15)
        hand.start.y = within(p.y, 15, SIZE - 15)
      }
      hand.x = hand.start.x
      hand.y = hand.start.y
    }
    pulse(p)
    aim(p)
    launchAt(life, p, at)
    art.dataset.held = 'true'
    invalidate()
  }
  function drag(e) {
    if (!press || press.id !== e.pointerId) return
    const p = relative(e),
      dx = p.x - press.p.x,
      dy = p.y - press.p.y
    const length = Math.hypot(dx, dy)
    if ((length * dimension) / SIZE > 6) press.moved = true
    if (press.moved) {
      const f = distanceToPose(length)
      clock.seek(press.at + (press.dest - press.at) * f)
      press.fraction = f
      if (hand) {
        hand.x = within(hand.start.x + dx, 15, SIZE - 15)
        hand.y = within(hand.start.y + dy, 15, SIZE - 15)
      }
    }
    aim(p)
    invalidate()
  }
  function unlock() {
    const lastPress = press
    press = null
    if (art.hasPointerCapture(lastPress.id)) art.releasePointerCapture(lastPress.id)
    delete art.dataset.held
    releaseAt = elapsed
    return lastPress
  }
  function up(e) {
    if (!press || press.id !== e.pointerId) return
    drag(e)
    const p = relative(e)
    const g = unlock()
    ignoreHoverUntil = e.timeStamp + 300
    if (!g.moved) {
      hand = null
      if (e.timeStamp - g.downAt > 390 && !g.was && !paused && !reduced()) {
        pulse(p)
        until = elapsed + 0.66
        suppress = true
        invalidate()
        return
      }
    } else pulse(p)
    const dest = !g.moved || g.fraction >= 0.42 ? g.dest : g.at > 0.5 ? 1 : 0
    // A short tap follows the real NuxtLink. Never follow its synthetic click after a drag.
    suppress = g.moved
    if (!g.moved) {
      // A simple tap opens Edith without keeping a selection on top of the eyes.
      pick = null
      heat = 0
      if (g.was) clock.play(g.was)
      invalidate()
      return
    }
    if (dest !== destination) onDestination(Boolean(dest))
    show(Boolean(dest))
  }
  function abort(e) {
    if (!press || (e && e.pointerId !== undefined && press.id !== e.pointerId)) return
    const g = unlock()
    hand = null
    pick = null
    heat = 0
    flash = null
    clock.seek(g.at)
    if (g.was && !paused && !reduced()) clock.play(g.was)
    suppress = true
    invalidate()
  }

  function consumeClick(event) {
    if (!suppress || event.detail === 0) return false
    suppress = false
    return true
  }
  if (interactive) {
    on(art, 'pointerdown', down)
    on(art, 'pointermove', drag)
    on(art, 'pointerup', up)
    on(art, 'pointercancel', abort)
    on(art, 'lostpointercapture', abort)

    on(window, 'blur', abort)
    on(art, 'contextmenu', (e) => {
      if (press) e.preventDefault()
    })
    on(art, 'dragstart', (e) => e.preventDefault())
  }
  on(window, 'pointermove', follow, { passive: true })
  on(art, 'pointerleave', () => {
    hover = false
  })
  on(document, 'visibilitychange', () => {
    if (document.hidden) {
      abort()
      cancelFrame()
    } else invalidate()
  })
  on(media, 'change', () => {
    if (press) abort()
    if (reduced()) {
      clock.seek(destination)
      pick = hand = flash = null
      heat = 0
      mouse.energy = 0
      levels = { listen: 0, think: 0, talk: 0 }
    }
    options.onMotion(reduced())
    invalidate()
  })
  options.onMotion(reduced())
  const size = new ResizeObserver(() => void resize())
  const view = new IntersectionObserver(([entry]) => {
    live = entry.isIntersecting
    if (live) invalidate()
    else {
      abort()
      cancelFrame()
    }
  })
  signal.addEventListener(
    'abort',
    () => {
      disposed = true
      if (press) abort()
      cancelFrame()
      size.disconnect()
      view.disconnect()
    },
    { once: true },
  )
  size.observe(art)
  view.observe(art)
  await resize()
  return { show, react, pause, consumeClick }
}
