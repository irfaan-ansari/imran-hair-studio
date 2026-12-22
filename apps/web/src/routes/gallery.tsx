import { createFileRoute } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { GalleryPage } from "@/components/gallery/gallery-page"

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: STUDIO_DATA.PAGES.GALLERY.TITLE },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.GALLERY.DESCRIPTION,
      },
    ],
  }),
  component: GalleryPage,
})
