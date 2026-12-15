import { Fragment, useId, useState } from 'react'
import { ui, useLocale } from '../i18n'
import type { Project } from '../data/projects'
import { LazyVideo } from './LazyVideo'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale()
  const abstractId = useId()
  const [showAbstract, setShowAbstract] = useState(false)

  return (
    <article className="pub-entry">
      {project.video ? (
        <LazyVideo
          src={project.video.src}
          poster={project.video.poster}
          label={`${project.title[locale]} · ${ui.video[locale]}`}
        />
      ) : project.cover ? (
        <img
          className="pub-cover"
          src={project.cover.src}
          width={project.cover.width}
          height={project.cover.height}
          alt={project.cover.alt[locale]}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="pub-thumb"
          style={{ '--thumb-hue': project.hue } as React.CSSProperties}
          aria-hidden="true"
        >
          <span>{project.thumb}</span>
        </div>
      )}

      <div className="pub-body">
        <h3 className="pub-title">{project.title[locale]}</h3>
        <p className="pub-tagline">{project.tagline[locale]}</p>

        <p className="pub-tech">
          <strong>{ui.stack[locale]}</strong>{' '}
          <span>
            {project.tech.map((term, i) => (
              <Fragment key={term}>
                {i > 0 && (locale === 'zh' ? '、' : ', ')}
                <span className="tech-term">{term}</span>
              </Fragment>
            ))}
          </span>
        </p>

        {(project.links.length > 0 || project.abstract || project.note) && (
          <p className="pub-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label[locale]}
              </a>
            ))}
            {project.abstract && (
              <button
                type="button"
                aria-expanded={showAbstract}
                aria-controls={abstractId}
                onClick={() => setShowAbstract((open) => !open)}
              >
                {showAbstract ? ui.hideAbstract[locale] : ui.abstract[locale]}
              </button>
            )}
            {project.note && <i className="pub-note">{project.note[locale]}</i>}
          </p>
        )}
      </div>

      {project.abstract && (
        <p className="pub-abstract" id={abstractId} hidden={!showAbstract}>
          {project.abstract[locale]}
        </p>
      )}
    </article>
  )
}
