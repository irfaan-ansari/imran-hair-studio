import { useForm, useStore } from "@tanstack/react-form"
import { bookingDefaults, bookingSchema } from "./booking-schema"
import { STUDIO_DATA } from "@/data/studio-data"
import { spaOffer } from "@/lib/spa-offer"
import { Input } from "@workspace/ui/components/input"
import { rateLabel, type ChoiceProps } from "@/components/services/catalogue"
import { Calendar } from "@workspace/ui/components/calendar"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@workspace/ui/components/popover"
import { studioNow, bookingHours, formatHour } from "@/lib/studio-time"
import {
  RiCalendarLine,
  RiTimeLine,
  RiArrowRightUpLine,
} from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import type { Choice } from "@/components/services/catalogue"
import { whatsapp } from "@/lib/studio-links"
import { useEffect, useState } from "react"
import { Field, FieldLabel, FieldError } from "@workspace/ui/components/field"
import { StudioSelect } from "@/components/shared/studio-select"
import { heading, pill, circle, panel, copy } from "@/components/shared/styles"

export function Appointment({ choice, onChoiceChange }: ChoiceProps) {
  const { category, service } = choice
  return (
    <section id="appointment" className={cn(panel, "bg-white")}>
      <div>
        <h2 className={heading}>Book appointment</h2>
        <p className={copy}>{STUDIO_DATA.BOOKING.FORM_DESCRIPTION}</p>
        <div
          className="mt-6 rounded-2xl bg-[#f8f7f4] p-5 leading-relaxed"
          aria-live="polite"
        >
          <strong>{service.NAME}</strong>
          <p>{rateLabel(choice)}</p>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-[1em]">
        <Field className="col-span-full">
          <FieldLabel htmlFor="booking-category">Category</FieldLabel>
          <StudioSelect
            id="booking-category"
            label="Category"
            value={category.NAME}
            options={STUDIO_DATA.CATEGORIES.map((item) => item.NAME)}
            onChange={(name) => {
              const next = STUDIO_DATA.CATEGORIES.find(
                (item) => item.NAME === name
              )
              if (next)
                onChoiceChange({ category: next, service: next.ITEMS[0] })
            }}
          />
        </Field>
        <Field className="col-span-full">
          <FieldLabel htmlFor="booking-service">Service</FieldLabel>
          <StudioSelect
            id="booking-service"
            label="Service"
            value={service.NAME}
            options={category.ITEMS.map((item) => item.NAME)}
            onChange={(value) => {
              const next = category.ITEMS.find((item) => item.NAME === value)
              if (next) onChoiceChange({ category, service: next })
            }}
          />
        </Field>
        <BookingTime choice={choice} />
      </div>
    </section>
  )
}

const trigger =
  "flex h-12 w-full min-w-0 items-center gap-2 rounded-xl border border-input bg-[#f8f7f4] px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring"

const dateLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
})

export function BookingTime({ choice }: { choice: Choice }) {
  const { service, category } = choice
  const [open, setOpen] = useState<"date" | "time" | null>(null)

  const form = useForm({
    defaultValues: bookingDefaults,
    validators: { onSubmit: bookingSchema(service.MINUTES) },
    onSubmitInvalid: () =>
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(
            '#appointment form [aria-invalid="true"]:not(:disabled)'
          )
          ?.focus()
      }),
    onSubmit: ({ value }) => {
      const { name, notes, date, hour } = value
      if (!date || hour === null) return

      const message = [
        STUDIO_DATA.BOOKING.REQUEST +
          " " +
          service.NAME +
          " (" +
          category.NAME +
          ").",
        "Name: " + name.trim(),
        "Preferred date: " + dateLabel.format(date),
        "Preferred time: " + formatHour(hour),
        spaOffer(choice, date),
        notes.trim() && "Notes: " + notes.trim(),
        "Could you confirm availability?",
      ]
        .filter(Boolean)
        .join("\n")

      window.location.assign(whatsapp(message))
    },
  })
  const date = useStore(form.store, (state) => state.values.date)
  const hour = useStore(form.store, (state) => state.values.hour)
  const [now, setNow] = useState(() => studioNow())

  useEffect(() => {
    const update = () => setNow(studioNow())
    const timer = window.setInterval(update, 30000)
    window.addEventListener("focus", update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("focus", update)
    }
  }, [])

  const today = new Date(now)

  today.setHours(0, 0, 0, 0)

  const available = (day: Date) => bookingHours(day, service.MINUTES, now)
  const selected = date && available(date).length ? date : undefined
  const hours = selected ? available(selected) : []
  const offer = selected && spaOffer(choice, selected)
  const time =
    hour !== null && hours.includes(hour) ? formatHour(hour) : "Pick time"
  return (
    <form
      className="col-span-full grid min-w-0 grid-cols-2 gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <form.Field name="name">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid
          return (
            <Field data-invalid={isInvalid} className="col-span-full">
              <FieldLabel htmlFor="booking-name">Name *</FieldLabel>
              <Input
                id="booking-name"
                aria-invalid={isInvalid}
                aria-describedby={isInvalid ? "booking-name-error" : undefined}
                onBlur={field.handleBlur}
                name={field.name}
                required
                autoComplete="name"
                placeholder="Your name"
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                className="h-12 rounded-xl border-input bg-[#f8f7f4] md:text-base"
              />
              {isInvalid && (
                <FieldError
                  id="booking-name-error"
                  errors={field.state.meta.errors}
                />
              )}
            </Field>
          )
        }}
      </form.Field>
      <form.Field name="date">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid
          return (
            <Field data-invalid={isInvalid} className="min-w-0">
              <FieldLabel htmlFor="booking-date">Date *</FieldLabel>
              <Popover
                open={open === "date"}
                onOpenChange={(v) => setOpen(v ? "date" : null)}
              >
                <PopoverTrigger
                  type="button"
                  id="booking-date"
                  aria-invalid={isInvalid}
                  aria-describedby={
                    isInvalid ? "booking-date-error" : undefined
                  }
                  onBlur={field.handleBlur}
                  className={trigger}
                >
                  <RiCalendarLine
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                  <span className="truncate">
                    {selected ? dateLabel.format(selected) : "Pick date"}
                  </span>
                </PopoverTrigger>
                <PopoverContent
                  aria-label="Preferred date"
                  align="start"
                  className="max-h-[var(--available-height)] w-fit gap-0 overflow-auto rounded-2xl p-1"
                >
                  <Calendar
                    mode="single"
                    required
                    today={today}
                    selected={selected}
                    defaultMonth={selected ?? today}
                    startMonth={today}
                    disabled={(day) => day < today || !available(day).length}
                    onSelect={(d) => {
                      field.handleChange(d)
                      if (hour !== null && !available(d).includes(hour))
                        form.setFieldValue("hour", null)
                      setOpen(null)
                    }}
                    className="[--cell-size:clamp(2rem,11vw,2.5rem)]"
                  />
                </PopoverContent>
              </Popover>
              {isInvalid && (
                <FieldError
                  id="booking-date-error"
                  errors={field.state.meta.errors}
                />
              )}
            </Field>
          )
        }}
      </form.Field>
      <form.Field name="hour">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid
          return (
            <Field data-invalid={isInvalid} className="min-w-0">
              <FieldLabel htmlFor="booking-time">Time *</FieldLabel>
              <Popover
                open={open === "time"}
                onOpenChange={(v) => setOpen(v ? "time" : null)}
              >
                <PopoverTrigger
                  type="button"
                  id="booking-time"
                  disabled={!selected}
                  aria-invalid={isInvalid}
                  aria-describedby={
                    isInvalid ? "booking-time-error" : undefined
                  }
                  onBlur={field.handleBlur}
                  className={trigger}
                >
                  <RiTimeLine aria-hidden="true" className="size-4 shrink-0" />
                  <span className="truncate">{time}</span>
                </PopoverTrigger>
                <PopoverContent
                  aria-label="Preferred time"
                  align="end"
                  className="max-h-[var(--available-height)] w-76 max-w-[94vw] gap-2 overflow-auto rounded-2xl p-3"
                >
                  <p className="px-1 text-sm font-medium">
                    Preferred time (IST)
                  </p>
                  <div className="grid grid-cols-3 gap-1">
                    {hours.map((h) => (
                      <Button
                        type="button"
                        key={h}
                        variant={time === formatHour(h) ? "default" : "outline"}
                        className="h-10 px-1 text-xs"
                        aria-pressed={time === formatHour(h)}
                        onClick={() => {
                          field.handleChange(h)
                          setOpen(null)
                        }}
                      >
                        {formatHour(h)}
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
              {isInvalid && (
                <FieldError
                  id="booking-time-error"
                  errors={field.state.meta.errors}
                />
              )}
            </Field>
          )
        }}
      </form.Field>
      {offer && (
        <p
          role="status"
          className="col-span-full rounded-xl bg-[#e7f6ed] p-3 text-sm text-[#1c6b3d]"
        >
          {offer}
        </p>
      )}
      <form.Field name="notes">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid
          return (
            <Field data-invalid={isInvalid} className="col-span-full">
              <FieldLabel htmlFor="booking-notes">
                Additional notes (optional)
              </FieldLabel>
              <textarea
                id="booking-notes"
                aria-invalid={isInvalid}
                aria-describedby={isInvalid ? "booking-notes-error" : undefined}
                onBlur={field.handleBlur}
                name={field.name}
                rows={3}
                maxLength={500}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Stylist preference, hair goals or special requests"
                className="w-full resize-y rounded-xl border border-input bg-[#f8f7f4] p-3 text-base leading-relaxed placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-ring"
              />
              {isInvalid && (
                <FieldError
                  id="booking-notes-error"
                  errors={field.state.meta.errors}
                />
              )}
            </Field>
          )
        }}
      </form.Field>
      <Button
        type="submit"
        className={cn(
          pill,
          "col-span-full mt-[.4em] max-w-full text-sm sm:text-base"
        )}
      >
        Continue to WhatsApp{" "}
        <span className={circle}>
          <RiArrowRightUpLine aria-hidden="true" className="size-[1.1em]" />
        </span>
      </Button>
    </form>
  )
}
