import { HOURS } from '../../config/hours'
import { ADDRESS, FHRS_URL, PHONE, PHONE_TEL } from '../../config/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'

const DAY_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${ADDRESS.line1}, ${ADDRESS.city}, ${ADDRESS.postcode}`,
)}`

export function FindUs() {
  return (
    <section className="bg-soot px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Find us">Hotel Street, Coalville</SectionHeading>
          <p className="mt-4 font-body text-sm text-bone">
            {ADDRESS.line1}
            <br />
            {ADDRESS.city}, {ADDRESS.county}
            <br />
            {ADDRESS.postcode}
          </p>
          <p className="mt-3 font-mono text-sm text-bone">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-ember">
              {PHONE}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={directionsUrl} target="_blank" rel="noreferrer" variant="ghost">
              Get directions
            </Button>
          </div>
          <a
            href={FHRS_URL}
            target="_blank"
            rel="noreferrer"
            className="text-ash hover:text-bone mt-6 inline-block font-mono text-xs underline underline-offset-4"
          >
            Food hygiene rating
          </a>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ash">Opening hours</p>
          <dl className="border-grease mt-3 divide-y divide-grease border-t border-b">
            {DAY_LABELS.map((label, i) => {
              const hours = HOURS[i]
              return (
                <div key={label} className="flex justify-between py-2 font-mono text-sm">
                  <dt className="text-bone">{label}</dt>
                  <dd className="text-ash">{hours ? `${hours.open} – ${hours.close}` : 'Closed'}</dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}
