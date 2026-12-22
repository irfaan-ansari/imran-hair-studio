import { createFileRoute } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { PrivacyPage } from "@/components/legal/privacy"

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: STUDIO_DATA.PAGES.PRIVACY.TITLE },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.PRIVACY.DESCRIPTION,
      },
    ],
  }),
  component: PrivacyPage,
})
