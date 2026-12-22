import { menu, type Choice } from "@/components/services/catalogue"

export const spaChoices = menu.filter(
  ({ service }) => service.NAME === "Hair Spa"
)
export const savings = 100
const start = new Date(2026, 11, 23)
const end = new Date(2027, 0, 31)
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
})
export const offerDates =
  dateFormat.format(start) + " to " + dateFormat.format(end)

export function spaOffer(choice: Choice, date: Date) {
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  if (
    day < start ||
    day > end ||
    !spaChoices.some(
      (item) =>
        item.category.SLUG === choice.category.SLUG &&
        item.service.NAME === choice.service.NAME
    )
  )
    return null
  return (
    "Winter hair spa: \u20b9" +
    savings +
    " off, from \u20b9" +
    (choice.service.PRICE_INR - savings).toLocaleString("en-IN")
  )
}
export function offerEnded(now: Date) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()) > end
}
