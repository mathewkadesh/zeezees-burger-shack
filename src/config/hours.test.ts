import { describe, expect, it } from 'vitest'
import { isOpenNow } from './hours'

// January 2026 falls under GMT (UTC+0), so Europe/London wall-clock time
// equals UTC here — no DST offset to account for.
// 2026-01-05 = Monday, 2026-01-02 = Friday, 2026-01-03 = Saturday, 2026-01-04 = Sunday.
const london = (y: number, m: number, d: number, h: number, min: number) =>
  new Date(Date.UTC(y, m - 1, d, h, min))

describe('isOpenNow', () => {
  it('is closed one minute before opening', () => {
    const status = isOpenNow(london(2026, 1, 5, 15, 59))
    expect(status).toEqual({ open: false, opensAt: '16:00', opensDay: 'today' })
  })

  it('is open exactly at opening time', () => {
    const status = isOpenNow(london(2026, 1, 5, 16, 0))
    expect(status).toEqual({ open: true, closesAt: '21:30' })
  })

  it('is open one minute before closing (weekday)', () => {
    const status = isOpenNow(london(2026, 1, 5, 21, 29))
    expect(status).toEqual({ open: true, closesAt: '21:30' })
  })

  it('is closed exactly at the weekday closing time and rolls to the next day', () => {
    const status = isOpenNow(london(2026, 1, 5, 21, 30))
    expect(status).toEqual({ open: false, opensAt: '16:00', opensDay: 'Tuesday' })
  })

  it('respects the later Friday/Saturday closing time', () => {
    const status = isOpenNow(london(2026, 1, 2, 21, 59))
    expect(status).toEqual({ open: true, closesAt: '22:00' })
  })

  it('is closed exactly at the Saturday closing time and rolls to Sunday', () => {
    const status = isOpenNow(london(2026, 1, 3, 22, 0))
    expect(status).toEqual({ open: false, opensAt: '18:00', opensDay: 'Sunday' })
  })

  it('is closed just after midnight on Sunday, ahead of the later Sunday opening', () => {
    const status = isOpenNow(london(2026, 1, 4, 0, 0))
    expect(status).toEqual({ open: false, opensAt: '18:00', opensDay: 'today' })
  })

  it('is closed exactly at the Sunday closing time and rolls into Monday', () => {
    const status = isOpenNow(london(2026, 1, 4, 21, 30))
    expect(status).toEqual({ open: false, opensAt: '16:00', opensDay: 'Monday' })
  })

  it('is closed in the last minute before midnight, still expecting Monday', () => {
    const status = isOpenNow(london(2026, 1, 4, 23, 59))
    expect(status).toEqual({ open: false, opensAt: '16:00', opensDay: 'Monday' })
  })
})
