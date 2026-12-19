export const SIZE = 1254
export const TAU = 2 * Math.PI
export const TURN = 2 ** 24
const { sin, cos, hypot, tan, min, max, abs } = Math
const add = (p, v, a) => [p[0] + v[0] * a, p[1] + v[1] * a]
const mix = (p, q, t) => add(p, [q[0] - p[0], q[1] - p[1]], t)
const distance = (p, q) => hypot(q[0] - p[0], q[1] - p[1])
export function frame(i, count, rotation = 0, width = SIZE, height = SIZE) {
  const u = (TAU * i) / count,
    c = cos(u),
    s = sin(u)
  const tilt = 0.95 * u + 0.36 * rotation + 0.13 * sin(2 * u)
  const a = cos(tilt),
    b = sin(tilt)
  const radius = 0.148 + 0.044 * sin(2 * u + 0.4),
    depth = 0.24 + 0.039 * cos(3 * u - 0.6)
  const spine = 0.332 + 0.066 * cos(3 * u + 0.78) + 0.017 * sin(2 * u)
  const phi = -0.41 + rotation * 0.07,
    unit = min(0.94 * width, height) * 0.84
  function project(x, y) {
    return [unit * (x * cos(phi) - y * sin(phi)), unit * (y * cos(phi) + x * sin(phi))]
  }
  const [dx, dy] = project(spine * c + 0.075 * sin(2 * u + 0.3), spine * s * 0.92 + 0.1 * c)
  return {
    center: [0.485 * width + dx, 0.49 * height + dy],
    A: project(radius * (a * c + 0.33 * b), radius * (0.92 * a * s - 0.63 * b)),
    B: project(depth * (b * c - 0.33 * a), depth * (0.92 * b * s + 0.63 * a)),
  }
}
function point({ center, A, B }, t) {
  return add(add(center, A, cos(t)), B, sin(t))
}
function tangent({ A, B }, t) {
  return [B[0] * cos(t) - A[0] * sin(t), B[1] * cos(t) - A[1] * sin(t)]
}
// Cubique qui respecte les deux positions et les deux tangentes.
function arc(ring, a, b) {
  const c = (4 / 3) * tan((b - a) / 4),
    p = point(ring, a),
    q = point(ring, b)
  return [p, add(p, tangent(ring, a), c), add(q, tangent(ring, b), -c), q]
}
function subdivide([a, b, c, d]) {
  const ab = mix(a, b, 0.5),
    bc = mix(b, c, 0.5),
    cd = mix(c, d, 0.5)
  const e = mix(ab, bc, 0.5),
    f = mix(bc, cd, 0.5),
    g = mix(e, f, 0.5)
  return [
    [a, ab, e, g],
    [g, f, cd, d],
  ]
}
export function lengthOf(c, tolerance = 0.015, depth = 0) {
  const chord = distance(c[0], c[3]),
    hull = distance(c[0], c[1]) + distance(c[1], c[2]) + distance(c[2], c[3])
  if (hull - chord <= tolerance || depth > 11) return (hull + chord) / 2
  const [a, b] = subdivide(c)
  return lengthOf(a, tolerance, depth + 1) + lengthOf(b, tolerance, depth + 1)
}
// Table d'abscisses curvilignes. Les anneaux vus de profil peuvent être très aplatis.
// On ne suppose donc jamais que des angles égaux donnent des longueurs égales.
function measure(ring, n = 1024) {
  const lut = new Float64Array(n + 1)
  let a = point(ring, 0)
  for (let i = 1; i <= n; i++) {
    const b = point(ring, (TAU * i) / n)
    lut[i] = lut[i - 1] + distance(a, b)
    a = b
  }
  const length = lut[n]
  function theta(turn) {
    const rev = Math.floor(turn),
      value = (turn - rev) * length
    let l = 0,
      h = n
    while (h - l > 1) {
      const j = (l + h) >> 1
      if (lut[j] <= value) l = j
      else h = j
    }
    return TAU * (rev + (l + (value - lut[l]) / (lut[h] - lut[l])) / n)
  }
  function fraction(angle) {
    const v = angle / TAU,
      rev = Math.floor(v),
      pos = (v - rev) * n,
      i = min(n - 1, Math.floor(pos))
    return rev + (lut[i] + (lut[i + 1] - lut[i]) * (pos - i)) / length
  }
  return { length, theta, fraction, ring }
}

// Le point de départ de la section k est le dernier point de la section k−1.
// Un entier signé fixe le sens du fil par rapport au parcours de l'anneau.
export function unpack(plan) {
  const rings = plan.map((row, i) => measure(frame(i, plan.length)))
  const wires = []
  plan.forEach(([start, ...parts], i) => {
    let begin = start
    for (const [signed, end] of parts) {
      const id = Math.abs(signed),
        flip = signed < 0
      if (wires[id - 1] || !id || !(end > begin)) throw Error('Partition incorrecte ' + signed)
      const a = (begin / TURN) * TAU,
        b = (end / TURN) * TAU
      wires[id - 1] = { id, index: i, ring: rings[i], a: flip ? b : a, b: flip ? a : b }
      begin = end
    }
    if (begin !== start + TURN) throw Error('Anneau ouvert ' + i)
  })
  return wires
}
// Égalisation exacte des commandes aux deux extrémités, pour la phase suivante.
// Une coupe sur le portrait utilise de Casteljau et conserve donc le tracé original.
// Ce module calcule uniquement les deux géométries fixes.
export function preparePair(target, wire) {
  if (target.id !== wire.id) throw Error('Identifiants incompatibles')
  const { a, b, ring } = wire,
    begin = ring.fraction(a),
    end = ring.fraction(b)
  const source = [],
    destination = [],
    styles = []
  function append(c, p, q, A, B, style, depth) {
    if (abs(B - A) > TAU / 16 && depth < 16) {
      const [left, right] = subdivide(c),
        l = lengthOf(left),
        r = lengthOf(right)
      const mid = p + ((q - p) * l) / (l + r),
        t = ring.theta(mid)
      append(left, p, mid, A, t, style, depth + 1)
      append(right, mid, q, t, B, style, depth + 1)
    } else {
      source.push(arc(ring.ring, A, B))
      destination.push(c)
      styles.push(style)
    }
  }
  let u = begin,
    t = a
  target.curves.forEach(({ cubic, len, style }, j) => {
    const last = j === target.curves.length - 1
    const v = last ? end : u + ((end - begin) * len) / target.length
    const theta = last ? b : ring.theta(v)
    append(cubic, u, v, t, theta, style, 0)
    u = v
    t = theta
  })
  return { id: wire.id, zone: target.zone, ring: wire.index, source, destination, styles }
}
