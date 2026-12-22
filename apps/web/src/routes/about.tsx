import { createFileRoute } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { AboutPage } from "@/components/about/about-page"

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: STUDIO_DATA.PAGES.ABOUT.TITLE },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.ABOUT.DESCRIPTION,
      },
    ],
  }),
  component: AboutPage,
})
