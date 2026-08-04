export type Offer = {
  code: string
  description: string
  terms?: string
}

// Live promo, taken from the client's own Instagram (which reads "0% OFF YOUR
// ORDER — USE CODE: OFF10" at time of writing — almost certainly a typo for
// 10%; flagged to the client, see the build brief §5).
export const CURRENT_OFFER: Offer = {
  code: 'OFF10',
  description: '10% off your order',
  // TODO: client to confirm exact terms (minimum spend, exclusions, expiry).
}
