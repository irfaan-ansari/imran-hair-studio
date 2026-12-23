import { Link, createFileRoute } from "@tanstack/react-router"
import { StudioPage } from "@/components/layout/page"
import { ServiceFinder } from "@/components/booking/service-finder"
import {
  BridalDetails,
  bridalLooks as looks,
} from "@/components/services/bridal-details"
import { rateLabel } from "@/components/services/catalogue"
import { heading } from "@/components/shared/styles"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal makeup in Muzaffarpur | Imran Hair Studio" },
      {
        name: "description",
        content:
          "Compare bridal, engagement and party makeup prices and timings at Mithanpura Chowk. Request your wedding date on WhatsApp.",
      },
    ],
  }),
  component: BridalPage,
})

function BridalPage() {
  return (
    <StudioPage
      title="Bridal makeup"
      image="/images/editorial/bridal-banner.jpg"
      imagePosition="object-[67%_center] md:object-center"
      initialChoice={looks.find(
        ({ service }) => service.NAME === "Bridal Makeup"
      )}
      bookingSection={ServiceFinder}
    >
      {(select) => (
        <>
          <section className="mx-[var(--page-inset)] my-10 grid items-center gap-8 lg:my-[5%] lg:grid-cols-[.85fr_1.15fr] lg:gap-[6%]">
            <img
              src="/images/editorial/makeup.webp"
              alt="Makeup inspiration for a wedding"
              className="h-60 w-full rounded-3xl object-cover lg:h-full lg:max-h-[640px]"
            />
            <div>
              <h2 className={heading}>Makeup for your wedding</h2>
              <p className="mt-4 max-w-[54ch] leading-relaxed">
                Tell us what you’re wearing and how you usually do your makeup.
                Your makeup artist can suggest colours that suit your outfit
                and jewellery, then help you choose how much coverage feels
                comfortable.
              </p>
              <div className="my-6 divide-y divide-neutral-300 border-y border-neutral-300">
                {looks.map((look) => (
                  <Link
                    key={look.service.NAME}
                    to="."
                    hash="appointment"
                    search={true}
                    onClick={() => select(look)}
                    className="group flex items-center justify-between gap-3 py-5"
                  >
                    <div className="min-w-0">
                      <h3 className="text-xl tracking-tight md:text-2xl">
                        {look.service.NAME}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600">
                        {rateLabel(look)}
                      </p>
                      <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-neutral-600">
                        {look.service.DESCRIPTION}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-3 text-sm text-white">
                      Book{" "}
                      <RiArrowRightUpLine
                        aria-hidden="true"
                        className="size-4"
                      />
                    </span>
                  </Link>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-neutral-600">
                We confirm the final price and timing on WhatsApp.
              </p>
            </div>
          </section>
          <BridalDetails select={select} />
        </>
      )}
    </StudioPage>
  )
}
