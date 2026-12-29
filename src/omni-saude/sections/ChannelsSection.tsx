import { AppIcon } from '@/common/icons'
import { Reveal } from '@/motion/Reveal'
import {
  CONTATO_CHANNELS,
  CONTATO_CHANNELS_SECTION,
  CONTATO_HOURS,
} from '@/omni-saude/data/contato'

export function ChannelsSection(): React.JSX.Element {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal className="max-w-2xl mb-space-xl">
          <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
            {CONTATO_CHANNELS_SECTION.title}
          </h2>
          <p className="text-body-md text-slate-600 dark:text-slate-300 mt-space-xs">{CONTATO_CHANNELS_SECTION.description}</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
          {CONTATO_CHANNELS.map((channel) => (
            <Reveal key={channel.label} className="h-full">
              <a
                href={channel.href}
                className="skeuo-card h-full rounded-2xl p-6 flex items-start gap-space-sm hover:-translate-y-1 transition-transform"
              >
                <span className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-400/35 flex items-center justify-center shrink-0">
                  <AppIcon name={channel.icon} className="text-[22px]" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-label-caps text-label-caps uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {channel.label}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">{channel.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-space-md">
          <p className="flex items-center gap-space-xs text-body-md text-slate-600 dark:text-slate-300">
            <AppIcon name="schedule" className="text-[18px] text-emerald-600 dark:text-emerald-400" />
            <span>{CONTATO_HOURS}</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
