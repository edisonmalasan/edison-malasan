import { useLayoutEffect, type RefObject } from 'react'

export const clamp = (x: number) => Math.min(1, Math.max(0, x))
export const range = (n: number, a: number, b: number) => clamp((n - a) / (b - a))
export const smooth = (p: number) => p * p * (3 - 2 * p)

type Frame = { top: number; height: number; screen: number; velocity: number; still: boolean }
type Scene = { node: HTMLElement; paint: (frame: Frame) => void; frame: Frame }
const scenes: Scene[] = []
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
let request = 0,
  previousY = 0,
  previousTime = 0,
  velocity = 0

// All viewport reads precede writes. Only request another frame while scroll
// velocity is settling. No animation loop or React renders at rest.
function draw(now: number) {
  request = 0
  const delta = Math.max(8, Math.min(64, now - previousTime))
  const y = window.scrollY
  const speed = Math.max(-1, Math.min(1, (y - previousY) / delta / 3))
  velocity += (speed - velocity) * (1 - Math.exp(-delta / 70))
  if (Math.abs(velocity) < 0.002) velocity = 0
  previousTime = now
  previousY = y
  const screen = window.innerHeight
  for (let i = 0; i < scenes.length; i++) {
    const { node, frame } = scenes[i]
    const rect = node.getBoundingClientRect()
    frame.top = rect.top
    frame.height = rect.height
    frame.screen = screen
    frame.velocity = velocity
    frame.still = reduce.matches
  }
  for (let i = 0; i < scenes.length; i++) {
    const { frame, paint } = scenes[i]
    if (frame.top > screen + 80 || frame.top + frame.height < -80) continue
    paint(frame)
  }
  if (velocity && !reduce.matches) schedule()
}
export function schedule() {
  if (!request) request = requestAnimationFrame(draw)
}
const resize = new ResizeObserver(schedule)

export function attach(node: HTMLElement, paint: Scene['paint']) {
  const scene = { node, paint, frame: { top: 0, height: 0, screen: 0, velocity: 0, still: false } }
  if (!scenes.length) {
    previousY = window.scrollY
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    resize.observe(document.body)
  }
  scenes.push(scene)
  schedule()
  return () => {
    const index = scenes.indexOf(scene)
    if (index !== -1) scenes.splice(index, 1)
    if (!scenes.length) {
      cancelAnimationFrame(request)
      request = 0
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }
}

export function useScrollArt(root: RefObject<HTMLElement | null>, key?: string) {
  useLayoutEffect(() => {
    const disposals = Array.from(
      root.current!.querySelectorAll<HTMLElement>('[data-art]'),
      (node) => {
        const strips = Array.from(node.querySelectorAll<SVGElement>('[data-strand]'))
        const lines = Array.from(node.querySelectorAll<HTMLElement>('[data-drift]'))
        const draw = node.querySelector<SVGPathElement>('[data-draw]')
        const aperture = node.querySelector<HTMLElement>('[data-window]')
        return attach(node, ({ top, height, screen, velocity, still }) => {
          const progress = still ? 0.5 : clamp((screen - top) / (height + screen))
          const drift = progress - 0.5
          strips.forEach((path, i) => {
            const phase = drift * (1 + i / strips.length)
            path.style.transform =
              'rotate(' + phase * 62 + 'deg) scale(' + (1 + 0.16 * sinWave(i, phase)) + ')'
          })
          for (const line of lines) {
            line.style.transform = still
              ? 'none'
              : 'translateX(' +
                Number(line.dataset.drift) * drift +
                '%) skewX(' +
                -velocity * 5 +
                'deg)'
          }
          if (draw) draw.style.strokeDashoffset = String(still ? 0 : 1 - range(progress, 0.02, 0.6))
          if (aperture) {
            const open = still ? 1 : smooth(range(progress, 0.05, 0.57))
            aperture.style.clipPath =
              'inset(' +
              (12 - 12 * open) +
              '% ' +
              (20 - 20 * open) +
              '% round ' +
              (48 - 48 * open) +
              '%)'
          }
        })
      },
    )
    return () => disposals.forEach((dispose) => dispose())
  }, [root, key])
}
function sinWave(i: number, phase: number) {
  return Math.sin(phase * 5 + i * 0.37) - Math.sin(i * 0.37)
}
