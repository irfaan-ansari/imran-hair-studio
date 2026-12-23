import { StudioLink } from "@/components/shared/studio-link"
import { STUDIO_DATA } from "@/data/studio-data"
import { phoneLink } from "@/lib/studio-links"
import {
  RiMapPinLine,
  RiPhoneLine,
  RiPriceTag3Line,
  RiWhatsappLine,
} from "@workspace/ui/components/icons"
import { Badge } from "@workspace/ui/components/badge"

const badgeIcons = {
  LOCATION: RiMapPinLine,
  PHONE: RiPhoneLine,
  PRICE: RiPriceTag3Line,
  WHATSAPP: RiWhatsappLine,
}
const badges = STUDIO_DATA.BADGES.map((badge) => ({
  title: badge.TITLE ?? STUDIO_DATA.BUSINESS.STREET,
  detail:
    badge.ICON === "LOCATION"
      ? STUDIO_DATA.BUSINESS.CITY + " · " + STUDIO_DATA.BUSINESS.HOURS
      : (badge.DETAIL ?? STUDIO_DATA.BUSINESS.PHONE),
  href: badge.HREF ?? phoneLink,
  icon: badgeIcons[badge.ICON],
}))

export function TrustBadges() {
  return (
    <nav
      aria-label="Studio and booking information"
      className="mx-[var(--page-inset)] mt-3 grid grid-cols-2 gap-y-5 rounded-2xl bg-[#203d35] px-2 py-5 text-[#fbf8ef] md:mt-6 lg:grid-cols-4 lg:py-7"
    >
      {badges.map(({ title, detail, href, icon: Icon }) => (
        <StudioLink
          key={href}
          href={href}
          className="group flex flex-col items-center justify-center gap-2 px-1 text-center even:border-l even:border-white/15 sm:flex-row sm:gap-3 sm:text-left lg:not-first:border-l lg:not-first:border-white/15"
        >
          <Badge
            variant="outline"
            className="grid size-10 shrink-0 place-items-center rounded-full border-[#e6d7ac]/40 bg-transparent p-0 text-[#e6d7ac] transition-colors group-hover:bg-[#e6d7ac] group-hover:text-[#203d35] [&>svg]:size-[22px]!"
          >
            <Icon aria-hidden="true" size={22} />
          </Badge>
          <span>
            <strong className="block text-sm font-semibold tracking-tight xl:text-base">
              {title}
            </strong>
            <span className="mt-1 block text-xs leading-snug tracking-normal text-white/80 xl:text-sm">
              {detail}
            </span>
          </span>
        </StudioLink>
      ))}
    </nav>
  )
}
