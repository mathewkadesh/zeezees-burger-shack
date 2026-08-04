import { SectionHeading } from '../ui/SectionHeading'

const STEPS = [
  { number: '01', title: 'Order online or call', body: 'Order through Square or ring the shack directly.' },
  { number: '02', title: 'We smash it fresh', body: 'Nothing is cooked until your order comes in.' },
  { number: '03', title: 'Collect or get it delivered', body: 'Pick up on Hotel Street, or order via an aggregator.' },
]

export function HowToOrder() {
  return (
    <section className="bg-soot px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="How it works">Order to Collection</SectionHeading>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number}>
              <span className="font-mono text-sm text-ash">{step.number}</span>
              <p className="mt-2 font-display text-lg font-extrabold tracking-tight text-bone uppercase">
                {step.title}
              </p>
              <p className="mt-2 font-body text-sm text-bone">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
