const { min, max, cos, sin, PI } = Math
const TAU = PI * 2
export function ease(start: number, end: number, value: number) {
  const t = min(1, max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

// Project the rings of a twisted tube. A staggered sweep draws them toward
// the curves of the portrait as the two layers trade opacity.
export function drawThread(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rotation: number,
  t: number,
  miniature = false,
) {
  const ink = '#222a25'
  const unit = min(w * 0.94, h) * 0.84,
    side = min(w, h)
  const loops = miniature ? 47 : min(156, max(78, Math.round(unit * 0.32)))
  const phi = -0.41 + rotation * 0.07,
    cp = cos(phi),
    sp = sin(phi)
  const sweep = sin(PI * t)
  const out = 1 - ease(0.47, 0.97, t)
  if (out <= 0) return
  ctx.save()
  const contraction = 1 - 0.16 * sweep
  ctx.translate(w * 0.5, h * 0.5)
  ctx.scale(contraction, contraction)
  ctx.translate(-w * 0.5, -h * 0.5)
  ctx.lineJoin = 'round'
  for (let j = 0; j < loops; j++) {
    const fraction = j / loops,
      u = fraction * TAU
    const c = cos(u),
      s = sin(u)
    const a = 0.95 * u + rotation * 0.36 + 0.13 * sin(2 * u)
    const ca = cos(a),
      sa = sin(a)
    const spine = 0.332 + 0.066 * cos(3 * u + 0.78) + 0.017 * sin(2 * u)
    const radius = 0.148 + 0.044 * sin(2 * u + 0.4)
    const thick = 0.24 + 0.039 * cos(3 * u - 0.6)
    const dx = 0.075 * sin(2 * u + 0.3),
      dy = 0.1 * c
    const shift = ease(0.025 + 0.17 * fraction, 0.78 + 0.22 * fraction, t)
    const lift = sin(shift * PI)
    const turn = 0.58 * sweep + rotation * 0.1
    const twist = turn + fraction * 0.94
    const helix = 0.292 + 0.036 * cos(3 * u - 0.45)
    const edge = j === Math.floor(loops * 0.22)
    ctx.lineWidth = miniature ? (edge ? 1.15 : 0.55) : (edge ? 1.55 : 1.01) - 0.32 * lift
    ctx.strokeStyle = edge ? '#974422' : ink
    ctx.globalAlpha = out * (edge ? 1 : 0.97 - 0.3 * lift)
    ctx.beginPath()
    for (let k = 0; k <= 138; k++) {
      const v = (k / 138) * TAU,
        cv = cos(v),
        sv = sin(v)
      const tube = radius * cv,
        depth = thick * sv
      const cross = tube * ca + depth * sa,
        along = depth * ca - tube * sa
      const x = (spine + cross) * c + dx - 0.33 * along
      const y = (spine + cross) * s * 0.92 + dy + 0.63 * along
      let left = w * 0.485 + (x * cp - y * sp) * unit,
        top = h * 0.49 + (y * cp + x * sp) * unit
      if (t > 0) {
        const radial = helix + cv * (0.13 + 0.035 * s)
        const z = sv * 0.16
        const tx = radial * cos(u - 0.33) + 0.42 * z + 0.01 + 0.03 * sin(u * 2)
        const ty = radial * sin(u - 0.33) * 0.96 + 0.36 * z - 0.05 * c
        const ripple = sin(v + twist) * lift
        left =
          left * (1 - shift) + shift * (w * 0.5 + side * tx) + side * lift * (0.086 * sin(v + u) + 0.048 * s)
        top = top * (1 - shift) + shift * (h * 0.5 + side * ty) + side * (0.084 * ripple - 0.05 * c * lift)
      }
      if (k === 0) ctx.moveTo(left, top)
      else ctx.lineTo(left, top)
    }
    ctx.stroke()
  }
  ctx.restore()
}
