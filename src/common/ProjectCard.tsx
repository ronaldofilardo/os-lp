import type { ProjectDTO } from '@/types'
import { TiltCard } from '@/motion/TiltCard'
import { firstSentence } from './firstSentence'
import { isInternalHref, ProjectLink } from './ProjectLink'
import { ProjectMedia } from './ProjectMedia'
import { sectorColorMapLight, statusDotMapLight } from './projectStyles'

interface ProjectCardProps {
  readonly project: ProjectDTO
}

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const sectorColors = sectorColorMapLight[project.sectorColor]
  const isInternal = project.url !== undefined && isInternalHref(project.url)

  return (
    <TiltCard className="h-full rounded-2xl">
      <div className="skeuo-card h-full rounded-2xl overflow-hidden flex flex-col hover:border-sky-300 transition-colors duration-200">
        <div className="h-32 md:h-40 bg-[#f8fafc] flex items-center justify-center p-4 border-b border-slate-100 relative text-center overflow-hidden group">
          <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-sky-100 via-transparent to-emerald-100" />
          <ProjectMedia project={project} />
          <span className="absolute top-3 right-3 flex items-center gap-1.5 text-xs text-slate-600 z-20 bg-white/90 px-2 py-0.5 rounded backdrop-blur-sm border border-slate-200">
            <span className={`w-2 h-2 rounded-full ${statusDotMapLight[project.statusVariant]}`} />
            {project.statusLabel}
          </span>
        </div>
        <div className="p-space-lg flex flex-col gap-space-sm">
          <div className="flex items-center justify-between gap-2">
            {project.url ? (
              <ProjectLink
                href={project.url}
                className="text-lg font-semibold text-slate-900 hover:text-sky-600 transition-colors inline-flex items-center gap-1.5 group/link"
              >
                <span>{project.displayName}</span>
                <span
                  aria-hidden="true"
                  translate="no"
                  className="material-symbols-outlined text-[16px] text-slate-400 group-hover/link:text-sky-600 transition-colors"
                >
                  {isInternal ? 'arrow_forward' : 'open_in_new'}
                </span>
              </ProjectLink>
            ) : (
              <span className="text-lg font-semibold text-slate-900">{project.displayName}</span>
            )}
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide shrink-0 ${sectorColors}`}>
              {project.sectorLabel}
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{firstSentence(project.summary)}</p>
          {project.url && (
            <ProjectLink
              href={project.url}
              className="inline-flex items-center gap-1 text-sm font-medium text-sky-700 hover:underline mt-1 w-fit"
            >
              <span>{isInternal ? 'Ver landing page' : 'Acessar plataforma'}</span>
              <span aria-hidden="true" translate="no" className="material-symbols-outlined text-[14px]">
                {isInternal ? 'arrow_forward' : 'arrow_outward'}
              </span>
            </ProjectLink>
          )}
        </div>
      </div>
    </TiltCard>
  )
}
