import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { useState } from "react"
import { ServiceDialog } from "./service-dialog"
import { StudioPage } from "@/components/layout/page"
import { ServiceFinder } from "@/components/booking/service-finder"

const photos = STUDIO_DATA.GALLERY.PHOTOS
const filters = ["All", ...new Set(photos.map((photo) => photo.GROUP))]

export function GalleryPage() {
  const [filter, setFilter] = useState("All")
  const visible = photos.filter(
    ({ GROUP: group }) => filter === "All" || filter === group
  )
  return (
    <StudioPage
      title={STUDIO_DATA.PAGES.GALLERY.HEADING}
      bookingSection={ServiceFinder}
      image={STUDIO_DATA.PAGES.GALLERY.IMAGE}
      imagePosition="object-[40%_center] md:object-center"
    >
      {() => (
        <section
          aria-label="Style inspiration"
          className="px-2 py-9 md:px-[4.6%] md:py-[5%]"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter gallery"
              className="flex flex-wrap gap-2"
            >
              {filters.map((name) => (
                <Button
                  variant="outline"
                  key={name}
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                  className="h-auto rounded-full border border-neutral-300 px-4 py-3 text-sm hover:border-neutral-900 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
                >
                  {name}
                </Button>
              ))}
            </div>
            <Badge
              variant="secondary"
              role="status"
              className="text-sm text-neutral-600"
            >
              {visible.length} {visible.length === 1 ? "photo" : "photos"}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-7">
            {visible.map(({ TITLE: title, SRC: src }, index) => {
              return (
                <ServiceDialog key={src} photos={visible} startIndex={index}>
                  <button type="button" className="group min-w-0 text-left">
                    <span className="relative block aspect-4/5 overflow-hidden rounded-2xl bg-neutral-200 md:rounded-3xl">
                      <img
                        src={src}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover object-[center_30%] group-hover:brightness-90 motion-safe:transition-[filter]"
                      />
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-1 tracking-tight md:text-xl">
                      {title}
                      <RiArrowRightUpLine
                        aria-hidden="true"
                        className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                      />
                    </span>
                  </button>
                </ServiceDialog>
              )
            })}
          </div>
        </section>
      )}
    </StudioPage>
  )
}
