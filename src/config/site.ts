export const SITE_NAME = "ZeeZee's Burger Shack"
export const SITE_URL = 'https://www.zeezeescoalville.co.uk'

export const ORDER_URL = 'https://www.zeezeescoalville.co.uk/s/order'
export const PHONE = '01530 229 691'
export const PHONE_TEL = '+441530229691'
export const EMAIL = 'support@zeezeescoalville.co.uk'
export const ADDRESS = {
  line1: '10 Hotel Street',
  city: 'Coalville',
  county: 'Leicestershire',
  postcode: 'LE67 3EP',
} as const

export const FHRS_ID = '1759433' // ratings.food.gov.uk/business/1759433
export const FHRS_URL = `https://ratings.food.gov.uk/business/${FHRS_ID}`

export const SOCIALS = {
  instagram: 'https://www.instagram.com/zeezees_burger_shack',
  facebook: 'https://facebook.com/p/Zeezees-61564041554900',
} as const

// TODO: verify each aggregator URL is live before launch — Uber Eats was
// showing as unavailable at time of writing.
export const AGGREGATORS = [
  { name: 'Deliveroo', url: 'https://deliveroo.co.uk' },
  { name: 'Just Eat', url: 'https://www.just-eat.co.uk' },
  { name: 'Uber Eats', url: 'https://www.ubereats.com' },
  { name: 'Foodhub', url: 'https://www.foodhub.co.uk' },
] as const
