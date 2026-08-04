import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-24 sm:px-6">
      <h1 className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.88] font-black tracking-tight text-bone">
        404
      </h1>
      <p className="mt-4 font-body text-base text-bone">That one&rsquo;s off the menu.</p>
      <div className="mt-8 flex gap-3">
        <Button href="/menu">See the menu</Button>
        <Button href="/" variant="ghost">
          Home
        </Button>
      </div>
    </div>
  )
}
