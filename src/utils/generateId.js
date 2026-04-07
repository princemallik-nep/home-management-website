import { getAppointments } from './localStorage'

// Generates a sequential booking ID like BK006
export function generateBookingId() {
  const all = getAppointments()
  const nums = all
    .map(a => parseInt(a.id.replace('BK', ''), 10))
    .filter(n => !isNaN(n))
  const next = nums.length ? Math.max(...nums) + 1 : 1
  return 'BK' + String(next).padStart(3, '0')
}
