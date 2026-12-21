import { RevealSection } from "./motion"
import { categories, type ChoiceProps } from "./catalogue"
import { book } from "./studio-data"
import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Field, FieldLabel } from "@workspace/ui/components/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "@workspace/ui/components/native-select"
import { cn } from "@workspace/ui/lib/utils"
import { heading, pill, circle, panel, copy } from "./styles"

const select =
  "w-full [&_select]:h-auto [&_select]:rounded-xl [&_select]:bg-[#f3f3f2] [&_select]:py-3 [&_select]:pr-7 [&_select]:pl-1.5 min-[851px]:[&_select]:p-[.85em] min-[851px]:[&_select]:pr-8 min-[851px]:[&_select]:text-base"

export function Appointment({ choice, onChoiceChange }: ChoiceProps) {
  const [day, setDay] = useState("Any day")
  const [time, setTime] = useState("Any time")
  const { category, service } = choice
  const match = service + " (" + category.name + ")"
  return (
    <RevealSection id="appointment" className={cn(panel, "bg-white")}>
      <div>
        <h2 className={heading}>Request a visit</h2>
        <p className={copy}>
          Choose a service and your preferred day and time. Send the request on
          WhatsApp and wait for the studio to confirm a date and time.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-[1em]">
        <Field className="col-span-full">
          <FieldLabel htmlFor="booking-category">Category</FieldLabel>
          <NativeSelect
            id="booking-category"
            className={select}
            value={category.name}
            onChange={(event) => {
              const next = categories[event.target.selectedIndex]
              onChoiceChange({ category: next, service: next.items[0] })
            }}
          >
            {categories.map((item) => (
              <NativeSelectOption key={item.name}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field className="col-span-full">
          <FieldLabel htmlFor="booking-service">Service</FieldLabel>
          <NativeSelect
            id="booking-service"
            className={select}
            value={service}
            onChange={(event) =>
              onChoiceChange({ category, service: event.target.value })
            }
          >
            {category.items.map((item) => (
              <NativeSelectOption key={item}>{item}</NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="booking-day">Day</FieldLabel>
          <NativeSelect
            id="booking-day"
            className={select}
            value={day}
            onChange={(event) => setDay(event.target.value)}
          >
            {[
              "Any day",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((value) => (
              <NativeSelectOption key={value}>{value}</NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="booking-time">Time</FieldLabel>
          <NativeSelect
            id="booking-time"
            className={select}
            value={time}
            onChange={(event) => setTime(event.target.value)}
          >
            {["Any time", "9 AM – noon", "Noon – 5 PM", "5 PM – 9 PM"].map(
              (value) => (
                <NativeSelectOption key={value}>{value}</NativeSelectOption>
              )
            )}
          </NativeSelect>
        </Field>
        <Button
          nativeButton={false}
          render={
            <a
              href={book(match + ". My preference is " + day + " · " + time)}
            />
          }
          className={cn(pill, "col-span-full mt-[.4em]")}
        >
          Continue to WhatsApp <b className={circle}>↗</b>
        </Button>
      </div>
    </RevealSection>
  )
}
