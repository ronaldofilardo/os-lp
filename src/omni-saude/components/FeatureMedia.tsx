import { AppIcon, type IconName } from '@/common/icons'

export interface FeatureRowMedia {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

export function FeatureMedia({
  icon,
  image,
}: {
  readonly icon?: IconName | undefined
  readonly image?: FeatureRowMedia | undefined
}): React.JSX.Element | null {
  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto rounded-2xl border border-slate-200 dark:border-outline-variant/50 shadow-lg object-cover"
      />
    )
  }
  if (!icon) return null
  return (
    <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-100 to-emerald-100 dark:from-[#0b2d4d] dark:to-[#0b2f3a] border border-sky-200 dark:border-outline-variant/50 flex items-center justify-center text-sky-700 dark:text-sky-300">
      <AppIcon name={icon} className="text-[32px]" />
    </span>
  )
}
