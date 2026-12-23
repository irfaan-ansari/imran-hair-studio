import { useBookingLink, StudioLink } from "@/components/shared/studio-link"
import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import {
  RiArrowDownLine,
  RiArrowRightUpLine,
  RiArrowUpLine,
  RiMapPinLine,
  RiWhatsappLine,
  RiPhoneLine,
} from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import { maps, book, directions, phoneLink, address } from "@/lib/studio-links"
import { cn } from "@workspace/ui/lib/utils"
import {
  OpeningHours,
  OpeningHoursStatus,
} from "@/components/shared/opening-hours"
import { StudioLogo } from "./studio-logo"

const footerLink =
  "inline-flex items-center gap-1.5 rounded-sm py-1 text-sm underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

const contactAction =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 text-sm font-medium hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

const external = { target: "_blank", rel: "noopener noreferrer" }

export function StudioFooter() {
  const bookingLink = useBookingLink()
  return (
    <footer className="border-t border-neutral-200 bg-[#f2f0eb] px-[var(--page-inset)] pt-10 pb-28 md:pt-[5%] md:pb-[2%] [&_a]:underline-offset-4">
      <div className="grid gap-9 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.2fr_1fr_1fr_1.1fr]">
        <div id="contact" className="flex flex-col items-start gap-3">
          <StudioLogo />
          <address className="not-italic">
            <a href={maps} {...external} className={footerLink}>
              <RiMapPinLine aria-hidden="true" className="size-4 shrink-0" />
              {address}
              <RiArrowRightUpLine
                aria-hidden="true"
                className="size-4 shrink-0"
              />
            </a>
          </address>
          <a href={directions} {...external} className={footerLink}>
            Get directions
            <RiArrowRightUpLine
              aria-hidden="true"
              className="size-4 shrink-0"
            />
          </a>

          <h2 className="mt-2 text-sm font-medium text-neutral-500">Contact</h2>
          <div className="flex w-full max-w-sm flex-wrap gap-2">
            <a
              href={phoneLink}
              className={cn(contactAction, "grow whitespace-nowrap")}
            >
              <RiPhoneLine aria-hidden="true" className="size-4 shrink-0" />
              Call {STUDIO_DATA.BUSINESS.PHONE}
            </a>
            <a
              href={book()}
              {...external}
              className={cn(contactAction, "grow whitespace-nowrap")}
            >
              <RiWhatsappLine aria-hidden="true" className="size-4 shrink-0" />
              WhatsApp
            </a>
            <Link
              {...bookingLink}
              className={cn(
                contactAction,
                "basis-full border-primary bg-primary text-white hover:bg-neutral-800"
              )}
            >
              Book appointment
              <RiArrowRightUpLine
                aria-hidden="true"
                className="size-4 shrink-0"
              />
            </Link>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="col-span-full grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-2"
        >
          <div className="flex flex-col items-start gap-1">
            <h2 className="mb-2 text-sm font-medium text-neutral-500">
              Explore
            </h2>
            {STUDIO_DATA.FOOTER_LINKS.slice(0, 6).map(({ HREF, LABEL }) => (
              <StudioLink href={HREF} key={HREF} className={footerLink}>
                {LABEL}
              </StudioLink>
            ))}
          </div>
          <div className="flex flex-col items-start gap-1">
            <h2 className="mb-2 text-sm font-medium text-neutral-500">
              Plan your visit
            </h2>
            {STUDIO_DATA.FOOTER_LINKS.slice(6).map(({ HREF, LABEL }) => (
              <StudioLink href={HREF} key={HREF} className={footerLink}>
                {LABEL}
              </StudioLink>
            ))}
          </div>
        </nav>

        <div className="flex flex-col items-start gap-2 md:col-start-2 md:row-start-1 lg:col-start-auto lg:row-start-auto">
          <h2 className="mb-1 text-sm font-medium text-neutral-500">
            Opening hours
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <OpeningHoursStatus animated />
            <span className="text-sm text-neutral-600">
              Today · {STUDIO_DATA.BUSINESS.HOURS}
            </span>
          </div>
          <div className="w-full">
            <OpeningHours />
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-neutral-300 pt-5 text-sm text-neutral-600">
        <span>
          © {new Date().getFullYear()} {STUDIO_DATA.BUSINESS.NAME}
        </span>
        <nav
          aria-label="Legal and navigation"
          className="flex flex-wrap items-center gap-x-5"
        >
          <Link to="/terms" className={footerLink}>
            Terms
          </Link>
          <Link to="/privacy" className={footerLink}>
            Privacy
          </Link>
          <Link to="." hash="home" search={true} className={footerLink}>
            Back to top
            <RiArrowUpLine aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </nav>
      </div>

      <a
        href={book()}
        {...external}
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
      >
        <RiWhatsappLine aria-hidden="true" className="size-7" />
      </a>

      <nav
        aria-label="Quick booking"
        className="fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-3 items-center rounded-full bg-primary p-1 text-center text-sm text-white shadow-lg md:hidden"
      >
        <Button
          nativeButton={false}
          render={<a href={phoneLink} />}
          variant="ghost"
          className="h-11 gap-1.5 text-white hover:bg-white/10 hover:text-white"
        >
          <RiPhoneLine aria-hidden="true" className="size-4 shrink-0" />
          Call
        </Button>
        <Button
          nativeButton={false}
          render={<Link to="/pricing" />}
          variant="ghost"
          className="h-11 gap-1.5 text-white hover:bg-white/10 hover:text-white"
        >
          Pricing
        </Button>
        <Button
          nativeButton={false}
          render={<Link {...bookingLink} />}
          variant="secondary"
          className="h-11 gap-1.5 bg-[#f8f7f4] text-black"
        >
          Book
          <RiArrowDownLine aria-hidden="true" className="size-4 shrink-0" />
        </Button>
      </nav>
    </footer>
  )
}
