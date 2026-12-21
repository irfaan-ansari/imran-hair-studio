import { motion, useReducedMotion } from "motion/react"
import { RevealTitle } from "./motion"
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
import { arrow } from "./styles"
import { useSlide } from "./use-slide"
import { StudioHeader } from "./studio-header"

const photos = ["hair.png", "waves.webp", "craft.webp"]

export function Hero() {
  const hero = useSlide()
  const reduced = useReducedMotion()
  const [autoplay] = useState(() =>
    Autoplay({ delay: 5000, playOnInit: false, stopOnFocusIn: false })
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
      className="relative h-[78svh] min-h-[510px] overflow-hidden rounded-[18px] bg-neutral-800 text-white md:h-[min(60vw,970px)] md:min-h-0 md:rounded-[1.65vw] [&_[data-slot=carousel-content]]:absolute [&_[data-slot=carousel-content]]:inset-0"
      aria-label="Studio highlights"
      opts={{ loop: true }}
      plugins={[autoplay]}
      setApi={hero.setApi}
    >
      <CarouselContent className="ml-0 h-full">
        {photos.map((src, index) => (
          <CarouselItem key={src} className="relative overflow-hidden pl-0">
            <motion.img
              initial={false}
              animate={{
                scale: !reduced && playing && hero.index === index ? 1.065 : 1,
              }}
              transition={{
                duration: playing && hero.index === index ? 5 : 0.55,
                ease: "linear",
              }}
              alt=""
              src={"/" + src}
              className="size-full object-cover object-[64%_center] md:object-center"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/35 to-transparent" />
          </CarouselItem>
        ))}
      </CarouselContent>
      {playing && !reduced && (
        <motion.div
          key={hero.index}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-1/2 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-orange-100/10 to-transparent mix-blend-screen"
          initial={{ x: "-180%" }}
          animate={{ x: "400%" }}
          transition={{ duration: 1.7, ease: "easeOut" }}
        />
      )}
      <StudioHeader />
      <RevealTitle
        lines={[
          "Haircuts, colour",
          "and styling shaped",
          "around you at",
          "Imran Hair Studio.",
        ]}
        className="pointer-events-none absolute top-[22%] left-[4.6%] text-[min(10vw,max(54px,8svh))] leading-[.98] font-[550] tracking-[-.065em] md:top-[19%] md:text-[min(5.5vw,92px)]"
      />
      <div
        className="pointer-events-none absolute -bottom-[.36em] left-[6%] text-[min(14vw,235px)] tracking-[-.09em] whitespace-nowrap opacity-45"
        aria-hidden="true"
      >
        Imran Hair Studio
      </div>
      <aside className="absolute right-[4%] bottom-[10%] w-[15em] rounded-2xl bg-neutral-800/60 p-[.7em] backdrop-blur-lg max-md:text-xs md:bottom-[7%]">
        <a href="#studio" className="flex items-center gap-[.6em]">
          <img
            className="h-[4.6em] w-[3.7em] rounded-lg object-cover"
            src="/studio.webp"
            alt=""
          />
          Inside the
          <br />
          studio ↗
        </a>
        <div className="flex justify-end gap-1">
          <CarouselPrevious className={arrow} aria-label="Previous image" />
          <CarouselNext className={arrow} aria-label="Next image" />
        </div>
      </aside>
      <div className="absolute bottom-0 flex items-center rounded-tr-[1.4em] bg-[#f3f3f2] px-[.9em] py-[.35em]">
        <Button
          variant="ghost"
          className="size-8 p-0 text-neutral-900"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M3 2h4v12H3zm6 0h4v12H9z" : "M4 2v12l10-6z"} />
          </svg>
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
