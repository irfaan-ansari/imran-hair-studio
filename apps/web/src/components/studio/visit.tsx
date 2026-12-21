import { RevealSection } from "./motion"
import { maps } from "./studio-data"

export function Visit() {
  return (
    <RevealSection
      id="visit"
      className="grid gap-[1.5vw] px-[4.6%] py-[7%] *:flex *:items-center *:justify-between *:gap-3 *:rounded-2xl *:bg-white *:px-[4%] *:py-[1.5em] max-md:text-xs [&_span]:text-[1.25em] [&_span]:tracking-[-.06em] [&_span]:whitespace-nowrap md:[&_span]:text-[2.5em]"
    >
      <a href={maps}>
        Mithanpura Chowk, Muzaffarpur <span>Directions ↗</span>
      </a>
      <div>
        Opening hours <span>9 AM – 9 PM</span>
      </div>
      <a href="tel:+919958367688">
        Call the studio <span>+91 99583 67688</span>
      </a>
    </RevealSection>
  )
}
