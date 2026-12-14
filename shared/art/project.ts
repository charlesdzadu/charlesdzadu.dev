const { min, cos, sin } = Math
type Point = [number, number]

// The same projection is used for the interactive scene and the static fallback.
export function drawProject(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  currentProject: number,
  angle: number,
  perspective: number,
) {
  ctx.save()
  const scale = min(w, h)
  ctx.translate(w * 0.5, h * 0.52)
  ctx.scale(scale * 0.94, scale * 0.94)
  const light = '#f9efda',
    dark = '#351d18'
  const area = (points: Point[], fill: string) => {
    ctx.fillStyle = fill
    ctx.beginPath()
    for (const [x, y] of points) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fill()
  }
  const lift = perspective * 0.036 + angle * 0.018
  if (currentProject === 0) {
    for (let i = 0; i < 26; i++) {
      const a = 0.69 + i * 0.019 + lift * 1.2
      const base = 0.236 - i * 0.0188 - (i > 16 ? lift : 0)
      const project = (x: number, y: number, d = 0): Point => [
        cos(a) * x - sin(a) * y,
        (sin(a) * x + cos(a) * y) * 0.46 + base + d,
      ]
      const shape: Point[] = [
        [-0.31, -0.244],
        [0.31, -0.244],
        [0.31, 0.244],
        [-0.31, 0.244],
      ]
      const [p, q, r, s] = shape.map(([x, y]) => project(x, y)) as [Point, Point, Point, Point]
      const lower = shape.map(([x, y]) => project(x, y, 0.009))
      area([s, r, lower[2]!, lower[3]!], dark)
      area([q, r, lower[2]!, lower[1]!], '#93311d')
      area([p, q, r, s], i === 25 ? light : '#f3d4b3')
      if (i === 25) {
        ctx.save()
        ctx.transform(cos(a), sin(a) * 0.46, -sin(a), cos(a) * 0.46, 0, base)
        ctx.fillStyle = dark
        ctx.scale(0.001, 0.001)
        ctx.font = "650 69px 'DM Sans', sans-serif"
        ctx.fillText('EdoMatch', -260, -126)
        ctx.font = "450 46px 'DM Sans',sans-serif"
        ctx.fillText('HR Suite', -257, -66)
        for (let k = 0; k < 7; k++) {
          ctx.fillRect(-255 + 22 * k, 150 - 12 * k, 12, 39 + 12 * k)
        }
        ctx.restore()
      }
    }
  } else if (currentProject === 1) {
    ctx.rotate(-0.22 + lift)
    for (let i = 0; i < 7; i++) {
      ctx.save()
      ctx.translate(-0.34 + 0.032 * i, 0.08 * i - 0.42)
      ctx.rotate(0.009 * i)
      ctx.fillStyle = dark
      ctx.fillRect(0, 0, 0.52, 0.35)
      ctx.fillStyle = light
      for (let j = 0; j < 12; j++) {
        ctx.fillRect(0.015 + 0.042 * j, 0.015, 0.021, 0.025)
        ctx.fillRect(0.015 + 0.042 * j, 0.31, 0.021, 0.025)
      }
      ctx.fillRect(0.017, 0.063, 0.486, 0.222)
      if (i === 6) {
        ctx.fillStyle = dark
        ctx.scale(0.001, 0.001)
        ctx.font = "750 110px 'DM Sans',sans-serif"
        ctx.fillText('KORAX', 53, 213)
      }
      ctx.restore()
    }
  } else {
    ctx.rotate(-0.2 + lift)
    for (let i = 0; i < 5; i++) {
      let x = -0.425 + 0.17 * i,
        y = i % 2 ? 0.028 : -0.028
      ctx.save()
      ctx.transform(1, -y / 0.085, 0, 1, x, y)
      ctx.beginPath()
      ctx.rect(0, -0.31, 0.17, 0.62)
      ctx.clip()
      ctx.fillStyle = i % 2 ? light : '#e7bf9e'
      ctx.fillRect(0, -0.31, 0.17, 0.62)
      ctx.strokeStyle = dark
      for (let j = -8; j < 10; j++) {
        ctx.lineWidth = j % 4 === 0 ? 0.008 : 0.0025
        ctx.beginPath()
        ctx.moveTo(0, j * 0.06)
        ctx.lineTo(0.18, j * 0.06 + 0.09)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0.02 * j, -0.31)
        ctx.lineTo(0.13 + 0.02 * j, 0.31)
        ctx.stroke()
      }
      ctx.restore()
    }
  }
  ctx.restore()
}
