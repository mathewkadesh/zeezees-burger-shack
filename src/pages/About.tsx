import { ADDRESS } from '../config/site'
import { withBase } from '../lib/withBase'
import { SectionHeading } from '../components/ui/SectionHeading'

export function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading as="h1" eyebrow="About" body={`Zeezees Burger Shack serves homemade smash burgers, marinaded chicken and loaded fries from ${ADDRESS.line1}, ${ADDRESS.city}.`}>The Shack's Story</SectionHeading>
      <section className="mt-12 grid overflow-hidden rounded-xl border border-grease bg-white shadow-[0_12px_38px_rgba(63,39,24,0.08)] md:grid-cols-[0.9fr_1.1fr]">
        <img
          src={withBase('/images/zeezees/about/founder-portrait.webp')}
          alt="Founder of ZeeZee's Burger Shack"
          width={1200}
          height={1800}
          decoding="async"
          className="aspect-[4/5] h-full w-full object-cover object-top"
        />
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ember">Meet the founder</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,5vw,3.75rem)] font-black leading-none uppercase tracking-tight text-inkl">Built with flavour and ambition</h2>
          <p className="mt-5 max-w-[54ch] font-body text-base leading-relaxed text-bone">ZeeZee&rsquo;s was created with a simple idea: serve generous, freshly prepared food that people genuinely look forward to. From the first smash on the grill to the final loaded-fries topping, every order should feel bold, welcoming and worth coming back for.</p>
          <p className="mt-4 max-w-[54ch] font-body text-base leading-relaxed text-ash">That independent spirit still shapes the shack today&mdash;local, hands-on and always looking for a better way to serve Coalville.</p>
        </div>
      </section>
      <section className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <img src={withBase('/images/zeezees/about/cooked-to-order-flat-top.webp')} alt="Smash patties cooking on a stainless-steel flat-top grill" width={1600} height={1200} decoding="async" className="aspect-4/3 w-full rounded-md object-cover" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-ember">Cooked to order</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold uppercase tracking-tight text-bone">Fresh off the flat-top</h2>
          <p className="mt-4 max-w-[52ch] font-body text-base leading-relaxed text-bone">Our food is made to order, with smash patties seared for crisp edges and loaded fries finished for collection or delivery.</p>
          <p className="text-ash mt-4 font-body text-xs">This temporary AI-created kitchen image will be replaced with authentic client photography.</p>
        </div>
      </section>
    </div>
  )
}
