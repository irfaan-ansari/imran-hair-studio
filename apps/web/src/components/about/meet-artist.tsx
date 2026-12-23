import { STUDIO_DATA } from "@/data/studio-data"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@workspace/ui/components/carousel"
import { useSlide } from "@/components/shared/use-slide"
import { Button } from "@workspace/ui/components/button"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { book } from "@/lib/studio-links"
import { copy } from "@/components/shared/styles"

const portraits = STUDIO_DATA.ARTIST.PORTRAITS
export const founderLayout =
  "mx-[var(--page-inset)] grid items-center gap-7 p-5 md:grid-cols-[2fr_3fr] md:gap-[7%] md:p-[4.6%]"
const control = "static m-0 size-10 rounded-full bg-white text-black"

export function FounderCarousel({ square = false }: { square?: boolean }) {
  const { index, setApi } = useSlide()
  return (
    <Carousel
      className="min-w-0 overflow-hidden rounded-2xl bg-[#222222]"
      aria-label="Founder portraits"
      opts={{
        loop: true,
        breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
      }}
      setApi={setApi}
    >
      <CarouselContent className="ml-0">
        {portraits.map(({ SRC: src, ALT: alt }, i) => (
          <CarouselItem
            key={src}
            className="pl-0"
            aria-label={i + 1 + " of " + portraits.length}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`w-full object-cover object-[center_22%] ${square ? "aspect-square" : "aspect-3/4 max-h-[580px]"}`}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/65 to-transparent px-4 pt-10 pb-4 text-white">
        <span
          aria-live="polite"
          aria-atomic="true"
          className="text-sm tabular-nums"
        >
          {index + 1} / {portraits.length}
        </span>
        <div className="flex gap-2">
          <CarouselPrevious
            aria-label="Previous portrait"
            className={control}
          />
          <CarouselNext aria-label="Next portrait" className={control} />
        </div>
      </div>
    </Carousel>
  )
}

export function MeetArtist() {
  return (
    <section
      id="artist"
      aria-labelledby="artist-heading"
      className={founderLayout + " rounded-3xl bg-[#edece8]"}
    >
      <FounderCarousel />
      <div>
        <h2
          id="artist-heading"
          className="text-xs font-semibold tracking-[.16em] text-[#50604f] uppercase"
        >
          Meet the artist
        </h2>
        <h3 className="mt-4 font-serif text-[clamp(4rem,7vw,8rem)] leading-none tracking-[-.06em]">
          {STUDIO_DATA.ARTIST.NAME}
        </h3>
        <p className="mt-2 text-lg tracking-tight">{STUDIO_DATA.ARTIST.ROLE}</p>
        <p className={copy}>{STUDIO_DATA.ARTIST.INTRO}</p>
        {STUDIO_DATA.ARTIST.CREDENTIALS && (
          <p className={copy}>{STUDIO_DATA.ARTIST.CREDENTIALS}</p>
        )}
        <Button
          nativeButton={false}
          render={
            <a
              href={book("an appointment with " + STUDIO_DATA.ARTIST.NAME)}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          className="mt-6 h-12 px-5"
        >
          Request {STUDIO_DATA.ARTIST.NAME} on WhatsApp
          <RiArrowRightUpLine aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
