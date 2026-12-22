import { createFileRoute } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { TermsPage } from "@/components/legal/terms"

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: STUDIO_DATA.PAGES.TERMS.TITLE },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.TERMS.DESCRIPTION,
      },
    ],
  }),
  component: TermsPage,
})
