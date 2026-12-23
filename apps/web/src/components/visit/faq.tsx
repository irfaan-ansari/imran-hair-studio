import { STUDIO_DATA } from "@/data/studio-data"
import { book, phoneLink } from "@/lib/studio-links"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { cn } from "@workspace/ui/lib/utils"
import { heading, split } from "@/components/shared/styles"

const faqTrigger = "gap-[1em] p-0 text-[1.25em] tracking-[-.04em]"
const faqItem =
  "border-t border-neutral-300 py-[1.25em] not-last:border-b-0 data-open:bg-transparent"

export function Faq() {
  return (
    <section id="faq" className={cn(split, "items-start pb-0 md:pb-0")}>
      <h2 className={heading}>Common questions</h2>
      <Accordion
        multiple
        className="rounded-none border-0 [&_p]:mt-[1em] [&_p]:max-w-[48ch] [&_p]:text-neutral-600"
      >
        {STUDIO_DATA.FAQ.map(({ QUESTION, ANSWER, LINK, SUFFIX }) => (
          <AccordionItem key={QUESTION} className={faqItem}>
            <AccordionTrigger className={faqTrigger}>
              {QUESTION}
            </AccordionTrigger>
            <AccordionContent className="pb-0">
              <p>
                {ANSWER}
                {LINK === "WHATSAPP" && (
                  <a href={book()} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                )}
                {LINK === "PHONE" && (
                  <a href={phoneLink}>{STUDIO_DATA.BUSINESS.PHONE}</a>
                )}
                {SUFFIX}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
