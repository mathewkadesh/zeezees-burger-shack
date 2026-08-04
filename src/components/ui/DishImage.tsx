import { cn } from '../../lib/cn'
import { withBase } from '../../lib/withBase'

const HATCH_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(45deg, rgba(36,31,28,0.06) 0px, rgba(36,31,28,0.06) 2px, transparent 2px, transparent 4px)',
}

type DishImageProps = {
  src?: string
  alt: string
  name: string
  className?: string
}

export function DishImage({ src, alt, name, className }: DishImageProps) {
  if (src) {
    return (
      <img
        src={withBase(src)}
        alt={alt}
        width={1200}
        height={1200}
        loading="lazy"
        decoding="async"
        className={cn('aspect-square w-full rounded-md object-cover', className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'bg-paper relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-md',
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0" style={HATCH_STYLE} />
      <span aria-hidden="true" className="text-inkl relative font-display text-6xl font-black opacity-25">
        {name.charAt(0).toUpperCase()}
      </span>
    </div>
  )
}
