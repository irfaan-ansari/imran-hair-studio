import { STUDIO_DATA } from "@/data/studio-data"

// Calendar days and opening hours follow the studio's clock in India (UTC+05:30).
export function studioNow(timestamp = Date.now()) {
  const ist = new Date(timestamp + 330 * 60_000)
  return new Date(
    ist.getUTCFullYear(),
    ist.getUTCMonth(),
    ist.getUTCDate(),
    ist.getUTCHours(),
    ist.getUTCMinutes()
  )
}

export function bookingHours(date: Date, minutes: number, now: Date) {
  const { OPEN, CLOSE } =
    STUDIO_DATA.BUSINESS.HOURS_BY_DAY[(date.getDay() + 6) % 7]
  const hours: number[] = []
  for (let hour = OPEN; hour * 60 + minutes <= CLOSE * 60; hour++) {
    const start = new Date(date)
    start.setHours(hour, 0, 0, 0)
    if (start > now) hours.push(hour)
  }
  return hours
}

export function formatHour(hour: number) {
  return (hour % 12 || 12) + ":00 " + (hour < 12 ? "AM" : "PM")
}
