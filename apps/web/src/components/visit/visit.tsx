import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { maps, phoneLink, address } from "@/lib/studio-links"

export function Visit() {
  return (
    <section
      id="visit"
      className="grid gap-[1.5vw] px-[var(--page-inset)] py-[7%] *:flex *:items-center *:justify-between *:gap-3 *:rounded-2xl *:bg-white *:px-[4%] *:py-[1.5em] max-md:text-xs [&_span]:text-[1.25em] [&_span]:tracking-[-.06em] [&_span]:whitespace-nowrap md:[&_span]:text-[2.5em]"
    >
      <a href={maps}>
        {address}{" "}
        <span>
          Directions{" "}
          <RiArrowRightUpLine
            aria-hidden="true"
            className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
          />
        </span>
      </a>
      <div>
        Open every day <span>{STUDIO_DATA.BUSINESS.HOURS}</span>
      </div>
      <a href={phoneLink}>
        Call the studio <span>{STUDIO_DATA.BUSINESS.PHONE}</span>
      </a>
    </section>
  )
}
