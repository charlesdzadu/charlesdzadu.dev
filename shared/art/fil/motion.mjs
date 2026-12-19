import { budget, pauseTask } from './budget.mjs'
// Les points, les identifiants et la correspondance des anneaux restent ceux des phases 1 à 3.
import { frame, TAU, SIZE } from './geometry.mjs'
import { createScene, pose } from './morph.mjs'

const { cos: co, sin: si, sqrt: rootOf } = Math
const unitary = (v) => Math.max(0, Math.min(1, v))
function ease4(x, a, b) {
  const u = unitary((x - a) / (b - a))
  return u * u * (3 - 2 * u)
}
function bell(x, y = 0) {
  const u = Math.max(0, 1 - x * x - y * y)
  return u * u
}

// Préparation unique des reliefs de la coupe 3D et des points de contrôle du portrait.
// Les deux iris sont délimités par les traits de la phase 1. Le reste du regard suit la paupière.
function prepareWire(w, cut, index) {
  const { A, B, center } = cut,
    determinant = A[0] * B[1] - A[1] * B[0]
  const angle = (TAU * w.ring) / index
  const tilt = 0.95 * angle + 0.13 * si(2 * angle)
  const field = new Float32Array((w.target.length / 2) * 8)
  const backdrop = w.id <= 160 || w.accent
  for (let k = 0, j = 0; k < w.target.length; k += 2, j += 8) {
    const dx = w.source[k] - center[0],
      dy = w.source[k + 1] - center[1]
    const u = (dx * B[1] - dy * B[0]) / determinant,
      v = (A[0] * dy - A[1] * dx) / determinant
    // Profondeur de l'ellipse dans le tube, avant projection en deux dimensions.
    const section =
      -(0.148 + 0.044 * si(2 * angle + 0.4)) * u * si(tilt) +
      (0.24 + 0.039 * co(3 * angle - 0.6)) * v * co(tilt)
    field[j] = SIZE * (0.09 * si(2 * angle - 0.8) + 0.66 * section)
    const x = w.target[k],
      y = w.target[k + 1]
    if (backdrop) {
      field[j + 1] = Math.max(0, 1 - ((x - 623) / 639) ** 2 - ((y - 580) / 720) ** 2)
      continue
    }
    const cx = x < 452 ? 342 : 574,
      cy = x < 452 ? 550 : 522
    const ex = x - cx,
      ey = y - cy + 0.142 * ex
    field[j + 1] =
      Math.sqrt(Math.max(0, 1 - ((x - 495) / 305) ** 2 - ((y - 530) / 444) ** 2)) +
      0.58 * bell((x - 449) / 121, (y - 625) / 166)
    const lid = (1 - ease4(Math.abs(ex), 36, 82)) * (1 - ease4(Math.abs(ey), 15, 51))
    field[j + 2] = lid * (6 - ey - 0.0013 * ex * ex)
    field[j + 3] = w.id >= 2588 && w.id <= 2644 ? 1 : 0
    field[j + 4] = bell(ex / 112, (ey + 50) / 41)
    const lipLine = 754 - (x - 480) * 0.157
    const opening = ease4(y - lipLine, -4, 25)
    const lips = bell((x - 483) / 145, (y - lipLine) / 98)
    field[j + 5] = lips * (-3 + 16 * opening) + 4 * bell((x - 506) / 292, (y - 856) / 181)
    field[j + 6] = lips * (x - 483) * -0.042
    field[j + 7] = bell((x - 486) / 231, (y - lipLine) / 100)
  }
  return {
    ...w,
    xy: new Float32Array(w.xy.length),
    field,
    backdrop,
    restStart: w.start,
    restStop: w.stop,
    delay: w.ring / index,
  }
}
export async function livingScene(targets, rows, signal) {
  const yieldIfBusy = budget(signal)
  const base = await createScene(targets, rows, signal),
    cuts = rows.map((_, i) => frame(i, rows.length))
  const wires = []
  for (const w of base.wires) {
    if (w.id % 64 === 0 && yieldIfBusy()) await pauseTask(signal)
    wires.push(prepareWire(w, cuts[w.ring], rows.length))
  }
  return {
    base,
    wires,
    count: rows.length,
    progress: -1,
    rings: rows.map((row) => row.slice(1).map(([id]) => Math.abs(id) - 1)),
  }
}

// Poussée des fils depuis la prise. L'ordre change avec la zone touchée.
// Ne modifier les temps qu'aux extrémités, pour que l'inversion reste continue.
export function launchAt(life, contact, t) {
  if (t !== 0 && t !== 1) return
  for (let i = 0; i < life.wires.length; i++) {
    const w = life.wires[i],
      b = life.base.wires[i],
      p = w.xy
    let shift = 0
    if (contact && !w.accent) {
      const k = Math.floor(p.length / 4) * 2
      const distance = Math.hypot(p[k] - contact.x, p[k + 1] - contact.y)
      const offset = unitary(distance / 720) - 0.55
      shift = (t === 0 ? 1 : -1) * 0.245 * offset
      shift = Math.min(0.995 - w.restStop, Math.max(0.005 - w.restStart, shift))
    }
    b.start = w.restStart + shift
    b.stop = w.restStop + shift
  }
  life.base.progress = -1
}

// Un clignement dure 205 ms. La fermeture est plus rapide que la réouverture.
function eyelids(s) {
  const t = s % 18.7
  let amount = 0
  for (const trigger of [2.75, 7.68, 8.02, 13.48, 17.1]) {
    const dt = t - trigger
    if (dt >= 0 && dt <= 0.205) amount = ease4(dt, 0, 0.072) * (1 - ease4(dt, 0.088, 0.205))
  }
  return amount
}
export function signals(time, levels = {}, reduced = false) {
  const s = reduced ? 0 : time
  const { listen = 0, think = 0, talk = 0 } = levels
  const breath = 0.76 * si(1.49 * s) + 0.24 * si(2.98 * s - 0.18)
  const speech = reduced
    ? 0
    : talk *
      (0.56 + 0.44 * si(4.4 * s + 0.5 * si(2 * s))) *
      (0.18 + 0.46 * (1 + si(19.8 * s + 0.62 * si(5 * s))) + 0.16 * (1 + si(33 * s)))
  const phase = s * 2.9
  return {
    s,
    listen,
    think,
    talk,
    breath: reduced ? 0 : breath,
    speech,
    blink: reduced ? 0 : eyelids(s),
    phase,
  }
}

// Le point d'accroche est une abscisse sur une Bézier précise et reste sur le
// même fil pendant toute la transformation, même quand les courbes se croisent.
export function pointOn(q, i, u) {
  const z = 1 - u,
    a = z * z * z,
    b = 3 * z * z * u,
    c = 3 * z * u * u,
    d = u * u * u
  return {
    x: a * q[i] + b * q[i + 2] + c * q[i + 4] + d * q[i + 6],
    y: a * q[i + 1] + b * q[i + 3] + c * q[i + 5] + d * q[i + 7],
  }
}
export function closest(life, x, y, radius = 32) {
  let record = radius * radius,
    pick = null
  for (const w of life.wires) {
    const q = w.xy
    for (let k = 0; k < q.length - 2; k += 6) {
      const ax = q[k],
        ay = q[k + 1],
        bx = q[k + 2],
        by = q[k + 3],
        cx = q[k + 4],
        cy = q[k + 5],
        dx = q[k + 6],
        dy = q[k + 7]
      if (
        x + radius < Math.min(ax, bx, cx, dx) ||
        x - radius > Math.max(ax, bx, cx, dx) ||
        y + radius < Math.min(ay, by, cy, dy) ||
        y - radius > Math.max(ay, by, cy, dy)
      )
        continue
      const samples = Math.min(
        42,
        Math.max(
          1,
          Math.ceil((Math.abs(dx - ax) + Math.abs(dy - ay) + Math.abs(cx - bx) + Math.abs(cy - by)) / 10),
        ),
      )
      let px = ax,
        py = ay
      for (let j = 1; j <= samples; j++) {
        const { x: tx, y: ty } = pointOn(q, k, j / samples)
        const vx = tx - px,
          vy = ty - py
        const f = unitary(((x - px) * vx + (y - py) * vy) / (vx * vx + vy * vy || 1))
        const dist = (x - px - f * vx) ** 2 + (y - py - f * vy) ** 2
        if (dist < record) {
          record = dist
          pick = { id: w.id, index: k, u: (j - 1 + f) / samples }
        }
        px = tx
        py = ty
      }
    }
  }
  return pick
}
export function grip(life, pick) {
  const w = life.wires[pick.id - 1],
    start = pointOn(w.xy, pick.index, pick.u)
  const affected = []
  for (const part of life.wires) {
    const p = part.xy
    const reach = part === w ? 153 : part.ring === w.ring ? 145 : 118
    let weights
    for (let k = 0; k < p.length; k += 2) {
      const f = bell((p[k] - start.x) / reach, (p[k + 1] - start.y) / reach)
      if (f > 0) {
        if (!weights) weights = new Float32Array(p.length / 2)
        weights[k / 2] = f
      }
    }
    if (part === w) {
      if (!weights) weights = new Float32Array(p.length / 2)
      for (let j = 0; j < 4; j++) weights[pick.index / 2 + j] = 1
    }
    if (weights) affected.push({ part, weights })
  }
  return { pick, start, affected, amount: 1, x: start.x, y: start.y }
}
function pull(life, g) {
  const w = life.wires[g.pick.id - 1]
  const point = pointOn(w.xy, g.pick.index, g.pick.u)
  const dx = (g.x - point.x) * g.amount,
    dy = (g.y - point.y) * g.amount
  const span = Math.hypot(dx, dy)
  const tension = 1 / (1 + span / 236)
  for (const { part, weights } of g.affected) {
    const p = part.xy
    const gain = part === w ? 1 : part.ring === w.ring ? 0.45 + 0.55 * tension : tension
    for (let k = 0; k < p.length; k += 2) {
      const f = weights[k / 2] * gain
      p[k] += dx * f
      p[k + 1] += dy * f
    }
  }
}

// La forme de repos n'est jamais écrasée. Chaque image repart des deux
// dessins approuvés et déplace leurs points et leurs tangentes dans le même repère.
export function animateLines(life, input) {
  const { t, mouse, hand, ripple, signals: env, reduced = false } = input
  const { s, breath, blink, speech, phase, listen, think } = env
  pose(life.base, t)
  life.progress = t
  const head = ease4(t, 0.43, 0.94),
    free = 1 - ease4(t, 0.04, 0.64)
  const gazeX = reduced ? 0 : input.lookX * 0.96 + think * (0.32 + 0.14 * si(0.91 * s))
  const gazeY = reduced ? 0 : input.lookY * 0.92 - think * 0.54
  const yaw = free * (0.088 * si(0.88 * s) + 0.12 * gazeX)
  const pitch = free * (0.047 * si(1.43 * s) + 0.084 * gazeY)
  const cy = co(yaw),
    sy = si(yaw),
    cp = co(pitch),
    sp = si(pitch)
  const roll = head * (0.017 * listen + (reduced ? 0 : 0.008 * si(0.73 * s) + 0.012 * gazeX))
  const dxHead = head * (6 * gazeX + 2 * breath),
    dyHead = head * (4 * breath + 6 * gazeY - 5 * listen)
  const open = 1 - blink
  const halo = ease4(t, 0.23, 0.94)
  // La vibration se propage de l'anneau pincé à ses voisins.
  const picked = hand ? life.wires[hand.pick.id - 1].delay : 0
  const tension = hand ? ease4(hand.age || 0, 0.055, 0.42) * hand.amount : 0
  const radius = mouse?.radius || 132
  const accel = mouse ? mouse.energy : 0
  const pulse = ripple && ripple.age < 1.02 ? ripple : null
  const wave = pulse ? pulse.age * 874 : 0
  const strength = pulse ? (1 - pulse.age / 1.02) ** 2 * 24 : 0
  for (let i = 0; i < life.wires.length; i++) {
    const w = life.wires[i],
      base = life.base.wires[i]
    w.blend = base.blend
    const coords = base.xy,
      q = w.xy,
      b = w.field
    const outer = w.backdrop
    const wavePhase = TAU * (w.id <= 50 ? w.id / 50 : w.id <= 98 ? (w.id - 50) / 48 : (w.id - 98) / 62)
    const around = TAU * w.delay
    const offset = Math.abs(w.delay - picked)
    const arcDistance = Math.min(offset, 1 - offset)
    const resonance = tension
      ? 13 * tension * si(12.4 * hand.age - 54 * arcDistance) * bell(arcDistance / 0.39)
      : 0
    const drift = free * (breath * 4.1 + si(around * 3 - 1.14 * s) * 4.2 + resonance)
    const swirl = free * (si(around * 2 + 0.95 * s) - si(around * 2)) * 4.6
    const voice =
      halo *
      (si(phase * 2.8 + wavePhase * 1.5) * speech * 19 +
        25 * think * si(wavePhase - phase) +
        11 * listen * si(phase + wavePhase * 0.85))
    const orbit = halo * (6 * breath + voice - 28 * listen + resonance)
    const driftX = halo * (9 * si(0.91 * s + wavePhase) + 3 * breath + resonance * 0.5)
    const driftY = halo * (8 * si(1.19 * s - wavePhase) + 3 * breath)
    for (let k = 0, j = 0; k < coords.length; k += 2, j += 8) {
      let x = coords[k],
        y = coords[k + 1]
      if (!reduced && free > 0) {
        const x0 = x - 622,
          y0 = y - 610
        const z = b[j]
        x = 622 + x0 * cy + sy * z + drift * (x0 / 380) - swirl * (y0 / 380)
        y = 610 + y0 * cp + sp * (z * cy - sy * x0) + drift * (y0 / 380) + swirl * (x0 / 380)
      }
      if (outer && halo > 0) {
        const r = b[j + 1]
        if (!reduced) {
          x += driftX + (orbit * (x - 495)) / 680 + 13 * gazeX * (0.23 + r)
          y += driftY + (orbit * (y - 580)) / 625 + 12 * gazeY * (0.25 + r)
        } else if (listen || think || env.talk) {
          x += (x - 495) * (-0.027 * listen + 0.017 * think)
          y += (y - 580) * (-0.027 * listen + 0.017 * env.talk)
        }
      } else if (!outer && head > 0) {
        const z = b[j + 1],
          x0 = x - 476,
          y0 = y - 555
        x += dxHead - y0 * roll + head * (15 * z * gazeX + b[j + 3] * 10.8 * gazeX * open + speech * b[j + 6])
        y +=
          dyHead +
          x0 * roll +
          head *
            (10 * z * gazeY +
              b[j + 2] * blink +
              b[j + 3] * (3.9 * gazeY - 1.32 * gazeX) * open -
              b[j + 4] * (4.6 * listen + 2.8 * think + speech * 2.5) +
              speech * b[j + 5] +
              0.75 * breath * b[j + 7])
      }
      if (accel > 0.002) {
        const vx = x - mouse.x,
          vy = y - mouse.y,
          d = (vx * vx + vy * vy) / (radius * radius)
        if (d < 1) {
          const power = accel * (1 - d) * (1 - d) * (outer ? 1 : 1 - 0.88 * head)
          x += power * (vx * 0.92 - vy * 0.59 + mouse.dx * 0.57)
          y += power * (vy * 0.92 + vx * 0.59 + mouse.dy * 0.57)
        }
      }
      if (pulse) {
        const vx = x - pulse.x,
          vy = y - pulse.y,
          dist = rootOf(vx * vx + vy * vy)
        const delta = (dist - wave) / 122
        if (delta > -1 && delta < 1) {
          const f = (bell(delta) * strength * (outer ? 1 : 1 - 0.73 * head)) / (dist + 16)
          x += vx * f
          y += vy * f
        }
      }
      // Garde une marge aux limites du papier quand le pointeur pousse vers le bord.
      if (x < 42) x = 42 - 34 * Math.tanh((42 - x) / 34)
      if (y < 42) y = 42 - 34 * Math.tanh((42 - y) / 34)
      if (x > SIZE - 42) x = SIZE - 42 + 34 * Math.tanh((x - SIZE + 42) / 34)
      if (y > SIZE - 42) y = SIZE - 42 + 34 * Math.tanh((y - SIZE + 42) / 34)
      q[k] = x
      q[k + 1] = y
    }
  }
  if (hand && !reduced) pull(life, hand)
}
