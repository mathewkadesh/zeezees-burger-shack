import { useState } from 'react'
import { MENU } from '../data/menu'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MenuItemRow } from '../components/menu/MenuItemRow'
import { Button } from '../components/ui/Button'
import { ORDER_URL } from '../config/site'

export function Menu() {
  const [activeSlug, setActiveSlug] = useState(MENU[0].slug)
  const activeCategory = MENU.find((category) => category.slug === activeSlug) ?? MENU[0]
  const activeIndex = MENU.findIndex((category) => category.slug === activeCategory.slug)

  return (
    <div className="pb-20">
      <header className="border-b border-grease bg-white px-4 py-10 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <SectionHeading
            as="h1"
            eyebrow="Made fresh in Coalville"
            body="Big burgers, properly loaded fries and boxes built for sharing. Every listing shows exactly what is included."
          >
            The Menu
          </SectionHeading>
          <Button href={ORDER_URL} target="_blank" rel="noreferrer">Start an order</Button>
        </div>
      </header>

      <nav
        aria-label="Menu categories"
        className="sticky top-[4.25rem] z-30 border-b border-grease bg-white/95 shadow-sm backdrop-blur lg:hidden"
      >
        <div className="mx-auto flex max-w-6xl snap-x gap-2 overflow-x-auto px-3 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {MENU.map((category) => (
            <button
              type="button"
              key={category.slug}
              onClick={() => setActiveSlug(category.slug)}
              aria-pressed={category.slug === activeCategory.slug}
              className={`min-h-11 shrink-0 snap-start rounded-full border px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.06em] transition-colors ${category.slug === activeCategory.slug ? 'border-ember bg-ember text-white' : 'border-grease bg-coal text-inkl hover:border-ember'}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-8 px-2.5 py-8 min-[390px]:px-3 sm:px-6 sm:py-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10 lg:py-16">
        <aside className="sticky top-[calc(3.5rem+3.5rem)] hidden overflow-hidden rounded-xl border border-grease bg-white shadow-[0_12px_35px_rgba(63,39,24,0.08)] lg:block">
          <p className="border-b border-grease px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ash">Menu categories</p>
          <nav aria-label="Desktop menu categories" className="p-2">
            {MENU.map((category, index) => (
              <button
                type="button"
                key={category.slug}
                onClick={() => setActiveSlug(category.slug)}
                aria-pressed={category.slug === activeCategory.slug}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left font-body text-sm font-bold transition-colors ${category.slug === activeCategory.slug ? 'bg-ember text-white' : 'text-inkl hover:bg-coal hover:text-ember'}`}
              >
                <span>{category.name}</span>
                <span className={`font-mono text-[10px] ${category.slug === activeCategory.slug ? 'text-white/75' : 'text-ash'}`}>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section id="active-menu-category" key={activeCategory.slug} aria-live="polite" className="min-w-0 scroll-mt-32">
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ember">{String(activeIndex + 1).padStart(2, '0')}</p>
              <h2 className="mt-1 font-display text-[clamp(1.8rem,5vw,3.75rem)] font-black leading-none tracking-tight text-inkl uppercase">{activeCategory.name}</h2>
              {activeCategory.blurb && <p className="mt-2 font-body text-sm text-ash">{activeCategory.blurb}</p>}
            </div>
            <span className="hidden font-mono text-xs uppercase tracking-[0.1em] text-ash sm:block">{activeCategory.items.length} items</span>
          </div>
          <ul className="grid grid-cols-2 gap-2 min-[390px]:gap-3 sm:gap-5 xl:grid-cols-3">
            {activeCategory.items.map((item) => <MenuItemRow key={item.slug} item={item} />)}
          </ul>
          <p className="mt-6 border-t border-grease pt-5 font-body text-xs text-ash">Allergen information can change. Please speak to the team before ordering if you have an allergy or intolerance.</p>
        </section>
      </div>
    </div>
  )
}
