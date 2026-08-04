import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Eyebrow } from './Eyebrow'

type SectionHeadingProps = {
  eyebrow?: string
  children: ReactNode
  body?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, children, body, className, as = 'h2' }: SectionHeadingProps) {
  const Heading = as
  return (
    <div className={cn('max-w-[68ch]', className)}>
      {eyebrow && <Eyebrow className="mb-2">{eyebrow}</Eyebrow>}
      <Heading
        className={cn(
          'font-display font-extrabold uppercase tracking-tight text-bone',
          as === 'h1'
            ? 'text-[clamp(3rem,9vw,7rem)] leading-[0.88]'
            : 'text-[clamp(1.75rem,3.5vw,2.75rem)]',
        )}
      >
        {children}
      </Heading>
      {body && <p className="mt-4 max-w-[68ch] font-body text-base text-bone">{body}</p>}
    </div>
  )
}
