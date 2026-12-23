import { Link } from "@tanstack/react-router"
import { WhyChooseUs } from "./why-choose-us"
import {
  Comparison,
  ComparisonItem,
  ComparisonHandle,
} from "@workspace/ui/components/kibo-ui/comparison/index"
import { FounderCarousel, founderLayout } from "./meet-artist"
import { GoogleReviews } from "@/components/reviews/google-reviews"
import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { StudioPage } from "@/components/layout/page"
import { ServiceFinder } from "@/components/booking/service-finder"
import { VisitPreparation } from "@/components/visit/visit-preparation"
import { Aftercare } from "@/components/visit/aftercare"
import { Visit } from "@/components/visit/visit"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import { useSlide } from "@/components/shared/use-slide"
import { heading, split, copy } from "@/components/shared/styles"

const stories = [
  ...STUDIO_DATA.TRANSFORMATIONS.map(({ SERVICE, BEFORE, AFTER }) => ({
    title: SERVICE,
    text: "Look at the ends in these two photos. The waves give the hair a wider outline. With a smooth finish, the strands fall together and the line of the cut stands out.",
    images: [BEFORE, AFTER],
  })),
  {
    title: "Curtain bangs without losing length",
    text: "A few shorter pieces around the face change how long hair sits. If you often tie your hair back, it’s worth deciding which strands you want to tuck behind your ears and which to leave loose.",
    images: ["/images/work/curtain-bangs.webp"],
  },
  {
    title: "Keeping the curls on top",
    text: "With a curly fade, the trick is deciding where the short sides should meet the curls. Leaving room for the curls to spring back as they dry keeps the shape full on top.",
    images: ["/images/work/curly-fade.webp"],
  },
  {
    title: "Ribbons of colour",
    text: "The darker strands between the highlights make the lighter pieces stand out. Follow one of those ribbons of colour down to the ends and you’ll see how it brings out the movement in the hair.",
    images: ["/images/work/ribbon-highlights.webp"],
  },
]

function ClientStories() {
  const { index, setApi } = useSlide()
  const story = stories[index]
  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="mx-[var(--page-inset)] mb-8 overflow-hidden rounded-3xl bg-[#222222] text-white"
    >
      <Carousel
        className={split + " grid-cols-1 items-center"}
        setApi={setApi}
        aria-label="Client stories"
        opts={{
          loop: true,
          watchDrag: (_, event) =>
            !(
              event.target instanceof Element &&
              event.target.closest('[role="slider"]')
            ),
          breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
        }}
      >
        <div className="max-md:px-2">
          <h2 id="stories-title" className={heading}>
            Client stories
          </h2>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="mt-6 text-2xl tracking-tight">{story.title}</h3>
            <p className={copy + " text-white/80"}>{story.text}</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <CarouselPrevious
              aria-label="Previous story"
              className="static m-0 size-11 rounded-full bg-white text-black"
            />
            <span className="min-w-12 text-center text-sm tabular-nums">
              {index + 1} / {stories.length}
            </span>
            <CarouselNext
              aria-label="Next story"
              className="static m-0 size-11 rounded-full bg-white text-black"
            />
          </div>
        </div>
        <div className="min-w-0">
          <CarouselContent>
            {stories.map(({ title, images }, i) => (
              <CarouselItem key={title} aria-hidden={i !== index}>
                {images.length === 2 ? (
                  <Comparison
                    aria-label={
                      title +
                      ". Drag or use left and right arrows to compare before and after"
                    }
                    tabIndex={i === index ? 0 : -1}
                    className="h-[clamp(320px,45vw,540px)] cursor-ew-resize touch-pan-y rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                  >
                    {images.map((src, j) => (
                      <ComparisonItem
                        key={src}
                        position={j === 0 ? "left" : "right"}
                      >
                        <img
                          className="pointer-events-none size-full object-cover object-[center_40%]"
                          src={src}
                          alt=""
                          draggable={false}
                          loading="lazy"
                        />
                        <span
                          className={
                            "absolute bottom-4 rounded-full bg-black/65 px-3 py-1 text-sm " +
                            (j === 0 ? "left-4" : "right-4")
                          }
                        >
                          {j === 0 ? "Before" : "After"}
                        </span>
                      </ComparisonItem>
                    ))}
                    <ComparisonHandle />
                  </Comparison>
                ) : (
                  <img
                    className="h-[clamp(320px,45vw,540px)] w-full rounded-2xl object-cover object-[center_32%]"
                    src={images[0]}
                    alt={title}
                    loading="lazy"
                  />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>
    </section>
  )
}

export function AboutPage() {
  return (
    <StudioPage
      title={STUDIO_DATA.PAGES.ABOUT.HEADING}
      bookingSection={ServiceFinder}
      image={STUDIO_DATA.BUSINESS.INTERIOR}
      imagePosition="object-[center_55%]"
    >
      {() => (
        <>
          <section id="meet-imran" className={founderLayout}>
            <FounderCarousel square />
            <div>
              <h2 className={heading}>Meet {STUDIO_DATA.ARTIST.NAME}</h2>
              <p className="mt-2 text-lg tracking-tight text-[#50604f]">
                {STUDIO_DATA.ARTIST.ROLE}
              </p>
              <p className={copy}>{STUDIO_DATA.ARTIST.BIO}</p>
              {STUDIO_DATA.ARTIST.CREDENTIALS && (
                <p className={copy}>{STUDIO_DATA.ARTIST.CREDENTIALS}</p>
              )}
              <Link
                className="mt-6 inline-block underline underline-offset-4"
                to="/pricing"
              >
                View services and prices{" "}
                <RiArrowRightUpLine
                  aria-hidden="true"
                  className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                />
              </Link>
            </div>
          </section>
          <ClientStories />
          <GoogleReviews />
          <WhyChooseUs />
          <VisitPreparation />
          <div className="mt-12">
            <Aftercare />
          </div>
          <Visit />
        </>
      )}
    </StudioPage>
  )
}
