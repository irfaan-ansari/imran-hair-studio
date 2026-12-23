import { STUDIO_DATA, type Photo } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import type { ReactElement } from "react"
import { book } from "@/lib/studio-links"
import { useSlide } from "@/components/shared/use-slide"
import { Button } from "@workspace/ui/components/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@workspace/ui/components/dialog"

type GalleryProps = { photos: Photo[]; startIndex: number }

export function ServiceDialog({
  children,
  ...gallery
}: GalleryProps & { children: ReactElement }) {
  return (
    <Dialog>
      <DialogTrigger render={children} />
      <DialogContent className="h-dvh max-w-none gap-0 overflow-hidden rounded-none p-0 sm:max-w-none">
        <PhotoCarousel {...gallery} />
      </DialogContent>
    </Dialog>
  )
}

function PhotoCarousel({ photos, startIndex }: GalleryProps) {
  const { index, setApi } = useSlide(startIndex)
  const { TITLE, GROUP, SRC } = photos[index]!
  return (
    <Carousel
      aria-label="Gallery photos"
      className="min-h-0 min-w-0"
      opts={{
        startIndex,
        loop: photos.length > 1,
        breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
      }}
      setApi={setApi}
    >
      <div className="absolute inset-0 bg-neutral-950 [&>[data-slot=carousel-content]]:h-full">
        <CarouselContent className="ml-0 h-full">
          {photos.map((photo, i) => (
            <CarouselItem
              key={photo.SRC}
              aria-hidden={i !== index}
              className="h-full pl-0"
            >
              <img
                src={photo.SRC}
                alt={photo.TITLE}
                loading={i === index ? "eager" : "lazy"}
                className="size-full object-contain"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {photos.length > 1 && (
          <>
            <CarouselPrevious className="left-3 size-10 rounded-full bg-white text-black" />
            <CarouselNext className="right-3 size-10 rounded-full bg-white text-black" />
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-sm text-white tabular-nums">
              {index + 1} / {photos.length}
            </span>
          </>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-linear-to-t from-black/90 via-black/65 to-transparent px-[4.6%] pt-20 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-white md:pb-10">
        <div aria-live="polite" aria-atomic="true">
          <DialogTitle className="text-3xl tracking-tight md:text-4xl">
            {TITLE}
          </DialogTitle>
          <DialogDescription className="mt-1 text-white/90">
            {GROUP} &middot;{" "}
            {SRC.includes("/editorial/")
              ? "Style inspiration"
              : STUDIO_DATA.BUSINESS.NAME}
          </DialogDescription>
        </div>
        <Button
          nativeButton={false}
          render={
            <a href={book(TITLE)} target="_blank" rel="noopener noreferrer" />
          }
          className="pointer-events-auto h-11 rounded-lg bg-[#f8f7f4] px-5 text-[#222222] hover:bg-white"
        >
          Ask about this look on WhatsApp{" "}
          <RiArrowRightUpLine aria-hidden="true" className="size-[1.1em]" />
        </Button>
      </div>
    </Carousel>
  )
}
