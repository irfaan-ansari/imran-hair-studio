import { STUDIO_DATA } from "@/data/studio-data"

const { BUSINESS, BOOKING } = STUDIO_DATA
export const phoneNumber = BUSINESS.PHONE.replaceAll(" ", "")
export const phoneLink = "tel:" + phoneNumber
export const address = BUSINESS.STREET + ", " + BUSINESS.CITY
const locationQuery = encodeURIComponent(
  [BUSINESS.NAME, address, BUSINESS.REGION].join(", ")
)
export const maps = BUSINESS.GOOGLE_LISTING
export const mapEmbed = maps + "&output=embed&hl=en"
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  locationQuery +
  "&destination_place_id=" +
  BUSINESS.GOOGLE_PLACE_ID
export const writeReview =
  "https://search.google.com/local/writereview?placeid=" +
  BUSINESS.GOOGLE_PLACE_ID

export function whatsapp(message: string) {
  return (
    "https://wa.me/" +
    phoneNumber.replace(/^\+/, "") +
    "?text=" +
    encodeURIComponent("Hi " + BUSINESS.NAME + "! " + message)
  )
}
export function book(service = BOOKING.DEFAULT_SERVICE) {
  return whatsapp(BOOKING.REQUEST + " " + service + ". " + BOOKING.AVAILABILITY)
}
