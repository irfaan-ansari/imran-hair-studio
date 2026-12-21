export const styleDetails = [
  [
    "Haircuts & styling",
    "taper",
    "From a close taper to long layers, we shape your cut around your texture and daily routine.",
  ],
  [
    "Hair colour",
    "colour",
    "Bring a reference shade and we’ll talk through highlights, all-over colour and upkeep.",
  ],
  [
    "Hair care",
    "care",
    "Talk to a stylist about dryness, frizz or damage and choose a treatment for your hair.",
  ],
  [
    "Blowouts & waves",
    "waves",
    "Choose a sleek finish, soft volume or loose waves for your next occasion.",
  ],
]
const locationQuery = encodeURIComponent(
  "Imran Hair Studio, Mithanpura Chowk, Muzaffarpur, Bihar"
)
export const maps =
  "https://www.google.com/maps/search/?api=1&query=" + locationQuery
export const mapEmbed =
  "https://www.google.com/maps?q=" + locationQuery + "&z=16&output=embed"
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" + locationQuery
export function book(service = "a salon appointment") {
  return (
    "https://wa.me/919958367688?text=" +
    encodeURIComponent(
      "Hi Imran Hair Studio! I’d like to book " +
        service +
        ". What times are available?"
    )
  )
}
