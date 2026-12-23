import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { heading } from "@/components/shared/styles"

export function AboutStudio() {
  return (
    <section
      id="studio"
      className="mx-[var(--page-inset)] overflow-hidden rounded-[2vw] bg-white"
    >
      <h2
        className={cn(
          heading,
          "mx-auto max-w-[44ch] px-3 py-9 text-center text-[clamp(18px,5vw,28px)] text-balance md:w-[78%] md:py-[6%] md:text-[min(3.2vw,54px)]"
        )}
      >
        {STUDIO_DATA.BUSINESS.INTRO}{" "}
        <span className="text-neutral-600">
          {STUDIO_DATA.BUSINESS.INTRO_DETAIL}
        </span>
      </h2>
      <figure className="px-3 md:px-[4.6%]">
        <img
          className="block h-[clamp(320px,60vw,560px)] w-full rounded-2xl object-cover object-[center_55%] md:rounded-3xl"
          width={1536}
          height={1024}
          loading="lazy"
          src={STUDIO_DATA.BUSINESS.INTERIOR}
          alt={STUDIO_DATA.BUSINESS.INTERIOR_ALT}
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-3 py-5">
          <span>
            {STUDIO_DATA.BUSINESS.NAME} · {STUDIO_DATA.BUSINESS.CITY},{" "}
            {STUDIO_DATA.BUSINESS.REGION}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              nativeButton={false}
              render={<Link to="/about" />}
              variant="ghost"
            >
              About the studio
              <RiArrowRightUpLine
                aria-hidden="true"
                className="size-[1.1em] shrink-0"
              />
            </Button>
            <Button
              nativeButton={false}
              render={<Link to="." hash="appointment" search={true} />}
              variant="outline"
            >
              Request a time{" "}
              <RiArrowRightUpLine
                aria-hidden="true"
                className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
              />
            </Button>
          </div>
        </figcaption>
      </figure>
    </section>
  )
}
