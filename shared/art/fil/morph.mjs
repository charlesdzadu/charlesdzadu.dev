import { budget, pauseTask } from './budget.mjs'
// Fil continu. La position sur la piste est l'unique variable temporelle.
// Les deux extrémités et la torsion intermédiaire utilisent les mêmes points de contrôle.
import { SIZE, TAU, frame, preparePair, unpack } from './geometry.mjs'

export const DURATION = 1550
const limit = (x) => Math.min(1, Math.max(0, x))
function ramp(x, a, b) {
  const u = limit((x - a) / (b - a))
  return u * u * (3 - 2 * u)
}

// Une horloge interruptible. Un changement de sens repart de la position affichée.
export function transport(position = 0) {
  let progress = limit(position),
    direction = 0,
    previous = null
  return {
    get progress() {
      return progress
    },
    get direction() {
      return direction
    },
    seek(v) {
      progress = limit(v)
      direction = 0
      previous = null
    },
    play(sign) {
      direction = Math.sign(sign)
      previous = null
    },
    hold() {
      previous = null
    },
    tick(now, speed = 1) {
      if (!direction) return progress
      if (previous !== null)
        progress = limit(progress + (direction * Math.max(0, now - previous) * speed) / DURATION)
      previous = now
      if ((direction === 1 && progress === 1) || (direction === -1 && progress === 0)) direction = 0
      return progress
    },
  }
}

// Coordonnées de la coupe après torsion et recentrage. Le passage de base
// permet de transporter aussi les poignées de Bézier de chaque ellipse.
function spindle(i, n) {
  const base = frame(i, n),
    turn = frame(i, n, 2.37)
  const { A, B, center } = base
  const det = A[0] * B[1] - A[1] * B[0]
  if (Math.abs(det) < 1e-7) throw Error('Coupe dégénérée')
  const u = (i * TAU) / n
  const X = 534 + (turn.center[0] - 608) * 0.795 + 33 * Math.sin(2 * u + 0.5)
  const Y = 600 + (turn.center[1] - 614) * 1.04 - 21 * Math.cos(2 * u - 0.5)
  return ([x, y]) => {
    const v = ((x - center[0]) * B[1] - (y - center[1]) * B[0]) / det
    const w = ((y - center[1]) * A[0] - (x - center[0]) * A[1]) / det
    return [X + 0.79 * (v * turn.A[0] + w * turn.B[0]), Y + 1.04 * (v * turn.A[1] + w * turn.B[1])]
  }
}
// La vague suit les anneaux voisins. Un léger décalage horizontal laisse
// les arcs se détacher successivement. Le fil de couleur mène le geste.
function phases(pair, start, angle) {
  const accent = pair.zone === 'terre',
    loops = pair.id <= 160
  const k = Math.floor(start.length / 4) * 2
  const x = start[k]
  const wave = limit(
    0.5 + 0.446 * Math.cos(angle - 0.35) + 0.03 * Math.sin(angle * 2 - 0.3) + (0.04 * (x - 610)) / 550,
  )
  const center = accent ? 0.48 : 0.202 + 0.56 * wave
  const span = loops ? 0.378 : accent ? 0.92 : 0.336
  return [Math.max(0, center - span * 0.5), Math.min(1, center + span * 0.5)]
}
function compile(pair, guide, weight, angle) {
  // Un point initial puis trois points par cubique. Les deux côtés
  // d'une jointure partagent strictement la même paire de coordonnées.
  const length = 2 + 6 * pair.source.length
  const a = new Float32Array(length),
    b = new Float32Array(length),
    c = new Float32Array(length)
  const pens = []
  let offset = 0
  function store(from, to) {
    a.set(from, offset)
    b.set(guide(from), offset)
    c.set(to, offset)
    offset += 2
  }
  store(pair.source[0][0], pair.destination[0][0])
  let prev
  for (let j = 0; j < pair.source.length; j++) {
    const pen = pair.styles[j]
    if (pen !== prev) {
      pens.push({ start: offset - 2, stop: 0, width: pen.width, opacity: pen.opacity })
      prev = pen
    }
    for (let k = 1; k < 4; k++) store(pair.source[j][k], pair.destination[j][k])
    pens[pens.length - 1].stop = offset
  }
  // Avant de se poser, les hachures suivent une même torsion du portrait.
  const d = new Float32Array(length)
  for (let i = 0; i < length; i += 2) {
    const x = c[i] - 487,
      y = c[i + 1] - 563
    const r = Math.min(1, Math.hypot(x, y) / 650)
    const dir = -0.035 + 0.28 * r * r
    d[i] = 476 + 0.97 * (x * Math.cos(dir) - y * Math.sin(dir)) + 0.06 * y
    d[i + 1] = 537 + 0.89 * (x * Math.sin(dir) + y * Math.cos(dir))
  }
  const [start, stop] = phases(pair, a, angle)
  // L'extrémité la plus éloignée part la première. La limite garantit
  // que chaque point avance sans jamais rebrousser chemin sur son fil.
  const e = new Float32Array(length)
  let len = 0
  for (let i = 2; i < length; i += 2) len += Math.hypot(c[i] - c[i - 2], c[i + 1] - c[i - 1])
  let along = 0
  const n1 = Math.hypot(c[0] - b[0], c[1] - b[1])
  const n2 = Math.hypot(c[length - 2] - b[length - 2], c[length - 1] - b[length - 1])
  const shift = pair.zone === 'terre' ? 0 : Math.min(0.185, 17 / (n1 + n2 + 10)) * (n1 > n2 ? 1 : -1)
  for (let i = 0; i < length; i += 2) {
    if (i) along += Math.hypot(c[i] - c[i - 2], c[i + 1] - c[i - 1])
    e[i] = e[i + 1] = (1 - (2 * along) / len) * shift
  }
  const accent = pair.zone === 'terre'
  return {
    id: pair.id,
    ring: pair.ring,
    zone: pair.zone,
    source: a,
    coil: b,
    target: c,
    relief: d,
    lead: e,
    xy: new Float32Array(length),
    pens,
    start,
    stop,
    accent,
    width: weight * (accent ? 1.55 / 1.01 : 1),
    blend: 0,
  }
}
export async function createScene(targets, rows, signal) {
  const yieldIfBusy = budget(signal)
  if (![156, 78].includes(rows.length)) throw Error('Densité inconnue')
  const paths = unpack(rows)
  if (yieldIfBusy()) await pauseTask(signal)
  if (targets.length !== paths.length || targets.length !== 3601) throw Error('Nombre de fils incohérent')
  const guide = rows.map((row, i) => spindle(i, rows.length))
  const weight = rows.length === 156 ? 1.62 : 3.12
  const wires = []
  for (const [i, wire] of paths.entries()) {
    if (i % 64 === 0 && yieldIfBusy()) await pauseTask(signal)
    wires.push(
      compile(preparePair(targets[i], wire), guide[wire.index], weight, (TAU * wire.index) / rows.length),
    )
  }
  return { wires, count: rows.length, progress: -1 }
}
export function pose(scene, t) {
  t = limit(t)
  if (scene.progress === t) return
  scene.progress = t
  const twist = ramp(t, 0, 0.62),
    settle = ramp(t, 0.26, 1)
  for (const w of scene.wires) {
    const { source, coil, target, relief, lead, xy } = w
    const p = ramp(t, w.start, w.stop)
    w.blend = p

    if (t === 0) xy.set(source)
    else if (t === 1) xy.set(target)
    else
      for (let k = 0; k < xy.length; k++) {
        const q = p + 4 * p * (1 - p) * lead[k]
        xy[k] =
          (source[k] * (1 - twist) + coil[k] * twist) * (1 - q) +
          (relief[k] * (1 - settle) + target[k] * settle) * q
      }
  }
}
function penPath(ctx, xy, i, stop) {
  ctx.moveTo(xy[i], xy[i + 1])
  for (i += 2; i < stop; i += 6) ctx.bezierCurveTo(xy[i], xy[i + 1], xy[i + 2], xy[i + 3], xy[i + 4], xy[i + 5])
}

export function strokeLines(ctx, scene, { ink, paper }) {
  const size = ctx.canvas.width
  ctx.save()
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, size, size)
  ctx.scale(size / SIZE, size / SIZE)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = ink
  for (const { xy, blend, width, pens, accent, id } of scene.wires) {
    if (accent)
      ctx.strokeStyle =
        'rgb(' +
        Math.round(151 + 22 * blend) +
        ',' +
        Math.round(68 + 4 * blend) +
        ',' +
        Math.round(34 - blend) +
        ')'
    if (blend === 0) {
      ctx.globalAlpha = 1
      ctx.lineWidth = width
      ctx.beginPath()
      penPath(ctx, xy, 0, xy.length)
      ctx.stroke()
    } else {
      const pressure = 1 - (accent ? 0 : id <= 160 ? 0.56 : 0.42) * 4 * blend * (1 - blend)
      for (const pen of pens) {
        ctx.globalAlpha = 1 + (pen.opacity - 1) * blend
        ctx.lineWidth = (width + (pen.width - width) * blend) * pressure
        ctx.beginPath()
        penPath(ctx, xy, pen.start, pen.stop)
        ctx.stroke()
      }
    }
  }
  ctx.restore()
}
