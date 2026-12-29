import { AppIcon, type IconName } from '@/common/icons'
interface ProblemCardProps {
  readonly icon: IconName
  readonly title: string
  readonly description: string
  readonly theme?: 'dark' | 'light'
}

export function ProblemCard({ icon, title, description, theme = 'dark' }: ProblemCardProps): JSX.Element {
  const light = theme === 'light'

  return (
    <div
      className={
        light
          ? 'group h-full p-space-lg rounded-2xl skeuo-card flex flex-col gap-space-sm hover:border-rose-300 dark:hover:border-rose-400/50 hover:-translate-y-1 transition-[border-color,transform] duration-200'
          : 'group h-full p-space-lg rounded-2xl bg-surface-container-low border border-outline-variant/40 flex flex-col gap-space-sm hover:border-error/50 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(255,180,171,0.12)] transition-[border-color,box-shadow,transform] duration-300'
      }
    >
      <div
        className={
          light
            ? 'pop-icon skeuo-chip w-12 h-12 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform duration-200'
            : 'pop-icon w-12 h-12 rounded-xl bg-error-container/20 flex items-center justify-center text-error group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300'
        }
      >
        <AppIcon name={icon} className="text-[24px]" />
      </div>
      <h3 className={light ? 'text-lg font-semibold text-slate-900 dark:text-slate-100' : 'font-headline-sm text-headline-sm text-on-surface'}>
        {title}
      </h3>
      <p className={light ? 'text-sm text-slate-600 dark:text-slate-300 leading-relaxed' : 'font-body-sm text-body-sm text-on-surface-variant'}>
        {description}
      </p>
    </div>
  )
}
