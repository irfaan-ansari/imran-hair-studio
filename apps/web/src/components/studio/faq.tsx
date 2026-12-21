import { RevealSection } from "./motion"
import { book } from "./studio-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { cn } from "@workspace/ui/lib/utils"
import { heading, split } from "./styles"

const faqTrigger = "gap-[1em] p-0 text-[1.25em] tracking-[-.04em]"
const faqItem =
  "border-t border-neutral-300 py-[1.25em] not-last:border-b-0 data-open:bg-transparent"

export function Faq() {
  return (
    <RevealSection id="faq" className={cn(split, "items-start pb-0 md:pb-0")}>
      <h2 className={heading}>Common questions</h2>
      <Accordion
        multiple
        className="rounded-none border-0 [&_p]:mt-[1em] [&_p]:max-w-[48ch] [&_p]:text-neutral-600"
      >
        <AccordionItem className={faqItem}>
          <AccordionTrigger className={faqTrigger}>
            How do I confirm an appointment?
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <p>
              Send your preferred service, date and time on{" "}
              <a href={book()}>WhatsApp</a>. Wait for the studio to confirm your
              slot before you travel.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem className={faqItem}>
          <AccordionTrigger className={faqTrigger}>
            Can I get a price before booking?
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <p>
              Call <a href="tel:+919958367688">+91 99583 67688</a> to ask for an
              estimate. For colour, describe your current hair length and the
              shade you want.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem className={faqItem}>
          <AccordionTrigger className={faqTrigger}>
            How much time should I allow?
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <p>
              Timing depends on the service and your hair. If you need to leave
              by a particular time, mention it when you book so the stylist can
              help you plan.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem className={faqItem}>
          <AccordionTrigger className={faqTrigger}>
            How do I change my appointment?
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <p>
              Call the studio or reply in your WhatsApp conversation with your
              original booking time and the new time you’d prefer.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </RevealSection>
  )
}
