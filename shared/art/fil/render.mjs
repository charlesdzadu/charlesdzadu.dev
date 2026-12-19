import { SIZE, TAU } from './geometry.mjs'
import { strokeLines } from './morph.mjs'
import { animateLines, pointOn } from './motion.mjs'

function outline(ctx, xy) {
  ctx.moveTo(xy[0], xy[1])
  for (let k = 2; k < xy.length; k += 6)
    ctx.bezierCurveTo(xy[k], xy[k + 1], xy[k + 2], xy[k + 3], xy[k + 4], xy[k + 5])
}
function travel(xy, t) {
  const count = (xy.length - 2) / 6
  const s = t * count,
    i = Math.min(count - 1, Math.floor(s))
  return pointOn(xy, i * 6, s - i)
}
function bead(ctx, x, y, r, paper) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fillStyle = '#ae451b'
  ctx.fill()
  ctx.lineWidth = r * 0.31
  ctx.strokeStyle = paper
  ctx.stroke()
}
export function renderLife(ctx, life, input, theme) {
  animateLines(life, input)
  const { t, signals: env, hand, selection, emphasis, reduced } = input
  const { paper, ratio } = theme
  strokeLines(ctx, life, theme)
  const unit = (SIZE * ratio) / ctx.canvas.width
  ctx.save()
  ctx.scale(ctx.canvas.width / SIZE, ctx.canvas.height / SIZE)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (selection && emphasis > 0.002) {
    const w = life.wires[selection.id - 1]
    const ring = life.rings[w.ring]
    ctx.strokeStyle = '#ae4119'
    ctx.lineWidth = unit * 1.88
    ctx.globalAlpha = emphasis * (0.29 + 0.57 * (1 - t))
    ctx.beginPath()
    for (const index of ring) outline(ctx, life.wires[index].xy)
    ctx.stroke()
    ctx.globalAlpha = emphasis
    ctx.lineWidth = unit * 2.5
    ctx.beginPath()
    outline(ctx, w.xy)
    ctx.stroke()
    const p = pointOn(w.xy, selection.index, selection.u)
    bead(ctx, p.x, p.y, unit * (hand ? 5.15 : 3.95), paper)
  } else if (!reduced) {
    const s = env.s
    // Les deux brins cuivrés parcourent l'anneau dans des sens opposés.
    const phase = (s * 0.187) % 2
    const dir = phase < 1 ? 1 : -1
    const wire = life.wires[phase < 1 ? 3599 : 3600]
    const u = phase < 1 ? phase : 2 - phase
    const light = Math.min(1, Math.min(u, 1 - u) * 9)
    ctx.globalAlpha = 1 - light * t * 0.22 - (1 - light) * t
    const p = travel(wire.xy, u)
    ctx.strokeStyle = '#ce5b26'
    ctx.lineWidth = unit * 1.88
    ctx.beginPath()
    for (let i = 0; i <= 13; i++) {
      const a = travel(wire.xy, Math.max(0, Math.min(1, u - i * 0.007 * dir)))
      if (!i) ctx.moveTo(a.x, a.y)
      else ctx.lineTo(a.x, a.y)
    }
    ctx.stroke()
    bead(ctx, p.x, p.y, unit * (2.9 + 0.94 * env.speech), paper)
  }
  ctx.restore()
}
