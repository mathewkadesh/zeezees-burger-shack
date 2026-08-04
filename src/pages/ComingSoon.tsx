import { SectionHeading } from '../components/ui/SectionHeading'

export function ComingSoon({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow={eyebrow} body="This page is being built next — check back soon.">
        {title}
      </SectionHeading>
    </div>
  )
}
