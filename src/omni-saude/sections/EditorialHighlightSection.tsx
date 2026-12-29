import { Reveal } from '@/motion/Reveal'
import { EditorialPhotoFrame, type EditorialPhoto } from '@/omni-saude/components/EditorialPhotoFrame'

interface EditorialHighlightSectionProps {
  readonly title: string
  readonly description: string
  readonly points: readonly string[]
  readonly photo: EditorialPhoto
  readonly aspectClass?: string | undefined
  readonly maxWidthClass?: string | undefined
  readonly surface?: 'tint' | 'white' | undefined
  readonly reverse?: boolean | undefined
}

export function EditorialHighlightSection({
  title,
  description,
  points,
  photo,
  aspectClass = 'aspect-[4/5]',
  maxWidthClass = 'w-full',
  surface = 'tint',
  reverse = false,
}: EditorialHighlightSectionProps): React.JSX.Element {
  const sectionClass =
    surface === 'white'
      ? 'py-12 md:py-16 bg-white dark:bg-[#071a2d] border-y border-slate-200 dark:border-outline-variant/40'
      : 'py-12 md:py-16'

  return (
    <section className={sectionClass}>
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className={`lg:col-span-6 flex flex-col gap-space-sm ${reverse ? 'lg:order-2' : ''}`}>
            <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {title}
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
            <ul className="flex flex-col gap-space-xs list-none m-0 p-0 mt-2">
              {points.map((point) => (
                <li key={point} className="text-body-md text-slate-700 dark:text-slate-200 leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delayMs={100} className={`lg:col-span-6 flex justify-center ${reverse ? 'lg:order-1' : ''}`}>
            <EditorialPhotoFrame {...photo} aspectClass={aspectClass} maxWidthClass={maxWidthClass} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
