import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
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
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div
              role="group"
              aria-label="Filter gallery"
              className="flex flex-wrap gap-1.5 rounded-3xl bg-[#eeede8] p-1.5 lg:rounded-full"
            >
              {filters.map((name) => (
                <Button
                  variant="ghost"
                  key={name}
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                  className="h-10 grow rounded-full px-3 text-neutral-600 hover:bg-white/80 hover:text-primary aria-pressed:bg-primary aria-pressed:text-white aria-pressed:shadow-sm sm:px-5"
                >
                  {name}
                </Button>
              ))}
            </div>
            <span
              role="status"
              className="px-2 text-sm text-neutral-600 tabular-nums"
            >
              {visible.length} {visible.length === 1 ? "photo" : "photos"}
            </span>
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
                        className="size-full object-cover object-[center_30%] group-hover:brightness-90 motion-safe:transition-[scale,filter] motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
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
