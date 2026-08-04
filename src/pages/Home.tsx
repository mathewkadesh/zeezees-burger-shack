import { Hero } from '../components/sections/Hero'
import { SignatureRow } from '../components/sections/SignatureRow'
import { HowToOrder } from '../components/sections/HowToOrder'
import { Reviews } from '../components/sections/Reviews'
import { FindUs } from '../components/sections/FindUs'
import { InstagramGrid } from '../components/sections/InstagramGrid'
import { FoodIconPattern } from '../components/sections/FoodIconPattern'

export function Home() {
  return (
    <>
      <Hero />
      <div className="relative isolate overflow-hidden">
        <FoodIconPattern />
        <div className="relative">
          <SignatureRow />
          <HowToOrder />
        </div>
      </div>
      <Reviews />
      <InstagramGrid />
      <FindUs />
    </>
  )
}
