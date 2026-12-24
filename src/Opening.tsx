import { memo, useLayoutEffect, useRef, useState } from 'react'
import { Arrow, Globe, Star } from './Marks'
import { attach, clamp, range, smooth, schedule } from './motion'
import { createPlateMixer, formNames, initialPaths, pathData } from './print'

const Ribbon = memo(function Ribbon() {
  return (
    <svg aria-hidden="true" className="ribbon" viewBox="-425 -425 850 850" width="850" height="850">
      <defs>
        <linearGradient id="underpass" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#ff480e" />
          <stop offset=".52" stopColor="#ff480e" />
          <stop offset=".72" stopColor="#d53200" />
          <stop offset=".87" stopColor="#ff480e" />
        </linearGradient>
        {['underpass', 'overpass'].map((name, i) => (
          <g key={name} id={'pass' + i}>
            <path data-plate="" fill="var(--paper)" d={initialPaths[i * 2]} />
            <path
              data-plate=""
              fill={name === 'underpass' ? 'url(#underpass)' : 'var(--signal)'}
              d={initialPaths[i * 2 + 1]}
            />
          </g>
        ))}
      </defs>
      {[0, 1].map((i) =>
        [0, 120, 240].map((a) => (
          <use key={a} href={'#pass' + i} transform={'rotate(' + a + ')'} />
        )),
      )}
    </svg>
  )
})

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})
function Location() {
  const time = useRef<HTMLTimeElement>(null)
  useLayoutEffect(() => {
    const tick = () => {
      if (time.current) time.current.textContent = clock.format(new Date())
    }
    tick()
    const timer = setInterval(tick, 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="location">
      <Globe /> Baguio City, PH <span>/</span> <time ref={time} />
    </div>
  )
}

function WorkType() {
  return (
    <div className="work-type" aria-hidden="true">
      <span>W</span>
      <span>RK</span>
    </div>
  )
}

export default function Opening() {
  const reel = useRef<HTMLElement>(null)
  const [selection, select] = useState(0)
  const player = useRef<(index: number) => void>(() => {})
  const [paused, pause] = useState(false)

  useLayoutEffect(() => {
    const node = reel.current!
    const stage = node.querySelector<HTMLElement>('.stage')!
    const title = node.querySelectorAll<HTMLElement>('.name-line')
    const deck = node.querySelector<HTMLElement>('.deck')!
    const artwork = node.querySelector<HTMLElement>('.artwork')!
    const paths = Array.from(node.querySelectorAll('[data-plate]'))
    const layers = node.querySelectorAll<HTMLElement>('.work-type')
    const wipe = node.querySelector<HTMLElement>('.wipe')!
    const dial = node.querySelector<HTMLElement>('.dial')!
    const scroll = node.querySelector<HTMLElement>('.explore')!
    const role = node.querySelector<HTMLElement>('.role')!
    const observer = new IntersectionObserver(([entry]) => {
      artwork.classList.toggle('outside', !entry.isIntersecting)
    })
    observer.observe(artwork)
    const mixer = createPlateMixer()
    let started: number | null = null
    let lastMorph = 0
    let h = 0,
      width = 0,
      size = 0,
      dx = 0,
      dy = 0
    const measure = () => {
      h = stage.offsetHeight
      width = stage.offsetWidth
      size = artwork.offsetWidth
      // The centre of the O is slightly left of the centre of WORK.
      dx = width * 0.5 - Math.min(width * 0.032, h * 0.06) - artwork.offsetLeft - size / 2
      dy = h * 0.54 - artwork.offsetTop - size / 2
      schedule()
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(stage)
    resize.observe(artwork)
    player.current = (index) => {
      mixer.select(index)
      started = performance.now()
      schedule()
    }
    const stop = attach(node, ({ height, top, velocity, still }) => {
      const p = still ? 0 : clamp(-top / Math.max(1, height - h))
      const exit = smooth(range(p, 0, 0.46))
      const track = smooth(range(p, 0.04, 0.55))
      const morph = smooth(range(p, 0.1, 0.55))
      if (started !== null || lastMorph !== morph) {
        const t = still || started === null ? 1 : clamp((performance.now() - started) / 520)
        const print = mixer.mixPlate(smooth(t), morph)
        for (let i = 0; i < paths.length; i++) paths[i].setAttribute('d', pathData(print[i]))
        if (t < 1) schedule()
        else started = null
        lastMorph = morph
      }
      if (still) velocity = 0
      for (let i = 0; i < title.length; i++) {
        const shift = smooth(range(p, i * 0.04, 0.43 + i * 0.04))
        title[i].style.transform =
          'translate3d(' + -105 * shift + '%,0,0) skewX(' + -velocity * (4 + i * 2) + 'deg)'
      }
      role.style.opacity = String(1 - range(exit, 0, 0.6))
      deck.style.opacity = dial.style.opacity = scroll.style.opacity = String(1 - range(p, 0, 0.2))
      const targetWidth = Math.min(width * 0.226, h * 0.42)
      // Let the ribbon fill the lens before the entire word pulls into view.
      const zoom = 1 - smooth(range(p, 0.35, 0.88))
      const radius = Math.min(width * 1.12, h * 1.03)
      const lens = targetWidth + (radius - targetWidth) * zoom
      const scale = 1 + (lens / size - 1) * track
      artwork.style.transform =
        'translate3d(' +
        dx * track +
        'px,' +
        dy * track +
        'px,0) rotate(' +
        (-21 + smooth(range(p, 0, 0.99)) * 201) +
        'deg) scale(' +
        scale +
        ')'
      for (let i = 0; i < layers.length; i++) {
        const layer = layers[i]
        layer.style.transform = 'scale(' + lens / targetWidth + ') skewX(' + -velocity * 4 + 'deg)'
        layer.style.opacity = String(range(p, 0.39, 0.54))
      }
      wipe.style.clipPath = 'circle(' + smooth(range(p, 0.29, 0.96)) * 84 + '% at 47% 54%)'
      const inactive = p > 0.2
      if (dial.inert !== inactive) {
        dial.inert = scroll.inert = inactive
        artwork.classList.toggle('scrubbing', inactive)
      }
    })
    return () => {
      stop()
      observer.disconnect()
      resize.disconnect()
    }
  }, [])

  function change(delta: number) {
    const index = (selection + delta + formNames.length) % formNames.length
    select(index)
    player.current(index)
  }

  return (
    <section ref={reel} className="opening" aria-label="Introduction">
      <div className="stage">
        <div className="identity">
          <div className="role">
            <Star />
            Full Stack Developer
          </div>
          <h1 aria-label="Edison Malasan">
            {['Edison', 'Malasan'].map((word) => (
              <span className="mask" key={word} aria-hidden="true">
                <span className="name-line">
                  <span>{word}</span>
                </span>
              </span>
            ))}
          </h1>
          <div className="deck">
            <Location />
          </div>
        </div>
        <a className="explore" href="#projects" aria-label="Scroll to explore">
          <span className="round">
            <Arrow angle={90} size={21} />
          </span>
          <span className="explore-label">Scroll to explore</span>
        </a>
        <WorkType />
        <div className="wipe">
          <WorkType />
        </div>
        <div className={'artwork' + (paused ? ' paused' : '')}>
          <Ribbon />
        </div>
        <div className="dial" role="group" aria-label="Graphic controls">
          <span aria-live="polite" aria-atomic="true" className="figure">
            Fig. 0{selection + 1} <span>—</span> {formNames[selection]}
          </span>
          <button className="round" aria-label="Previous shape" onClick={() => change(-1)}>
            <Arrow angle={180} size={21} />
          </button>
          <button className="round" aria-label="Next shape" onClick={() => change(1)}>
            <Arrow size={21} />
          </button>
          <button
            className="round playback"
            aria-label={paused ? 'Play rotation' : 'Pause rotation'}
            onClick={() => pause(!paused)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" width="18" height="18" fill="currentColor">
              <path d={paused ? 'M5 2L18 10 5 18Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z'} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
