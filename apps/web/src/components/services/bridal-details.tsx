import { Link } from "@tanstack/react-router"
import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { Input } from "@workspace/ui/components/input"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { STUDIO_DATA } from "@/data/studio-data"
import { heading, panel, split } from "@/components/shared/styles"
import { StudioSelect } from "@/components/shared/studio-select"
import { phoneLink } from "@/lib/studio-links"
import { formatHour } from "@/lib/studio-time"
import { menu, type Choice } from "./catalogue"

export const bridalLooks = menu
  .filter(({ category }) => category.SLUG === "makeup")
  .reverse()

const details = [
  [
    "Base and coverage",
    "Do you like your freckles to show through? Would you prefer a little more coverage around the eyes? Tell us where you want coverage and how much shine you like in photos.",
  ],
  [
    "Eyes and brows",
    "For a softer look, your makeup artist might suggest a fine line of kajal with a little shadow. If you prefer more definition, ask about winged liner or lashes.",
  ],
  [
    "Lips and cheeks",
    "We can suggest a lip colour and blush to go with your lehenga or saree. If you have a favourite lipstick, we can plan the look around it for easy touch-ups between functions.",
  ],
]

const questions = [
  [
    "What does the starting price cover?",
    "The listed prices are estimates for makeup. Tell us if you need hairstyling, saree or dupatta draping, lashes or flowers. Ask for an itemised total before you confirm.",
  ],
  [
    "Can I try the look before my wedding?",
    "Share your wedding date and we’ll check whether a trial is available and what it costs. If you’re undecided, your makeup artist can help you narrow down the options.",
  ],
  [
    "Can you come to my venue?",
    "The studio is at Mithanpura Chowk in Muzaffarpur. For a venue enquiry, send the address and the time you need to be ready. Please confirm travel availability and charges with us first.",
  ],
  [
    "Can my family get ready with me?",
    "Tell us how many people need makeup, which services each person wants and when everyone needs to leave. We’ll check the timings before confirming a group booking.",
  ],
  [
    "How do I confirm my date?",
    "Put your ready time in the booking notes and send the WhatsApp message. Your date is booked when we confirm it.",
  ],
]

function TimingPlanner({ select }: { select: (choice: Choice) => void }) {
  const [look, setLook] = useState(bridalLooks[0])
  const [ready, setReady] = useState("18:00")
  const [hour, minute] = ready.split(":").map(Number)
  const { OPEN, CLOSE } = STUDIO_DATA.BUSINESS.HOURS_BY_DAY[0]
  const latest = Math.floor(
    (Math.min(hour * 60 + minute, CLOSE * 60) - look.service.MINUTES) / 60
  )
  return (
    <section className={panel + " items-center bg-[#eee9e1]"}>
      <div>
        <h2 className={heading}>When should your makeup start?</h2>
        <p className="mt-4 max-w-[40ch] leading-relaxed">
          Enter the time you need your makeup finished. If photos start at
          6 pm and you need an hour for hair, dressing and travel, choose
          5 pm. We’ll suggest when to start.
        </p>
      </div>
      <div className="grid min-w-0 gap-4 rounded-2xl bg-white p-5 md:p-7">
        <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <div className="grid min-w-0 gap-2">
            <label htmlFor="look-plan" className="text-sm">
              Makeup service
            </label>
            <StudioSelect
              id="look-plan"
              label="Makeup service"
              options={bridalLooks.map((item) => item.service.NAME)}
              value={look.service.NAME}
              onChange={(value) => {
                const next = bridalLooks.find(
                  (item) => item.service.NAME === value
                )
                if (next) setLook(next)
              }}
            />
          </div>
          <div className="grid min-w-0 gap-2">
            <label htmlFor="finish-time" className="text-sm">
              Finish by (IST)
            </label>
            <Input
              className="h-12 min-w-0 rounded-xl bg-[#f8f7f4] px-3"
              type="time"
              id="finish-time"
              value={ready}
              onChange={(e) => setReady(e.target.value)}
            />
          </div>
        </div>
        <div
          aria-live="polite"
          className="border-t border-neutral-200 pt-4 leading-relaxed"
        >
          {!ready ? (
            <p>Choose a finish time to see a suggested start.</p>
          ) : latest < OPEN ? (
            <p>
              This would need an earlier start than our usual opening time.{" "}
              <a className="underline" href={phoneLink}>
                Call the studio
              </a>{" "}
              to discuss timings.
            </p>
          ) : (
            <>
              <p className="text-2xl tracking-tight">
                Suggested start &middot; {formatHour(latest)}
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                Allow about {look.service.MINUTES} minutes for makeup. This
                estimate rounds back to the hour. Request your preferred date
                and time below. We’ll check availability on WhatsApp.
              </p>
              <Link
                to="."
                hash="appointment"
                search={true}
                onClick={() => select(look)}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm text-white"
              >
                Request {look.service.NAME.toLowerCase()}{" "}
                <RiArrowRightUpLine aria-hidden="true" className="size-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export function BridalDetails({
  select,
}: {
  select: (choice: Choice) => void
}) {
  return (
    <>
      <section className={panel + " items-start bg-[#222222] text-white"}>
        <h2 className={heading}>A look that feels like you</h2>
        <div className="max-w-[50ch] leading-relaxed">
          <p className="text-xl leading-snug tracking-tight md:text-3xl">
            Do you always wear kajal, even on days you skip everything else?
          </p>
          <p className="mt-4 text-white/80">
            Show us how you line your eyes or bring your favourite lipstick.
            We can keep that part of your everyday look and choose the rest
            around your outfit and the lighting at your venue.
          </p>
        </div>
      </section>
      <section className="mx-[var(--page-inset)] py-9 md:py-[5%]">
        <h2 className={heading}>Planning your bridal look</h2>
        <div className="mt-7 grid gap-6 md:grid-cols-3 md:gap-[4%]">
          {details.map(([title, text], i) => (
            <article key={title} className="border-t border-neutral-300 pt-4">
              <span aria-hidden="true" className="text-sm text-[#50604f]">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-2xl tracking-tight">{title}</h3>
              <p className="mt-3 max-w-[48ch] leading-relaxed text-neutral-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>
      <TimingPlanner select={select} />
      <section className={split}>
        <h2 className={heading}>Bridal booking questions</h2>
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
