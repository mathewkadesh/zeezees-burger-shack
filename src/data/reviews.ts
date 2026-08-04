export type Review = {
  author: string
  quote: string
  rating: 1 | 2 | 3 | 4 | 5
  PLACEHOLDER: boolean
}

// These are NOT real reviews. The client's Facebook page shows 100%
// recommended across 38 reviews, but fabricating testimonial text, names, or
// star counts for a UK business is a CAP Code problem — see the build brief
// §7.6. Every entry here is a placeholder pending real Google/Facebook
// reviews from the client.
//
// TO SWAP IN REAL REVIEWS: replace the entries below with real quotes and
// set PLACEHOLDER to false on each one you've verified against the source.
export const REVIEWS: Review[] = [
  {
    author: 'Placeholder — pending client review',
    quote: '{{CLIENT: paste a real Google or Facebook review here}}',
    rating: 5,
    PLACEHOLDER: true,
  },
  {
    author: 'Placeholder — pending client review',
    quote: '{{CLIENT: paste a real Google or Facebook review here}}',
    rating: 5,
    PLACEHOLDER: true,
  },
  {
    author: 'Placeholder — pending client review',
    quote: '{{CLIENT: paste a real Google or Facebook review here}}',
    rating: 5,
    PLACEHOLDER: true,
  },
]

export const HAS_PLACEHOLDER_REVIEWS = REVIEWS.some((r) => r.PLACEHOLDER)

if (import.meta.env.DEV && HAS_PLACEHOLDER_REVIEWS) {
  console.warn(
    '[reviews] Placeholder review content is in use — replace src/data/reviews.ts with real reviews before launch.',
  )
}
