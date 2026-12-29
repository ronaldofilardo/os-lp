export interface EditorialPhoto {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
  readonly caption?: string | undefined
}

interface EditorialPhotoFrameProps extends EditorialPhoto {
  readonly aspectClass?: string | undefined
  readonly priority?: boolean | undefined
  readonly maxWidthClass?: string | undefined
}

export function EditorialPhotoFrame({
  src,
  alt,
  width,
  height,
  caption,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  maxWidthClass = 'w-full',
}: EditorialPhotoFrameProps): React.JSX.Element {
  return (
    <figure className={`m-0 ${maxWidthClass}`}>
      <div className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-outline-variant/50 bg-slate-100 dark:bg-[#09223b]">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={`w-full ${aspectClass} object-cover block`}
        />
      </div>
      {caption ? (
        <figcaption className="text-body-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
