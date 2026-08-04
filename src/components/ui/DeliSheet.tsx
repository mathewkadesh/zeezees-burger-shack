import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

// A deckled tear along the top and bottom edges, straight sides. Coordinates
// are in objectBoundingBox space (0–1) so the tear scales with the sheet
// regardless of its actual size.
const TORN_PATH =
  'M0,0.02 L0.05,0 L0.1,0.025 L0.15,0.005 L0.2,0.02 L0.25,0 L0.3,0.03 L0.35,0.01 L0.4,0.02 L0.45,0.005 L0.5,0.025 L0.55,0 L0.6,0.02 L0.65,0.01 L0.7,0.03 L0.75,0.005 L0.8,0.02 L0.85,0 L0.9,0.025 L0.95,0.01 L1,0.02 ' +
  'L1,0.98 ' +
  'L0.95,1 L0.9,0.975 L0.85,1 L0.8,0.98 L0.75,1 L0.7,0.97 L0.65,0.99 L0.6,0.98 L0.55,1 L0.5,0.975 L0.45,1 L0.4,0.99 L0.35,0.98 L0.3,1 L0.25,0.975 L0.2,1 L0.15,0.98 L0.1,1 L0.05,0.975 L0,0.98 ' +
  'Z'

const HATCH_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(45deg, rgba(36,31,28,0.04) 0px, rgba(36,31,28,0.04) 2px, transparent 2px, transparent 4px)',
}

export function DeliSheet({ children, className }: { children: ReactNode; className?: string }) {
  const rawId = useId()
  const clipId = `torn-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <div className={cn('relative', className)}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
          <path d={TORN_PATH} />
        </clipPath>
      </svg>
      <div
        className="bg-paper text-inkl relative overflow-hidden px-6 py-14 sm:px-10 sm:py-16"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={HATCH_STYLE} />
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}
