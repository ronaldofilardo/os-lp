import { AppIcon } from '@/common/icons'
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
      <div className="skeuo-card h-full rounded-2xl overflow-hidden flex flex-col hover:border-sky-300 dark:hover:border-sky-400/60 transition-colors duration-200">
        <div className="h-32 md:h-40 bg-[#f8fafc] dark:bg-[#051321] flex items-center justify-center p-4 border-b border-slate-100 dark:border-outline-variant/40 relative text-center overflow-hidden group">
          <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-gradient-to-br from-sky-100 via-transparent to-emerald-100 dark:from-sky-500/20 dark:to-emerald-500/20" />
          <ProjectMedia project={project} />
          <span className="absolute top-3 right-3 flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-100 z-20 bg-white/90 dark:bg-[#071a2d]/90 px-2 py-0.5 rounded backdrop-blur-sm border border-slate-200 dark:border-outline-variant/60">
            <span className={`w-2 h-2 rounded-full ${statusDotMapLight[project.statusVariant]}`} />
            {project.statusLabel}
          </span>
        </div>
        <div className="p-space-lg flex flex-col gap-space-sm">
          <div className="flex items-center justify-between gap-2">
            {project.url ? (
              <ProjectLink
                href={project.url}
                className="text-lg font-semibold text-slate-900 dark:text-slate-50 hover:text-sky-600 dark:hover:text-sky-300 transition-colors inline-flex items-center gap-1.5 group/link"
              >
                <span>{project.displayName}</span>
                <AppIcon name={isInternal ? 'arrow_forward' : 'open_in_new'} className="text-[16px] text-slate-400 dark:text-slate-300 group-hover/link:text-sky-600 dark:group-hover/link:text-sky-300 transition-colors" />
              </ProjectLink>
            ) : (
              <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">{project.displayName}</span>
            )}
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide shrink-0 ${sectorColors}`}>
              {project.sectorLabel}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{firstSentence(project.summary)}</p>
          {project.url && (
            <ProjectLink
              href={project.url}
              className="inline-flex items-center gap-1 text-sm font-medium text-sky-700 dark:text-sky-300 hover:underline mt-1 w-fit"
            >
              <span>{isInternal ? 'Ver landing page' : 'Acessar plataforma'}</span>
              <AppIcon name={isInternal ? 'arrow_forward' : 'arrow_outward'} className="text-[14px]" />
            </ProjectLink>
          )}
        </div>
      </div>
    </TiltCard>
  )
}
