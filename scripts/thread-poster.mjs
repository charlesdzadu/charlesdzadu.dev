// Fallback for the About page, disabled JavaScript or a failed vector download.
import { readFile, writeFile } from 'node:fs/promises'
import { createCanvas } from '@napi-rs/canvas'
import { decode } from '../shared/art/fil/decode.mjs'
import { livingScene, signals } from '../shared/art/fil/motion.mjs'
import { renderLife } from '../shared/art/fil/render.mjs'

const file = JSON.parse(await readFile('public/art/fil-vivant.v1.json', 'utf8'))
const life = await livingScene(await decode(file), file.desktop)
const canvas = createCanvas(920, 920)
renderLife(
  canvas.getContext('2d'),
  life,
  { t: 1, signals: signals(0, {}, true), reduced: true, lookX: 0, lookY: 0 },
  { ink: '#222a25', paper: '#f5f2eb', ratio: 1 },
)
await writeFile('public/images/fil-portrait.webp', await canvas.encode('webp', 84))
