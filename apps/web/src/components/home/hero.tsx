import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import {
  RiArrowRightUpLine,
  RiPauseFill,
  RiPlayFill,
} from "@workspace/ui/components/icons"
import Fade from "embla-carousel-fade"

import { useEffect, useState } from "react"
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@workspace/ui/components/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import { arrow } from "@/components/shared/styles"
import { useSlide } from "@/components/shared/use-slide"

const photos = STUDIO_DATA.HERO.PHOTOS

export function Hero() {
  const hero = useSlide()
  const [fade] = useState(() => Fade())
  const [autoplay] = useState(() =>
    Autoplay({
      delay: STUDIO_DATA.HERO.DELAY_MS,
      playOnInit: false,
      stopOnFocusIn: false,
    })
  )
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPlaying(!preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const api = hero.api
    if (!api) return
    const sync = () => {
      if (playing) autoplay.play()
      else autoplay.stop()
    }
    const pause = () => setPlaying(false)
    sync()
    api.on("reInit", sync).on("pointerDown", pause).on("select", autoplay.reset)
    return () => {
      api
        .off("reInit", sync)
        .off("pointerDown", pause)
        .off("select", autoplay.reset)
    }
  }, [hero.api, autoplay, playing])

  return (
    <Carousel
      className="relative h-svh min-h-[700px] overflow-hidden bg-neutral-800 text-white [&_[data-slot=carousel-content]]:absolute [&_[data-slot=carousel-content]]:inset-0"
      aria-label="Studio highlights"
      opts={{
        loop: true,
        breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
      }}
      plugins={[fade, autoplay]}
      setApi={hero.setApi}
    >
      <CarouselContent className="ml-0 h-full">
        {photos.map((src, index) => (
          <CarouselItem key={src} className="relative overflow-hidden pl-0">
            <img
              alt=""
              src={src}
              className={
                index === 0
                  ? "size-full object-cover object-[90%_center] md:object-center"
                  : src.endsWith("/bridal-makeup.jpg")
                    ? "size-full object-cover object-[73%_center] md:object-center"
                    : "size-full object-cover object-[64%_center] md:object-center"
              }
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/20 to-transparent" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <h1
        className="pointer-events-none absolute top-[22%] left-[4.6%] font-sans text-[min(10vw,max(54px,8svh))] leading-[1.05] tracking-[-.035em] not-italic md:top-[19%] md:text-[min(5.5vw,92px)]"
        aria-label={STUDIO_DATA.HERO.LINES.join(" ")}
      >
        {STUDIO_DATA.HERO.LINES.map((line) =>
          line === STUDIO_DATA.BUSINESS.NAME ? (
            <span
              key={line}
              className="my-[.1em] block w-fit rounded-[.14em] bg-[#fbf8ef]"
            >
              <span className="block bg-linear-to-r from-[#321e18] via-[#a34d24] to-[#603324] bg-clip-text px-[.18em] py-[.1em] font-serif font-normal tracking-[-.055em] text-transparent not-italic forced-colors:text-[CanvasText]">
                {line}
              </span>
            </span>
          ) : (
            <span key={line} className="-mb-1 block overflow-hidden pb-1">
              {line}
            </span>
          )
        )}
      </h1>
      <div
        className="pointer-events-none absolute -bottom-16 left-[6%] text-[min(14vw,235px)] tracking-tighter whitespace-nowrap opacity-45"
        aria-hidden="true"
      >
        {STUDIO_DATA.BUSINESS.NAME}
      </div>
      <aside className="absolute right-[5%] bottom-[10%] grid w-72 max-w-[90%] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-2xl bg-neutral-800/60 p-4 text-base backdrop-blur-lg md:bottom-[7%] md:w-80 md:text-xl">
        <Link to="." hash="studio" search={true} className="contents">
          <img
            className="row-span-2 h-24 rounded-lg object-cover object-[35%_center] md:h-28"
            src={STUDIO_DATA.BUSINESS.INTERIOR}
            alt=""
          />
          <span className="flex items-center gap-1 whitespace-nowrap">
            Inside the studio
            <RiArrowRightUpLine
              aria-hidden="true"
              className="size-5 shrink-0"
            />
          </span>
        </Link>
        <div className="flex justify-end gap-1">
          <CarouselPrevious className={arrow} aria-label="Previous image" />
          <CarouselNext className={arrow} aria-label="Next image" />
        </div>
      </aside>
      <div className="absolute bottom-0 flex items-center rounded-tr-3xl bg-[#f8f7f4] px-4 py-1.5">
        <Button
          variant="ghost"
          className="size-8 p-0 text-neutral-900"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? (
            <RiPauseFill aria-hidden="true" />
          ) : (
            <RiPlayFill aria-hidden="true" />
          )}
        </Button>
        {photos.map((src, i) => (
          <Button
            variant="ghost"
            key={src}
            className="size-7 p-0 after:size-2.5 after:rounded-full after:bg-neutral-400 aria-pressed:after:bg-black"
            aria-label={"Show image " + (i + 1)}
            aria-pressed={hero.index === i}
            onClick={() => hero.api?.scrollTo(i)}
          />
        ))}
      </div>
    </Carousel>
  )
}
