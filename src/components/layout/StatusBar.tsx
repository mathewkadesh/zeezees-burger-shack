import { useEffect, useState } from 'react'
import { isOpenNow } from '../../config/hours'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { cn } from '../../lib/cn'

export function StatusBar({ className }: { className?: string }) {
  const [status, setStatus] = useState(() => isOpenNow())
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const id = setInterval(() => setStatus(isOpenNow()), 30_000)
    return () => clearInterval(id)
  }, [])

  const label = status.open
    ? `Open now · closes ${status.closesAt}`
    : `Closed · opens ${status.opensDay === 'today' ? 'today' : status.opensDay} ${status.opensAt}`

  return (
    <div className={cn('border-grease bg-soot border-b', className)}>
      <p className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] sm:px-6">
        <span
          aria-hidden="true"
          className={cn(
            'inline-block h-2 w-2 rounded-full',
            status.open ? 'bg-pickle' : 'bg-ash',
            status.open && !reducedMotion && 'animate-pulse',
          )}
        />
        <span className={status.open ? 'text-pickle' : 'text-ash'}>{label}</span>
      </p>
    </div>
  )
}
