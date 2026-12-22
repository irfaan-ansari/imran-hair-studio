import { createFileRoute } from "@tanstack/react-router"
import { StudioPage } from "@/components/layout/page"
import { ServiceFinder } from "@/components/booking/service-finder"
import { OpeningHoursStatus } from "@/components/shared/opening-hours"
import { STUDIO_DATA } from "@/data/studio-data"
import {
  address,
  directions,
  mapEmbed,
  phoneLink,
  whatsapp,
} from "@/lib/studio-links"
import {
  RiArrowRightUpLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@workspace/ui/components/icons"

const { BUSINESS } = STUDIO_DATA

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Imran Hair Studio | Muzaffarpur" },
      {
        name: "description",
        content:
          "Call or message Imran Hair Studio, get directions to Mithanpura Chowk and request an appointment on WhatsApp.",
      },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <StudioPage
      title="Contact us"
      bookingSection={ServiceFinder}
      image="/images/editorial/contact-banner.jpg"
      imagePosition="object-[72%_center] md:object-[center_58%]"
    >
      {() => (
        <section
          aria-label="Studio contact details"
          className="mx-[var(--page-inset)] my-7 grid items-center gap-6 md:my-[4%] md:grid-cols-[2fr_3fr] md:gap-[5%]"
        >
          <div className="px-2 md:pl-[10%]">
            <h2 className="text-3xl tracking-tighter md:text-4xl">
              {BUSINESS.NAME}
            </h2>
            <address className="mt-2 leading-relaxed text-neutral-600 not-italic">
              {address}, {BUSINESS.REGION}
            </address>
            <div className="my-5 flex flex-wrap items-center gap-3 text-sm">
              <OpeningHoursStatus />
              <span>Daily &middot; {BUSINESS.HOURS}</span>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <a
                href={phoneLink}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 px-4"
              >
                <RiPhoneLine aria-hidden="true" className="size-4" />
                {BUSINESS.PHONE}
              </a>
              <a
                href={whatsapp("I have a question about your services.")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-white"
              >
                <RiWhatsappLine aria-hidden="true" className="size-5" />
                WhatsApp
              </a>
            </div>
            <a
              href={directions}
              className="mt-5 inline-flex items-center gap-1 underline underline-offset-4"
            >
              Get directions{" "}
              <RiArrowRightUpLine aria-hidden="true" className="size-4" />
            </a>
          </div>
          <iframe
            title={BUSINESS.NAME + " at " + address}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-56 w-full rounded-3xl border-0 bg-neutral-200 md:h-80"
          />
        </section>
      )}
    </StudioPage>
  )
}
