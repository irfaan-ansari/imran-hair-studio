import { Button } from "@workspace/ui/components/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { STUDIO_DATA } from "@/data/studio-data"
import { mapEmbed, writeReview } from "@/lib/studio-links"
import { heading, panel } from "@/components/shared/styles"

const { REVIEWS, BUSINESS } = STUDIO_DATA
const control = "static m-0 size-10 rounded-full"
export function GoogleReviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className={
        panel +
        " mt-8 grid-cols-1 items-center bg-white min-[851px]:gap-y-8 md:mt-[5%]"
      }
    >
      <div>
        <h2 id="reviews-title" className={heading}>
          {REVIEWS.TITLE}
        </h2>
        <p className="mt-4 max-w-[38ch] leading-relaxed text-neutral-600">
          {REVIEWS.INTRO}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a href={writeReview} target="_blank" rel="noopener noreferrer" />
            }
          >
            {REVIEWS.WRITE}
            <RiArrowRightUpLine aria-hidden="true" />
          </Button>
        </div>
      </div>
      <iframe
        title={BUSINESS.NAME + " on Google Maps"}
        src={mapEmbed}
        className="h-60 w-full rounded-2xl border-0 bg-[#edece8] md:h-72"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <Carousel
        className="col-span-full min-w-0"
        aria-label="Sample client testimonials"
        opts={{
          align: "start",
          loop: true,
          breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
        }}
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="text-sm tracking-normal text-neutral-600">
            Sample testimonials
          </span>
          <div className="flex gap-2">
            <CarouselPrevious className={control} />
            <CarouselNext className={control} />
          </div>
        </div>
        <CarouselContent>
          {REVIEWS.TESTIMONIALS.map(({ name, service, text }, i) => (
            <CarouselItem
              key={service}
              aria-label={`${i + 1} of ${REVIEWS.TESTIMONIALS.length}`}
              className="basis-full sm:basis-1/2 lg:basis-1/4"
            >
              <article className="h-full rounded-2xl bg-[#f8f7f4] p-5 xl:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#50604f] text-sm text-white"
                  >
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{name}</h3>
                    <p className="text-sm text-[#50604f]">{service}</p>
                  </div>
                </div>
                <blockquote className="text-base leading-relaxed tracking-tight">
                  &ldquo;{text}&rdquo;
                </blockquote>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
