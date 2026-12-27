import type { LucideIcon } from 'lucide-react'
import { DOMAIN_ICONS } from './domainIcons'
import { NAVIGATION_ICONS } from './navigationIcons'

export const ICON_MAP = {
  ...NAVIGATION_ICONS,
  ...DOMAIN_ICONS,
} as const satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICON_MAP
