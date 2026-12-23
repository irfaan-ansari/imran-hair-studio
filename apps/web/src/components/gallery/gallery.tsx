import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"
import { ServiceDialog } from "./service-dialog"
import { arrow, heading, circle } from "@/components/shared/styles"

const looks = STUDIO_DATA.GALLERY.PHOTOS.slice(
  0,
  STUDIO_DATA.GALLERY.FEATURED_COUNT
)

export function Gallery() {
  return (
    <section id="looks" className="px-3 py-9 md:px-[4.6%] md:py-[6%]">
      <Carousel
        opts={{ align: "start", loop: true }}
        aria-label="Haircut and colour ideas"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className={heading}>Haircut & colour ideas</h2>
          <div className="flex gap-1">
            <CarouselPrevious
              className={cn(arrow, "size-10")}
              aria-label="Previous look"
            />
            <CarouselNext
              className={cn(arrow, "size-10 bg-primary text-white")}
              aria-label="Next look"
            />
          </div>
        </div>
        <CarouselContent className="mt-5 -ml-3 md:mt-[3vw] md:-ml-[2vw]">
          {looks.map((photo, index) => {
            const { TITLE: label, SRC: src } = photo
            return (
              <CarouselItem
                key={label}
                className="basis-[85%] pl-3 sm:basis-1/2 md:basis-1/3 md:pl-[2vw]"
              >
                <ServiceDialog photos={looks} startIndex={index}>
                  <Button
                    variant="ghost"
                    className="relative flex aspect-4/5 h-auto w-full overflow-hidden rounded-3xl border-0 bg-neutral-900 p-0 text-white hover:text-white"
                  >
                    <img
                      loading="lazy"
                      alt=""
                      src={src}
                      className="absolute inset-0 size-full object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/button:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-b from-transparent to-black/70 p-[6%] pt-[20%] text-xl tracking-tighter md:text-[clamp(18px,2vw,34px)] [&>span]:text-[.7em]">
                      {label}{" "}
                      <span className={circle}>
                        <RiArrowRightUpLine
                          aria-hidden="true"
                          className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                        />
                      </span>
                    </span>
                  </Button>
                </ServiceDialog>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
      <Button
        nativeButton={false}
        render={<Link to="/gallery" />}
        className="mx-auto mt-7 flex h-12 w-fit px-6"
      >
        View full gallery{" "}
        <RiArrowRightUpLine
          aria-hidden="true"
          className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
        />
      </Button>
    </section>
  )
}
