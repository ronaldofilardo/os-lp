import { ICON_MAP, type IconName } from './iconMap'

export interface AppIconProps {
  readonly name: IconName
  readonly className?: string
  readonly strokeWidth?: number
}

const BASE_ICON_CLASS = 'inline-block w-[1em] h-[1em] shrink-0 align-middle'

export function AppIcon({
  name,
  className = '',
  strokeWidth = 1.75,
}: AppIconProps): React.JSX.Element {
  const LucideGlyph = ICON_MAP[name]
  const classes = className ? `${BASE_ICON_CLASS} ${className}` : BASE_ICON_CLASS
  return (
    <LucideGlyph
      aria-hidden="true"
      strokeWidth={strokeWidth}
      className={classes}
    />
  )
}
