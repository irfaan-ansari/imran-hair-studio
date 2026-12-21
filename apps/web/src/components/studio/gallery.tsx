import { RevealSection } from "./motion"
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
import { styleDetails } from "./studio-data"
import { arrow, heading, circle } from "./styles"

const looks = [
  { label: "Clean taper", service: 0 },
  { label: "Warm colour", service: 1 },
  { label: "Soft waves", service: 3 },
  { label: "Sleek bob", service: 0, crop: "left-0" },
  { label: "Low bun", service: 0, crop: "right-0" },
]

export function Gallery() {
  return (
    <RevealSection id="looks" className="px-3 py-9 md:px-[4.6%] md:py-[6%]">
      <Carousel
        opts={{ align: "start", loop: true }}
        aria-label="Style inspiration"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className={heading}>Style inspiration</h2>
          <div className="flex gap-1">
            <CarouselPrevious
              className={cn(arrow, "size-10")}
              aria-label="Previous look"
            />
            <CarouselNext
              className={cn(arrow, "size-10 bg-black text-white")}
              aria-label="Next look"
            />
          </div>
        </div>
        <CarouselContent className="mt-5 -ml-3 md:mt-[3vw] md:-ml-[2vw]">
          {looks.map(({ label, service, crop }) => {
            // The two outer portraits share a three-panel studio photo.
            const portrait = (
              <img
                loading="lazy"
                alt=""
                src={
                  crop
                    ? "/looks.webp"
                    : "/" + styleDetails[service][1] + ".webp"
                }
                className={cn(
                  "absolute top-0 h-full object-cover",
                  crop
                    ? "w-[300%] max-w-none object-[center_25%]"
                    : "left-0 w-full",
                  crop
                )}
              />
            )
            return (
              <CarouselItem
                key={label}
                className="basis-[85%] pl-3 sm:basis-1/2 md:basis-1/3 md:pl-[2vw]"
              >
                <ServiceDialog
                  service={service}
                  look={crop ? { label, portrait } : undefined}
                >
                  <Button
                    variant="ghost"
                    className="relative flex aspect-4/5 h-auto w-full overflow-hidden rounded-3xl border-0 bg-neutral-900 p-0 text-white hover:text-white"
                  >
                    {portrait}
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-b from-transparent to-black/70 p-[6%] pt-[20%] text-xl tracking-tighter md:text-[clamp(18px,2vw,34px)] [&_b]:text-[.7em]">
                      {label} <b className={circle}>↗</b>
                    </span>
                  </Button>
                </ServiceDialog>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </RevealSection>
  )
}
