import { StudioLink } from "@/components/shared/studio-link"
import { heading } from "@/components/shared/styles"
import {
  RiArrowRightUpLine,
  RiMapPinLine,
  RiPaletteLine,
  RiPriceTag3Line,
  RiScissorsLine,
  RiTimeLine,
  RiWhatsappLine,
} from "@workspace/ui/components/icons"
import { STUDIO_DATA } from "@/data/studio-data"
import { directions } from "@/lib/studio-links"

const reasons = [
  {
    icon: RiScissorsLine,
    title: "Decide how much to trim",
    detail:
      "Show us where you want the ends to sit. We’ll agree on the length and where the layers should start before we cut.",
    href: "#meet-imran",
  },
  {
    icon: RiPaletteLine,
    title: "Bring a photo",
    detail:
      "Like the fringe in one photo and the length in another? Show us both. We can explain how the cut would sit with your texture.",
    href: "/gallery",
  },
  {
    icon: RiPriceTag3Line,
    title: "Plan your budget",
    detail:
      "Compare estimated prices and timings. For colour, tell us your hair length and any past dye or henna so we can give you a closer estimate.",
    href: "/pricing",
  },
  {
    icon: RiTimeLine,
    title: "Evening and weekend visits",
    detail: `We’re open every day, ${STUDIO_DATA.BUSINESS.HOURS}. If you’re coming after work, ask how late you can start and still finish before closing.`,
    href: "#appointment",
  },
  {
    icon: RiWhatsappLine,
    title: "Book on WhatsApp",
    detail:
      "Choose your service and send us your preferred time. You can ask questions or change your plans in the same chat.",
    href: "#appointment",
  },
  {
    icon: RiMapPinLine,
    title: "Find us at Mithanpura Chowk",
    detail:
      "Coming in for the first time? Open directions to our Muzaffarpur studio in Google Maps.",
    href: directions,
  },
]

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us"
      className="mx-[var(--page-inset)] mb-8 overflow-hidden rounded-3xl bg-[#203d35] text-[#fbf8ef]"
    >
      <h2
        id="why-choose-us"
        className={heading + " scroll-mt-16 px-5 py-9 text-center md:py-[4%]"}
      >
        Your first visit to Imran Hair Studio
      </h2>
      <ul className="grid gap-px border-t border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, detail, href }) => (
          <li key={title} className="bg-[#203d35]">
            <StudioLink
              href={href}
              className="group block h-full p-6 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#e6d7ac] md:p-8 xl:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full text-[#e6d7ac] ring-1 ring-[#e6d7ac]/40 transition-colors group-hover:bg-[#e6d7ac] group-hover:text-[#203d35]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <RiArrowRightUpLine
                  aria-hidden="true"
                  className="size-5 text-[#e6d7ac] motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                />
              </div>
              <h3 className="mt-4 text-xl tracking-tight md:text-2xl">
                {title}
              </h3>
              <p className="mt-2 max-w-[40ch] leading-relaxed text-white/80">
                {detail}
              </p>
            </StudioLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
