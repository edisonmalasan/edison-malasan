import { useLayoutEffect, useRef, type RefObject } from 'react'
import { embeds, type Project } from './content'
import { ProjectDetail } from './Work'
import { Arrow } from './Marks'

export type Content = Project | keyof typeof embeds | 'menu'
export type Open = (content: Content, source: HTMLElement) => void
export type Request = { content: Content; source: HTMLElement }

const sections = [
  ['Work', 'projects'],
  ['About', 'about'],
  ['Stack', 'stack'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

function place(dialog: HTMLDialogElement, panel: HTMLElement, source: HTMLElement) {
  const trigger = source.querySelector('.poster') ?? source
  const { x, y, width, height } = trigger.getBoundingClientRect()
  const dx = x + width / 2 - dialog.clientWidth / 2
  const dy = y + height / 2 - dialog.clientHeight / 2
  panel.style.setProperty(
    '--origin',
    'translate(' +
      dx +
      'px,' +
      dy +
      'px) scale(' +
      width / panel.offsetWidth +
      ',' +
      height / panel.offsetHeight +
      ')',
  )
}

export function Viewer({
  request,
  dismiss,
  open,
  dialog,
}: {
  request: Request | null
  dismiss: () => void
  open: Open
  dialog: RefObject<HTMLDialogElement | null>
}) {
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const content = request?.content
  const menu = content === 'menu'
  const embed = content === 'resume' || content === 'booking' ? embeds[content] : null
  useLayoutEffect(() => {
    if (!request) return
    const node = dialog.current!,
      surface = panel.current!
    const position = () => place(node, surface, request.source)
    // Flush the inverse transform before opening. During a reversal let the
    // existing CSS transition retarget from its current presentation value.
    const fresh = !node.open && !surface.getAnimations().length
    if (fresh) surface.style.transition = 'none'
    position()
    if (fresh) {
      void getComputedStyle(surface).transform
      surface.style.removeProperty('transition')
    }
    node.removeAttribute('inert')
    surface.scrollTop = 0
    if (!node.open) {
      const root = document.documentElement
      if (innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable'
      node.showModal()
    }
    closeButton.current?.focus({ preventScroll: true })
    window.addEventListener('resize', position)
    return () => window.removeEventListener('resize', position)
  }, [request, dialog])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={request ? 'viewer-title' : undefined}
      onCancel={(e) => {
        e.preventDefault()
        dismiss()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss()
      }}
    >
      <div ref={panel} className={'surface ' + (embed ? 'embed' : menu ? 'navigation' : 'detail')}>
        <button className="round close" ref={closeButton} aria-label="Close" onClick={dismiss}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
            <path d="M4 4L20 20M4 20L20 4" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        {typeof content === 'object' && <ProjectDetail project={content} />}
        {embed && (
          <>
            <div className="embed-bar">
              <h2 id="viewer-title">{embed.title}</h2>
              <a href={embed.url} target="_blank" rel="noreferrer">
                Open in new tab <Arrow angle={-45} size={17} />
              </a>
            </div>
            <iframe title={embed.title} src={embed.url} key={embed.url} />
          </>
        )}
        {menu && (
          <>
            <h2 className="micro" id="viewer-title">
              Navigation
            </h2>
            {sections.map(([label, id]) => (
              <a key={id} href={'#' + id} onClick={dismiss}>
                {label}
                <Arrow angle={45} />
              </a>
            ))}
            <button onClick={() => open('resume', request!.source)}>
              Résumé <Arrow angle={-45} />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
