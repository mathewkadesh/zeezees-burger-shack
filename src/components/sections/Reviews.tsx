import { REVIEWS, HAS_PLACEHOLDER_REVIEWS } from '../../data/reviews'
import { SectionHeading } from '../ui/SectionHeading'

export function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24">
      <SectionHeading eyebrow="What people say">On Hotel Street</SectionHeading>

      {HAS_PLACEHOLDER_REVIEWS && (
        <p className="border-chilli text-chilli mt-4 max-w-[68ch] rounded-md border px-4 py-2 font-mono text-xs">
          Dev notice: placeholder review content — replace before launch.
        </p>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <div key={i} className="border-grease bg-soot rounded-md border p-6">
            <p className="font-mono text-xs text-flare">{'★'.repeat(review.rating)}</p>
            <p className="mt-3 font-body text-sm text-bone italic">&ldquo;{review.quote}&rdquo;</p>
            <p className="mt-4 font-mono text-xs text-ash">{review.author}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
