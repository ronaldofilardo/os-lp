'use client'

import { useEffect, useRef } from 'react'
import type { ProjectDTO } from '@/types'
import { useInView } from '@/hooks/useInView'
import { ProjectLink } from './ProjectLink'

interface ProjectMediaProps {
  readonly project: ProjectDTO
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function ProjectMedia({ project }: ProjectMediaProps): React.JSX.Element {
  const [containerRef, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 })
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || prefersReducedMotion()) return
    if (isInView && typeof video.play === 'function') {
      const result = video.play()
      if (result && typeof result.catch === 'function') result.catch(() => {})
      return
    }
    if (!isInView && typeof video.pause === 'function') video.pause()
  }, [isInView])

  if (project.video) {
    const videoNode = (
      <video
        ref={videoRef}
        src={project.video}
        poster={project.logo}
        loop
        muted
        playsInline
        preload="none"
        aria-label={`Demonstração ${project.displayName}`}
        className="max-h-24 md:max-h-28 max-w-[85%] object-contain rounded transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
      />
    )
    return (
      <div ref={containerRef} className="relative z-10 w-full h-full flex items-center justify-center p-2">
        {project.url ? (
          <ProjectLink
            href={project.url}
            className="flex items-center justify-center w-full h-full"
            ariaLabel={`Acessar ${project.displayName}`}
          >
            {videoNode}
          </ProjectLink>
        ) : (
          videoNode
        )}
      </div>
    )
  }

  if (project.logo) {
    const imgNode = (
      <img
        src={project.logo}
        alt={`Logo ${project.displayName}`}
        width={240}
        height={80}
        loading="lazy"
        decoding="async"
        className="max-h-20 max-w-[80%] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm rounded"
      />
    )
    return (
      <div className="relative z-10 w-full h-full flex items-center justify-center p-2">
        {project.url ? (
          <ProjectLink
            href={project.url}
            className="flex items-center justify-center w-full h-full"
            ariaLabel={`Acessar ${project.displayName}`}
          >
            {imgNode}
          </ProjectLink>
        ) : (
          imgNode
        )}
      </div>
    )
  }

  return (
    <div className="relative z-10 flex flex-col items-center justify-center">
      <span aria-hidden="true" translate="no" className="material-symbols-outlined text-slate-400 text-[32px] mb-1">
        query_stats
      </span>
      <span className="text-sm text-slate-500">Sistema Sob Medida</span>
    </div>
  )
}
