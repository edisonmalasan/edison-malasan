import { useRef, useState } from 'react'
import { currentProjects, projects, type Project } from './content'
import { Arrow, Star } from './Marks'
import { useScrollArt } from './motion'
import type { Open } from './Viewer'

const selected = [currentProjects[0], projects[0], projects[4], currentProjects[2]]
const groups = {
  Selected: selected,
  All: [...currentProjects, ...projects],
  Current: currentProjects,
  Completed: projects,
}
type Group = keyof typeof groups

function Cards({ study }: { study: boolean }) {
  return (
    <span className={'cards ' + (study ? 'study' : 'cv')}>
      <svg viewBox="0 0 600 440" width="600" height="440" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={'translate(300 220) rotate(' + (i - 6) * 9 + ')'}>
            <g data-strand="">
              <rect
                x="-96"
                y="-145"
                width="192"
                height="290"
                rx="12"
                fill={i === 9 ? '#fffcef' : study ? '#aba2ff' : '#fda178'}
                stroke="#161420"
                strokeWidth="2.2"
              />
              {i === 9 &&
                (study ? (
                  <g fill="#3825ed">
                    <path d="M-72 0Q0 -8 0 -80Q0 -8 72 0Q0 8 0 80Q0 8 -72 0Z" />
                    <path
                      d="M-70 -125v20m-10 -10h20M70 125v-20m-10 10h20"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                  </g>
                ) : (
                  <g fill="none" stroke="#141413" strokeWidth="5">
                    <circle cx="-42" cy="-85" r="30" />
                    <path d="M5 -90H75M5 -75H48M-70 -24H70M-70 0H70M-70 24H70M-70 48H42" />
                  </g>
                ))}
            </g>
          </g>
        ))}
      </svg>
    </span>
  )
}
function Cover({ project }: { project: Project }) {
  const { image, title, id } = project
  if (!image) return <Cards study={title === 'Study Match'} />
  const nav = title === 'NaviBites',
    market = title === 'SAMCIS Marketplace'
  const game = image.includes('growtopia'),
    bot = image.includes('python')
  return (
    <span
      className={
        'cover-image ' +
        (nav
          ? 'navi'
          : market
            ? 'market'
            : game
              ? 'game game-' + id
              : bot
                ? 'bot bot-' + id
                : 'photo')
      }
    >
      {(nav || market || game || bot) && (
        <svg
          className="halo"
          viewBox="-300 -220 600 440"
          width="600"
          height="440"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i} transform={'rotate(' + i * 10 + ')'}>
              {nav || game ? (
                <ellipse data-strand="" rx={290} ry={108} stroke="currentColor" strokeWidth="3" />
              ) : (
                <path data-strand="" d="M-420 -7H420V7H-420Z" fill="currentColor" />
              )}
            </g>
          ))}
        </svg>
      )}
      <img src={image} alt="" width="600" height="440" loading="lazy" />
    </span>
  )
}

export function ProjectDetail({ project }: { project: Project }) {
  const current = currentProjects.includes(project)
  return (
    <article className="project-detail">
      <div className="poster">
        <Cover project={project} />
      </div>
      <div className="detail-text">
        <p className="micro">
          {current ? 'Current' : 'Completed'} / {project.categoryLabel}
        </p>
        <h2 id="viewer-title">{project.title}</h2>
        <p>{project.shortDescription}</p>
        <ul>
          {project.techStack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {project.repoType === 'public' ? (
          <a className="pill" href={project.githubUrl} target="_blank" rel="noreferrer">
            View on GitHub <Arrow angle={-45} size={19} />
          </a>
        ) : (
          <p className="private">Private repository</p>
        )}
      </div>
    </article>
  )
}

export function Work({ open }: { open: Open }) {
  const [group, setGroup] = useState<Group>('Selected')
  const root = useRef<HTMLElement>(null)
  const all = useRef<HTMLButtonElement>(null)
  useScrollArt(root, group)
  return (
    <section id="projects" ref={root} className="projects" aria-label="Work">
      <div className="work-head">
        <h2 className="label">
          <Star />
          Projects
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {(Object.keys(groups) as Group[]).map((filter) => (
            <button
              key={filter}
              ref={filter === 'All' ? all : undefined}
              aria-pressed={group === filter}
              onClick={() => setGroup(filter)}
            >
              {filter} <sup>{groups[filter].length}</sup>
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        {groups[group].length} {group.toLowerCase()} projects
      </span>
      <div className="gallery">
        {groups[group].map((project) => (
          <button
            className="case"
            data-art=""
            key={project.title}
            aria-haspopup="dialog"
            onClick={(e) => open(project, e.currentTarget)}
          >
            <span className="poster" data-window="" aria-hidden="true">
              <span className="zoom">
                <Cover project={project} />
              </span>
            </span>
            <span className="caption">
              <span>
                {project.title}
                <small>
                  {project.categoryLabel} <span>/</span>{' '}
                  {currentProjects.includes(project) ? 'Current' : 'Completed'}
                </small>
              </span>
              <span className="round">
                <Arrow angle={-45} />
              </span>
            </span>
          </button>
        ))}
      </div>
      {group === 'Selected' && (
        <button
          className="all-projects pill"
          onClick={() => {
            setGroup('All')
            root.current?.scrollIntoView()
            all.current?.focus({ preventScroll: true })
          }}
        >
          All projects (13) <Arrow size={20} />
        </button>
      )}
    </section>
  )
}
