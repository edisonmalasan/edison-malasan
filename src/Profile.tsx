import { useLayoutEffect, useRef } from 'react'
import { certifications, techStack } from './content'
import { Arrow, Star } from './Marks'
import { attach, clamp, range, smooth, useScrollArt } from './motion'
import type { Open } from './Viewer'

function About({ open }: { open: Open }) {
  return (
    <section id="about" className="about">
      <div className="ticker" data-art="">
        <h2 data-drift="-38" aria-label="About">
          {Array.from({ length: 5 }, (_, i) => (
            <span aria-hidden="true" key={i}>
              About <Star />
            </span>
          ))}
        </h2>
      </div>
      <div className="story" data-art="">
        <figure>
          <div className="portrait" data-window="">
            <img
              src="/current-projects/EdisonYellowBG.webp"
              width="1206"
              height="1208"
              alt="Edison Malasan"
              loading="lazy"
            />
          </div>
          <figcaption className="micro">
            Baguio City, Philippines <span>16.4023° N, 120.596° E</span>
          </figcaption>
          <svg
            aria-hidden="true"
            className="signature"
            width="340"
            height="150"
            viewBox="0 0 340 150"
            fill="none"
          >
            <path
              data-draw=""
              pathLength="1"
              strokeDasharray="1"
              stroke="currentColor"
              strokeWidth="9"
              d="M6 102C97 12 352 2 280 31S-11 122 56 129C118 143 324 59 310 85L279 126"
            />
          </svg>
        </figure>
        <div className="bio">
          <p className="micro">Coding &amp; Learning since 2022</p>
          <h3>
            Hey there —<br />
            I’m Edison.
          </h3>
          <p>
            I’m a Computer Science Student at Saint Louis University with a focus on Backend
            Development.
          </p>
          <p>Open to frontend or backend development roles and internships.</p>
          <div className="available">
            <span />
            Full-time &amp; Part-time Opportunities
          </div>
          <button
            className="pill"
            onClick={(e) => open('resume', e.currentTarget)}
            aria-haspopup="dialog"
          >
            View résumé <Arrow angle={-45} size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

// Each contour reacts at a different phase as the six tool groups pass it.
function Stack() {
  const stage = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const node = stage.current!
    const rings = Array.from(node.querySelectorAll<SVGEllipseElement>('ellipse'))
    return attach(node, ({ height, screen, top, still }) => {
      const p = still ? 0.24 : clamp((screen * 0.65 - top) / (height + screen * 0.3))
      rings.forEach((ring, i) => {
        const f = i / (rings.length - 1)
        const phase = p * Math.PI * 4
        const twist = Math.sin(phase + f * 2.7)
        const x = twist * 60
        const y = (f - 0.5) * 290
        const angle = Math.sin(phase + f * 3.5) * 44
        ring.style.transform =
          'translate(' +
          x +
          'px,' +
          y +
          'px) rotate(' +
          angle +
          'deg) scaleX(' +
          (1 - 0.32 * Math.cos(phase + f * 5)) +
          ')'
      })
    })
  }, [])
  return (
    <section id="stack" ref={stage}>
      <div className="stack-print">
        <h2>Stack</h2>
        <svg
          aria-hidden="true"
          width="600"
          height="540"
          viewBox="-300 -270 600 540"
          stroke="currentColor"
          strokeWidth="6"
          fill="none"
        >
          {Array.from({ length: 28 }, (_, i) => (
            <ellipse key={i} rx="158" ry="57" />
          ))}
        </svg>
        <div className="legend">
          {['S Primary', 'A Comfortable', 'B Learning'].map((t) => (
            <span key={t}>
              <b>{t[0]}</b>
              {t.slice(2)}
            </span>
          ))}
        </div>
      </div>
      <div className="tools">
        {techStack.map(({ title, items }, i) => (
          <section key={title}>
            <h3>
              <span className="micro">0{i + 1}</span>
              {title}
            </h3>
            <ul>
              {items.map(({ name, tier }) => (
                <li key={name}>
                  {name} <b aria-label={'Tier ' + tier}>{tier}</b>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

function Credentials() {
  const section = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const node = section.current!
    const prints = Array.from(node.querySelectorAll<HTMLElement>('li'))
    return attach(node, ({ height, screen, top, still }) => {
      const progress = (screen - top) / (height + screen)
      prints.forEach((print, i) => {
        const p = still ? 1 : smooth(range(progress, 0.04 + i * 0.018, 0.43))
        const offset = i - 1.5
        print.style.transform = still
          ? 'none'
          : 'translate(' +
            -36 * offset * (1 - p) +
            '%,' +
            (1 - p) * 45 +
            '%) rotate(' +
            (1 - p) * offset * 17 +
            'deg)'
      })
    })
  }, [])
  return (
    <section id="certifications" ref={section}>
      <h2 className="label">
        <Star />
        Certifications
      </h2>
      <ul>
        {certifications.map(({ title, image, year, credentialUrl, issuer }, i) => (
          <li key={title}>
            <a href={credentialUrl} target="_blank" rel="noreferrer">
              <span className="issuer">
                {issuer} <Arrow angle={-45} />
              </span>
              {image ? (
                <img loading="lazy" alt="" src={image} width="1138" height="534" />
              ) : (
                <svg
                  viewBox="-100 -100 200 200"
                  width="200"
                  height="200"
                  fill="none"
                  strokeWidth="2.6"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }, (_, j) => (
                    <g key={j} transform={'rotate(' + j * 15 + ')'}>
                      {i === 0 ? (
                        <ellipse rx="34" ry="54" cy="-39" />
                      ) : i === 2 ? (
                        <path d="M0 -94L36 -52L0 -28L-36 -52Z" />
                      ) : (
                        <rect x="-58" y="-58" width="116" height="116" rx="7" />
                      )}
                    </g>
                  ))}
                </svg>
              )}
              <span className="certificate-name">
                <span className="micro">{year}</span>
                {title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Profile({ open }: { open: Open }) {
  const root = useRef<HTMLDivElement>(null)
  useScrollArt(root)
  return (
    <div ref={root}>
      <About open={open} />
      <Stack />
      <Credentials />
    </div>
  )
}
