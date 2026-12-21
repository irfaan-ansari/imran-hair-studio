import { motion } from "motion/react"
import { RevealSection } from "./motion"
import { categories, type ChoiceProps } from "./catalogue"
import { Button } from "@workspace/ui/components/button"
import { FieldLabel } from "@workspace/ui/components/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import { cn } from "@workspace/ui/lib/utils"
import { heading, pill, circle, panel, copy } from "./styles"

export function ServiceFinder({ choice, onChoiceChange }: ChoiceProps) {
  const { category, service } = choice
  return (
    <RevealSection
      id="finder"
      className={cn(panel, "bg-[#211e1b] text-[#fff9ef]")}
    >
      <div>
        <h2 className={heading}>What are you looking for?</h2>
        <RadioGroup
          className="mt-[2em] flex flex-wrap gap-[.6em]"
          aria-label="Service category"
          value={category.name}
          onValueChange={(value) => {
            const next = categories.find((item) => item.name === value)
            if (next) onChoiceChange({ category: next, service: next.items[0] })
          }}
        >
          {categories.map(({ goal, name }) => (
            <FieldLabel
              key={goal}
              className="relative cursor-pointer rounded-full border border-[#857c73] px-[1em] py-[.8em] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-data-checked:bg-[#fff9ef] has-data-checked:text-[#211e1b]"
            >
              <RadioGroupItem value={name} className="sr-only" />
              {goal}
            </FieldLabel>
          ))}
        </RadioGroup>
      </div>
      <div
        className="grid min-w-0 items-center gap-5 sm:grid-cols-[34%_1fr]"
        aria-live="polite"
      >
        <motion.img
          key={category.slug}
          initial={{ opacity: 0.65, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-2/1 w-full rounded-2xl object-cover object-[center_30%] sm:aspect-4/5"
          loading="lazy"
          src={category.image}
          alt=""
        />
        <div>
          <h3 className="text-[1.5em] leading-none font-[550] tracking-tighter min-[851px]:text-[2em]">
            {category.name}
          </h3>
          <p className={copy}>Selected: {service}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {category.items.map((item) => (
              <Button
                key={item}
                variant="ghost"
                aria-pressed={item === service}
                className="h-auto border border-white/30 px-3 py-2 text-xs whitespace-normal aria-pressed:bg-white aria-pressed:text-black"
                onClick={() => onChoiceChange({ category, service: item })}
              >
                {item}
              </Button>
            ))}
          </div>
          <Button
            nativeButton={false}
            render={<a href="#appointment" />}
            className={cn(pill, "bg-[#fff9ef] text-[#211e1b] hover:bg-white")}
          >
            Plan a visit{" "}
            <b className={cn(circle, "bg-neutral-900 text-white")}>↓</b>
          </Button>
        </div>
      </div>
    </RevealSection>
  )
}
