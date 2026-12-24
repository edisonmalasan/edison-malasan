// Each half-turn is shared by three arms. The back passes print first, then
// the front ones, so the strands can weave without a depth buffer.
const { sin, cos, PI } = Math
const bands = 16
const steps = 10
type Point = [number, number]
type Curve = (angle: number, strand: number) => Point

const knot: Curve = (a, u) => {
  const w = 120 * u * (0.7 - 0.3 * cos(3 * a))
  return [
    112 * sin(a) + 170 * sin(2 * a) + w * cos(2 * a + 2.14),
    112 * cos(a) - 170 * cos(2 * a) + w * sin(2 * a + 2.14),
  ]
}

function wave(lobes: number, amplitude: number, twist: number, width: number): Curve {
  return (a, u) => {
    const theta = 2 * a - PI / 2
    const r = 390 - amplitude - width + width * u + amplitude * cos(lobes * theta + twist * u)
    return [r * cos(theta), r * sin(theta)]
  }
}
const forms = [
  knot,
  wave(6, 49, 2.6, 106),
  wave(3, 63, 0.25, 118),
  wave(12, 36, -2, 85),
  wave(6, 16, 1.6, 78),
]
export const formNames = ['Knot', 'Bloom', 'Delta', 'Ripple']

// Match the same angular samples and tangents across silhouettes. Interpolation
// can then run in control-point space, including halfway through a reversal.
function contour(curve: Curve, side: number, from: number, to: number) {
  const coords: number[] = []
  for (const [start, end, u] of [
    [0, 1, from],
    [1, 0, to],
  ]) {
    const step = ((end - start) * side * PI) / (3 * steps)
    const at = (i: number) => curve((side * start * PI) / 3 + i * step, u)
    for (let i = 0; i <= steps; i++) {
      const [x, y] = at(i)
      const prev = at(i - 0.001),
        next = at(i + 0.001)
      const dx = (next[0] - prev[0]) / 0.006,
        dy = (next[1] - prev[1]) / 0.006
      if (i > 0) coords.push(x - dx, y - dy)
      coords.push(x, y)
      if (i < steps) coords.push(x + dx, y + dy)
    }
  }
  return coords
}

function makePlate(curve: Curve) {
  return [-1, 1].flatMap((side) => [
    contour(curve, side, -1, 1),
    Array.from({ length: bands }, (_, i) => {
      const u = (i * 2 + 1) / bands - 1
      return contour(curve, side, u - 0.74 / bands, u + 0.74 / bands)
    }).flat(),
  ])
}
const plates = forms.map(makePlate)

function blend(a: number, b: number, p: number) {
  return p === 1 ? b : a + (b - a) * p
}

export function createPlateMixer() {
  const from = plates[0].map((part) => part.slice())
  const output = from.map((part) => new Float32Array(part.length))
  let target = plates[0]
  let progress = 1

  function select(index: number) {
    // Capture the last manual pose only on input. A reversal can start mid-morph
    // without baking the independent scroll position into its starting shape.
    for (let i = 0; i < from.length; i++) {
      const start = from[i]
      const end = target[i]
      for (let j = 0; j < start.length; j++) start[j] = blend(start[j], end[j], progress)
    }
    target = plates[index]
    progress = 0
  }

  function mixPlate(t: number, scroll: number) {
    progress = t
    for (let i = 0; i < output.length; i++) {
      const start = from[i]
      const end = target[i]
      const lens = plates[4][i]
      const part = output[i]
      for (let j = 0; j < part.length; j++) {
        // Combine both blends before rounding. Integer tenths fit exactly in
        // Float32, preserving the SVG output even at rounding boundaries.
        const point = blend(start[j], end[j], t)
        part[j] = Math.round(blend(point, lens[j], scroll) * 10)
      }
    }
    return output
  }

  return { select, mixPlate }
}

export function pathData(part: Float32Array) {
  let d = ''
  const stride = steps * 6 + 2
  for (let i = 0; i < part.length; i += 2) {
    const start = i % stride
    const command = start === 0 ? (i % (stride * 2) === 0 ? 'M' : 'L') : start === 2 ? 'C' : ' '
    d += command + part[i] / 10 + ' ' + part[i + 1] / 10
    if ((i + 2) % (stride * 2) === 0) d += 'Z'
  }
  return d
}

export const initialPaths = createPlateMixer().mixPlate(1, 0).map(pathData)
