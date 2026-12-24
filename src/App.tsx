import { useLayoutEffect, useRef, useState } from 'react'
import { Mark, Arrow } from './Marks'
import Opening from './Opening'
import { Work } from './Work'
import Profile from './Profile'
import Contact from './Contact'
import { Viewer, type Open, type Request } from './Viewer'
import './sections.css'
import './viewer.css'

export default function App() {
  const [request, setRequest] = useState<Request | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const clear = useRef(0)

  useLayoutEffect(() => {
    const compact = matchMedia('(max-width: 780px), (max-aspect-ratio: 1/1)')
    let headerVisible = true
    const update = () => menu.current?.toggleAttribute('inert', headerVisible && !compact.matches)
    const observer = new IntersectionObserver(
      ([entry]) => {
        headerVisible = entry.intersectionRatio > 0.5
        update()
      },
      { threshold: 0.5 },
    )
    compact.addEventListener('change', update)
    update()
    observer.observe(document.querySelector('header')!)
    return () => {
      compact.removeEventListener('change', update)
      observer.disconnect()
      clearTimeout(clear.current)
    }
  }, [])

  const open: Open = (content, source) => {
    clearTimeout(clear.current)
    source.focus({ preventScroll: true })
    setRequest({ content, source })
  }
  function dismiss() {
    dialog.current!.close()
    dialog.current!.setAttribute('inert', '')
    document.documentElement.style.removeProperty('scrollbar-gutter')
    request?.source.focus({ preventScroll: true })
    // The native dialog releases focus and the backdrop immediately. Keep the
    // print in place just long enough for the reverse transition to finish.
    clearTimeout(clear.current)
    clear.current = window.setTimeout(() => setRequest(null), 300)
  }

  return (
    <>
      <header id="top">
        <a href="#top" className="brand" aria-label="Edison Malasan, home">
          <Mark />
        </a>
        <nav aria-label="Portfolio">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#stack">Stack</a>
          <button aria-haspopup="dialog" onClick={(e) => open('resume', e.currentTarget)}>
            Résumé
            <Arrow angle={-45} size={17} />
          </button>
        </nav>
        <a className="pill" href="#contact">
          Let’s talk
          <Arrow angle={-45} size={19} />
        </a>
      </header>
      <button
        ref={menu}
        className="menu round"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={(e) => open('menu', e.currentTarget)}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <path stroke="currentColor" strokeWidth="2" d="M1 8H21M1 14H21" />
        </svg>
      </button>
      <main>
        <Opening />
        <Work open={open} />
        <Profile open={open} />
      </main>
      <Contact open={open} />
      <Viewer request={request} dialog={dialog} dismiss={dismiss} open={open} />
    </>
  )
}
