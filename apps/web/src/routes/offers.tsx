import { Link, createFileRoute } from "@tanstack/react-router"
import { StudioPage } from "@/components/layout/page"
import { ServiceFinder } from "@/components/booking/service-finder"
import { heading, panel, split } from "@/components/shared/styles"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { studioNow } from "@/lib/studio-time"
import { spaChoices, offerDates, savings, offerEnded } from "@/lib/spa-offer"
import { whatsapp } from "@/lib/studio-links"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Salon offers | Imran Hair Studio, Muzaffarpur" },
      {
        name: "description",
        content:
          "Check hair spa offers for women and men at Imran Hair Studio in Muzaffarpur. See which visit dates qualify and how to request a time on WhatsApp.",
      },
    ],
  }),
  component: OffersPage,
})

function OffersPage() {
  const expired = offerEnded(studioNow())
  return (
    <StudioPage
      title="Salon offers"
      image="/images/editorial/offers-banner.jpg"
      imagePosition="object-[64%_center] md:object-[center_56%]"
      initialChoice={spaChoices[0]}
      bookingSection={ServiceFinder}
    >
      {(select) => (
        <>
          <section className="mx-[var(--page-inset)] my-9 grid overflow-hidden rounded-3xl bg-white md:my-[5%] md:grid-cols-[.9fr_1.1fr]">
            <img
              src="/images/editorial/care.webp"
              alt="Hair spa treatment"
              className="h-60 w-full object-cover md:h-full"
            />
            <div className="p-6 md:p-[9%]">
              {expired ? (
                <>
                  <h2 className={heading}>No current offers</h2>
                  <a
                    className="mt-6 inline-block underline underline-offset-4"
                    href={whatsapp("Are there any upcoming salon offers?")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask about upcoming offers
                  </a>
                </>
              ) : (
                <>
                  <p className="mb-4 text-sm font-medium text-[#50604f]">
                    {offerDates}
                  </p>
                  <h2 className={heading}>
                    Save &#8377;{savings} on a hair spa
                  </h2>
                  <p className="mt-4 leading-relaxed">
                    If your ends tangle after a wash, deep conditioning can make
                    them easier to comb through. Choose a hair spa and a visit
                    date within the offer period.
                  </p>
                  <div className="my-6 divide-y divide-neutral-200 border-y border-neutral-200">
                    {spaChoices.map((choice) => (
                      <Link
                        key={choice.category.SLUG}
                        to="."
                        hash="appointment"
                        search={true}
                        onClick={() => select(choice)}
                        className="flex items-center justify-between gap-3 py-5"
                      >
                        <div>
                          <h3 className="text-xl tracking-tight">
                            {choice.category.SLUG === "female-hair"
                              ? "Women's"
                              : "Men's"}{" "}
                            hair spa
                          </h3>
                          <p className="mt-2 flex flex-wrap items-baseline gap-2 text-sm text-neutral-600">
                            <s>&#8377;{choice.service.PRICE_INR}</s>
                            <strong className="text-lg text-[#50604f]">
                              From &#8377;{choice.service.PRICE_INR - savings}
                            </strong>{" "}
                            &middot; {choice.service.MINUTES} min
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
                    Your visit must fall within the dates above. We’ll confirm your
                    time and share an estimate on WhatsApp. We’ll confirm the
                    final price at the studio.
                  </p>
                </>
              )}
              <Link
                to="/pricing"
                className="mt-5 inline-block underline underline-offset-4"
              >
                Compare service prices
              </Link>
            </div>
          </section>
          <OfferDetails expired={expired} />
        </>
      )}
    </StudioPage>
  )
}

function OfferDetails({ expired }: { expired: boolean }) {
  const questions = [
    [
      "Can I book now and visit after the offer ends?",
      expired
        ? "The winter hair spa offer has ended. Check the pricing page for estimates or ask us about the next offer."
        : `The discount only applies to visits from ${offerDates}, including both dates. Sending a request during that period for a later visit won’t qualify.`,
    ],
    [
      "Can I add a haircut?",
      "Mention the cut you’d like in the booking notes. A haircut is priced separately, so ask us to confirm the total and how much extra time to allow.",
    ],
    [
      "What if I need to move my appointment?",
      "Reply in the same WhatsApp chat with your original time and the date you’d prefer. We’ll check the new slot and whether the offer still applies.",
    ],
    [
      "When is my appointment confirmed?",
      "Your appointment is booked once the studio confirms your date and time on WhatsApp.",
    ],
  ] as const
  return (
    <>
      <section className={panel + " items-center bg-[#222222] text-white"}>
        <div>
          <h2 className={heading}>What does a hair spa include?</h2>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-white/80">
            Both sessions include a scalp massage and conditioning through the
            lengths and ends. If your ends feel dry or tend to tangle, point
            them out to your stylist before you start.
          </p>
        </div>
        <div className="divide-y divide-white/20 border-y border-white/20">
          {spaChoices.map(({ category, service }) => (
            <Link
              key={category.SLUG}
              to="/services/$category"
              params={{ category: category.SLUG }}
              className="flex items-center justify-between gap-3 py-5"
            >
              <span>
                {category.SLUG === "female-hair" ? "Women’s" : "Men’s"} hair spa
              </span>
              <span className="inline-flex items-center gap-2 text-xl tabular-nums">
                {service.MINUTES} min{" "}
                <RiArrowRightUpLine aria-hidden="true" className="size-5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-[var(--page-inset)] py-9 md:py-[4%]">
        <h2 className={heading}>
          {expired ? "How to book a hair spa" : "How to claim the offer"}
        </h2>
        <ol className="mt-7 grid gap-6 md:grid-cols-3">
          {[
            [
              "Choose your service",
              "Select Hair Spa under the women’s or men’s hair category in the booking form.",
            ],
            [
              "Pick a date and time",
              expired
                ? "Choose a start time that leaves enough room for the full session."
                : `Choose a visit from ${offerDates}. Look for the ₹${savings} discount below the time picker.`,
            ],
            [
              "Send your request",
              "Add any special requests in the notes. Continue to WhatsApp and send the prepared message so we can confirm your time and price.",
            ],
          ].map(([title, description], i) => (
            <li key={title} className="border-t border-neutral-300 pt-4">
              <span aria-hidden="true" className="text-sm text-[#50604f]">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-2xl tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[40ch] leading-relaxed text-neutral-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
        <Link
          to="."
          hash="appointment"
          search={true}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm text-white"
        >
          Request a hair spa{" "}
          <RiArrowRightUpLine aria-hidden="true" className="size-4" />
        </Link>
      </section>
      <section className={split + " items-start"}>
        <h2 className={heading}>Questions about offers</h2>
        <Accordion multiple className="rounded-none border-0">
          {questions.map(([question, answer]) => (
            <AccordionItem
              key={question}
              className="border-t border-neutral-300 py-5 not-last:border-b-0 data-open:bg-transparent"
            >
              <AccordionTrigger className="gap-4 p-0 text-left text-xl tracking-tight">
                {question}
              </AccordionTrigger>
              <AccordionContent className="max-w-[54ch] pt-3 pb-0 text-base leading-relaxed text-neutral-600">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}
