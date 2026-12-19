// Generate checked-in stills and social cards from the same curves used in the browser.
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import woff2 from 'wawoff2'
import { contact, languages, pages, projects } from '../shared/site.ts'
import './thread-poster.mjs'
import { drawThread } from '../shared/art/thread.ts'
import { drawProject } from '../shared/art/project.ts'

const target = 'public/images/'
await mkdir(target + 'share', { recursive: true })
for (const [file, family] of [
  ['@fontsource/instrument-serif/files/instrument-serif-latin-400-normal', 'Instrument Serif'],
  ['@fontsource/instrument-serif/files/instrument-serif-latin-400-italic', 'Instrument Italic'],
  ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal', 'DM Sans'],
]) {
  const data = await readFile('node_modules/' + file + '.woff2')
  GlobalFonts.register(Buffer.from(await woff2.decompress(data)), family)
}
const ink = '#222a25'
const paper = '#f5f2eb'
const terra = '#974422'
const fill = '#bb512e'

function artwork(w: number, h: number, index = -1, dpr = 2) {
  const canvas = createCanvas(w * dpr, h * dpr)
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)
  ctx.fillStyle = index < 0 ? paper : fill
  ctx.fillRect(0, 0, w, h)
  if (index < 0) drawThread(ctx, w, h)
  else drawProject(ctx, w, h, index, 0, 0)
  return canvas
}
const sculpture = artwork(450, 450)
await writeFile(target + 'sculpture.webp', await sculpture.encode('webp', 77))
await writeFile(target + 'sculpture-small.webp', await artwork(490, 490, -1, 1).encode('webp', 76))
for (const [index, project] of projects.entries()) {
  const scene = artwork(420, 420, index)
  await writeFile(target + project.slug + '.webp', await scene.encode('webp', 88))
}
const icon = createCanvas(180, 180)
const pen = icon.getContext('2d')
pen.fillStyle = paper
pen.fillRect(0, 0, 180, 180)
pen.fillStyle = ink
pen.font = 'bold 150px "DM Sans"'
pen.fillText('d', 26, 140)
pen.fillStyle = terra
pen.beginPath()
pen.arc(140, 129, 11, 0, Math.PI * 2)
pen.fill()
await writeFile('public/apple-touch-icon.png', await icon.encode('png'))

const portrait = await loadImage(target + 'charles-820.webp')
for (const lang of languages) {
  const text = JSON.parse(await readFile('i18n/locales/' + lang + '.json', 'utf8'))
  for (const { id } of pages) {
    const canvas = createCanvas(1200, 630)
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = paper
    ctx.fillRect(0, 0, 1200, 630)
    ctx.fillStyle = ink
    ctx.font = 'bold 42px "DM Sans"'
    ctx.fillText('dzadu', 58, 82)
    ctx.fillStyle = terra
    ctx.beginPath()
    ctx.arc(58 + ctx.measureText('dzadu').width + 6, 78, 5, 0, 2 * Math.PI)
    ctx.fill()
    if (id === 'contact') {
      // Link previews have a fixed 1200 × 630 canvas and no interactive controls.
      const labels = text.contact
      ctx.save()
      ctx.translate(993, 24)
      ctx.scale(1.6, 1.6)
      drawThread(ctx, 92, 92, true)
      ctx.restore()
      ctx.fillStyle = ink
      ctx.font = '25px "DM Sans"'
      ctx.fillText(labels.position, 60, 130)
      const pieces = [
        [contact.first.toLowerCase(), labels.first, ink],
        ['@', '', terra],
        [contact.last.toLowerCase(), labels.last, ink],
        ['.dev', labels.dayJob, ink],
      ]
      const groups = pieces.map(([word, label, color], i) => {
        const font = i === 2 ? '146px "Instrument Italic"' : '146px "Instrument Serif"'
        ctx.font = font
        return { word, label, color, font, width: ctx.measureText(word).width }
      })
      let x = (canvas.width - groups.reduce((sum, p) => sum + p.width, 0)) / 2
      for (const { word, label, color, font, width } of groups) {
        if (label) {
          ctx.fillStyle = terra
          ctx.font = '21px "DM Sans"'
          ctx.fillText(label.toUpperCase(), x + (width - ctx.measureText(label.toUpperCase()).width) / 2, 240)
          ctx.fillRect(x + 8, 262, width - 16, 1)
        }
        ctx.fillStyle = color
        ctx.font = font
        ctx.fillText(word, x, 407)
        x += width
      }
      ctx.font = '29px "DM Sans"'
      ctx.fillStyle = ink
      ctx.fillText(contact.handle, 60, 564)
      const profiles = 'LinkedIn   /   GitHub   /   X'
      ctx.fillText(profiles, 1140 - ctx.measureText(profiles).width, 564)
      await writeFile(target + 'share/contact-' + lang + '.jpg', await canvas.encode('jpeg', 90))
      continue
    }
    const index = projects.findIndex((p) => p.id === id)
    const project = projects[index]
    const title =
      project?.name || (id === 'lab' ? 'Edith & Proofset' : id === 'home' ? 'Charles' : text[id].title)
    ctx.fillStyle = ink
    ctx.font = (id === 'home' ? '156' : '93') + 'px "Instrument Serif"'
    ctx.fillText(title, 56, id === 'home' ? 293 : 336, 572)
    if (id === 'home') {
      ctx.font = '154px "Instrument Italic"'
      ctx.fillText('Dzadu.', 150, 433)
    }
    ctx.font = '27px "DM Sans"'
    ctx.fillText(project ? 'Charles Dzadu  /  ' + text.work[id].type : text.home.role, 60, 552, 560)
    const image = project ? artwork(490, 490, index, 1) : id === 'about' ? portrait : sculpture
    ctx.drawImage(image, 642, 65, 500, 500)
    await writeFile(target + 'share/' + id + '-' + lang + '.jpg', await canvas.encode('jpeg', 90))
  }
}
