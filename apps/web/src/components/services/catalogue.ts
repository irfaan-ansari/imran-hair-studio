import { STUDIO_DATA } from "@/data/studio-data"

export type Category = (typeof STUDIO_DATA.CATEGORIES)[number]
export type Choice = { category: Category; service: Category["ITEMS"][number] }
export type ChoiceProps = {
  choice: Choice
  onChoiceChange: (choice: Choice) => void
}

export const menu: Choice[] = STUDIO_DATA.CATEGORIES.flatMap((category) =>
  category.ITEMS.map((service) => ({ category, service }))
)

export function rateLabel({ service }: Choice) {
  return (
    "From ₹" +
    service.PRICE_INR.toLocaleString("en-IN") +
    " · ~" +
    service.MINUTES +
    " min"
  )
}
