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
          "Plan your bridal makeup in Muzaffarpur. Compare estimates for wedding, engagement and party makeup, work out a start time and check your date on WhatsApp.",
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
              <h2 className={heading}>Which function are you getting ready for?</h2>
              <p className="mt-4 max-w-[54ch] leading-relaxed">
                A morning ceremony in daylight and an evening reception under
                stage lights can call for different shades. Show us your outfit
                and jewellery, and tell us how much coverage you usually wear.
                We’ll help you choose colours for the light you’ll be in.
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
                Ask us on WhatsApp for a time and an estimate that includes any extras. We’ll confirm the final price at the studio.
              </p>
            </div>
          </section>
          <BridalDetails select={select} />
        </>
      )}
    </StudioPage>
  )
}
