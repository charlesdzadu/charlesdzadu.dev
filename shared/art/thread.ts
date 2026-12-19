// Small offline illustration for the static share cards. Interactive pages use the same ring projection.
import { frame, TAU } from './fil/geometry.mjs'

export function drawThread(ctx: CanvasRenderingContext2D, width: number, height: number, miniature = false) {
  const count = miniature
    ? 47
    : Math.min(156, Math.max(78, Math.round(Math.min(width * 0.94, height) * 0.84 * 0.32)))
  ctx.save()
  ctx.lineJoin = 'round'
  for (let j = 0; j < count; j++) {
    const { center, A, B } = frame(j, count, 0, width, height)
    const copper = j === Math.floor(count * 0.22)
    ctx.lineWidth = miniature ? (copper ? 1.15 : 0.55) : copper ? 1.55 : 1.01
    ctx.strokeStyle = copper ? '#974422' : '#222a25'
    ctx.globalAlpha = copper ? 1 : 0.97
    ctx.beginPath()
    for (let k = 0; k <= 138; k++) {
      const t = (k / 138) * TAU
      const x = center[0]! + A[0]! * Math.cos(t) + B[0]! * Math.sin(t)
      const y = center[1]! + A[1]! * Math.cos(t) + B[1]! * Math.sin(t)
      if (k === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  ctx.restore()
}
