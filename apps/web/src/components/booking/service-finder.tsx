import { STUDIO_DATA } from "@/data/studio-data"
import { rateLabel, type ChoiceProps } from "@/components/services/catalogue"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { BookingTime } from "./booking-time"
import { motion } from "motion/react"
import { FieldLabel } from "@workspace/ui/components/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import { heading, panel, copy } from "@/components/shared/styles"
export function ServiceFinder({ choice, onChoiceChange }: ChoiceProps) {
  const { category, service } = choice

  return (
    <section
      id="appointment"
      className={cn(
        panel,
        "bg-[#222222] text-[#f8f7f4] min-[851px]:grid-cols-2"
      )}
    >
      <div>
        <h2 className={heading}>
          Ready for a new look? Choose your service.
        </h2>
        <p className={copy}>{STUDIO_DATA.BOOKING.FINDER_DESCRIPTION}</p>
        <RadioGroup
          className="mt-[2em] flex flex-wrap gap-[.6em]"
          aria-label="Service category"
          value={category.NAME}
          onValueChange={(value) => {
            const next = STUDIO_DATA.CATEGORIES.find(
              (item) => item.NAME === value
            )
            if (next) onChoiceChange({ category: next, service: next.ITEMS[0] })
          }}
        >
          {STUDIO_DATA.CATEGORIES.map(({ GOAL: goal, NAME: name }) => (
            <FieldLabel
              key={name}
              className={cn(
                "cursor-pointer rounded-full border border-border/30 px-4 py-2 has-data-checked:bg-white",
                category.NAME === name && "bg-white text-black"
              )}
            >
              <RadioGroupItem value={name} className="sr-only hidden" />
              {goal}
            </FieldLabel>
          ))}
        </RadioGroup>
        <div className="mt-6 border-t border-white/20 pt-3">
          <h3 className="text-sm">Choose a service</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {category.ITEMS.map((item) => (
              <Button
                key={item.NAME}
                variant="ghost"
                aria-pressed={item.NAME === service.NAME}
                className="h-auto border border-white/30 px-3 py-2 text-xs whitespace-normal aria-pressed:bg-white aria-pressed:text-black"
                onClick={() => onChoiceChange({ category, service: item })}
              >
                {item.NAME}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid min-w-0 gap-5 self-center rounded-2xl bg-white p-4 text-[#181818] md:p-6">
        <div
          className="grid grid-cols-[26%_1fr] items-center gap-4"
          aria-live="polite"
        >
          <motion.img
            key={category.SLUG}
            initial={{ opacity: 0.65, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-4/5 w-full rounded-2xl object-cover object-[center_30%]"
            loading="lazy"
            src={service.IMAGE}
            alt=""
          />
          <div>
            <h3 className="text-[1.5em] leading-none font-[550] tracking-tighter min-[851px]:text-[2em]">
              {category.NAME}
            </h3>
            <p className={copy}>
              {service.NAME} · {rateLabel(choice)}
            </p>
          </div>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3 text-sm sm:text-base">
          <BookingTime choice={choice} />
        </div>
      </div>
    </section>
  )
}
