import { createFileRoute } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { PricingPage } from "@/components/services/pricing-page"

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      {
        title: STUDIO_DATA.PAGES.PRICING.TITLE,
      },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.PRICING.DESCRIPTION,
      },
    ],
  }),
  component: PricingPage,
})
