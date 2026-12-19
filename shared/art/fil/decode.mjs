import { budget, pauseTask } from './budget.mjs'
import { lengthOf, SIZE, TURN } from './geometry.mjs'
// Le flux contient exclusivement les points et les styles des tracés.
export async function decode({ data, zones, version, size, turn }, signal) {
  if (version !== 1 || size !== SIZE || turn !== TURN) throw Error('Repère incompatible')
  const yieldIfBusy = budget(signal)
  const bytes = atob(data),
    targets = []
  let pos = 0
  function nat() {
    let n = 0,
      shift = 0,
      value
    do {
      if (pos >= bytes.length || shift > 28) throw Error('Coordonnée manquante')
      value = bytes.charCodeAt(pos++)
      n += (value & 127) << shift
      shift += 7
    } while (value > 127)
    return n
  }
  function signed() {
    const n = nat()
    return n & 1 ? -(n + 1) / 2 : n / 2
  }
  while (pos < bytes.length) {
    if (targets.length % 96 === 0 && yieldIfBusy()) await pauseTask(signal)
    const zone = zones[nat()],
      count = nat(),
      curves = []
    let x = 0,
      y = 0,
      length = 0
    function pointXY() {
      x += signed()
      y += signed()
      return [x / 30, y / 30]
    }
    let prev = pointXY()
    for (let j = 0; j < count; j++) {
      const style = {
        width: nat() / 100,
        opacity: nat() / 100,
        color: zone === 'terre' ? '#ad4821' : '#222a25',
      }
      const n = nat()
      for (let k = 0; k < n; k++) {
        const cubic = [prev, pointXY(), pointXY(), pointXY()]
        const len = lengthOf(cubic)
        length += len
        curves.push({ cubic, style, len })
        prev = cubic[3]
      }
    }
    if (!length || !zone) throw Error('Fil illisible')
    targets.push({ id: targets.length + 1, zone, curves, length })
  }
  if (targets.length !== 3601) throw Error('Tracé incomplet')
  return targets
}
