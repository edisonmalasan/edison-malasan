import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { email, socials } from './content'
import { Arrow, Mark } from './Marks'
import { attach, clamp, range, smooth } from './motion'
import type { Open } from './Viewer'

function CopyEmail() {
  const [label, setLabel] = useState('Copy email')
  const timeout = useRef(0)
  useEffect(() => () => clearTimeout(timeout.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied!')
    } catch {
      const link = document.querySelector('.email')!
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(link)
      selection?.removeAllRanges()
      selection?.addRange(range)
      setLabel('Select & copy')
    }
    clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setLabel('Copy email'), 2600)
  }
  return (
    <button className="copy" onClick={copy} aria-live="polite">
      {label}
    </button>
  )
}

function Salute({ mirror = false }: { mirror?: boolean }) {
  return (
    <span aria-hidden="true" className="salute">
      {mirror ? <span data-mirror="Let’s talk" /> : <span>Let’s talk</span>}
      <Arrow angle={-45} />
    </span>
  )
}

export default function Contact({ open }: { open: Open }) {
  const contact = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const node = contact.current!
    const layers = node.querySelectorAll<HTMLElement>('.salute')
    const portal = node.querySelector<HTMLElement>('.portal')!
    const lines = node.querySelectorAll<SVGPathElement>('.fan path')
    return attach(node, ({ top, height, screen, velocity, still }) => {
      const p = still ? 1 : clamp((screen - top) / Math.min(screen, height))
      const reveal = smooth(range(p, 0.24, 0.98))
      portal.style.clipPath = 'circle(' + reveal * 144 + '% at 95% 100%)'
      for (const layer of layers)
        layer.style.transform = still
          ? 'none'
          : 'translateX(' + -20 * (1 - reveal) + '%) skewX(' + velocity * 5 + 'deg)'
      lines.forEach((line, i) => {
        line.style.transform = 'rotate(' + i * 4.5 * (0.25 + 0.75 * reveal) + 'deg)'
      })
    })
  }, [])
  return (
    <footer id="contact" ref={contact}>
      <svg
        className="fan"
        aria-hidden="true"
        width="1440"
        height="350"
        viewBox="0 0 1440 350"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 41 }, (_, i) => (
          <path key={i} d="M-140 331V369L720 350Z" />
        ))}
      </svg>
      <div className="finish">
        <h2>
          <a href={'mailto:' + email} aria-label="Let’s talk, email Edison">
            <Salute />
            <span className="portal">
              <Salute mirror />
            </span>
          </a>
        </h2>
        <div className="contact-actions">
          <div>
            <a className="email" href={'mailto:' + email}>
              {email}
            </a>
            <CopyEmail />
          </div>
          <button
            className="pill"
            aria-haspopup="dialog"
            onClick={(e) => open('booking', e.currentTarget)}
          >
            Book a call <Arrow angle={-45} size={19} />
          </button>
        </div>
        <div className="colophon">
          <a className="brand" href="#top" aria-label="Back to top">
            <Mark />
          </a>
          <div>
            {socials.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {label}
                <Arrow angle={-45} size={16} />
              </a>
            ))}
          </div>
          <a className="back" href="#top">
            Back to top
            <Arrow angle={-90} size={18} />
          </a>
        </div>
        <div className="signature-line">
          <a href="https://edisonmalasan.dev">© 2026 Edison Malasan</a>
          <span>Always building, always improving.</span>
        </div>
      </div>
    </footer>
  )
}
