import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { ORDER_URL, PHONE, PHONE_TEL } from '../../config/site'
import { Button } from '../ui/Button'

export function MobileOrderBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const pastThreshold = window.scrollY > window.innerHeight * 0.4
      const nearFooter =
        window.scrollY + window.innerHeight > document.body.scrollHeight - 220
      setVisible(pastThreshold && !nearFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="border-grease bg-coal fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
      <Button href={ORDER_URL} target="_blank" rel="noreferrer" className="flex-[7] justify-center">
        Order Online
      </Button>
      <Button
        href={`tel:${PHONE_TEL}`}
        variant="ghost"
        aria-label={`Call ${PHONE}`}
        className="flex-[3] justify-center"
      >
        <Phone aria-hidden="true" size={18} strokeWidth={1.5} />
      </Button>
    </div>
  )
}
