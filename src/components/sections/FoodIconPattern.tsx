import { Beef, ChefHat, CupSoda, Flame, Sandwich, UtensilsCrossed } from 'lucide-react'

const ICONS = [
  { Icon: Sandwich, className: 'left-[4%] top-[8%] rotate-[-12deg]' },
  { Icon: Flame, className: 'left-[29%] top-[55%] rotate-[8deg]' },
  { Icon: CupSoda, className: 'left-[52%] top-[12%] rotate-[10deg]' },
  { Icon: Beef, className: 'left-[76%] top-[58%] rotate-[-8deg]' },
  { Icon: ChefHat, className: 'right-[4%] top-[10%] rotate-[12deg]' },
  { Icon: UtensilsCrossed, className: 'right-[30%] top-[68%] rotate-[-10deg]' },
]

export function FoodIconPattern() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {ICONS.map(({ Icon, className }, index) => (
        <Icon
          key={index}
          strokeWidth={1.15}
          className={`absolute h-16 w-16 text-ember/[0.065] sm:h-24 sm:w-24 ${className}`}
        />
      ))}
    </div>
  )
}
