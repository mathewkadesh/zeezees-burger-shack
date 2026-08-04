import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'ghost' | 'link'

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-ember text-white shadow-sm hover:bg-chilli hover:-translate-y-px active:translate-y-0 rounded-md px-6 py-3',
  ghost:
    'border border-grease text-bone hover:border-ember rounded-md px-6 py-3',
  link: 'text-bone underline underline-offset-4 hover:text-ember',
}

const SHARED =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-body text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-[var(--dur-fast)] ease-[var(--ease-sear)] focus-visible:outline-flare focus-visible:outline-2 focus-visible:outline-offset-2'

type CommonProps = {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsAnchor

export function Button({ variant = 'primary', children, className, ...props }: ButtonProps) {
  const classes = cn(SHARED, VARIANT_CLASSES[variant], className)

  if ('href' in props && props.href) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>
    const isInternal = anchorProps.href!.startsWith('/') && !anchorProps.target

    if (isInternal) {
      return (
        <Link className={classes} to={anchorProps.href!}>
          {children}
        </Link>
      )
    }

    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
