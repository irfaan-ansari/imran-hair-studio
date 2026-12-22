import { STUDIO_DATA } from "@/data/studio-data"
import { useState, type ReactNode } from "react"
import { type Choice } from "@/components/services/catalogue"
import { StudioHeader } from "./studio-header"
import { Appointment } from "@/components/booking/appointment"

export function StudioPage({
  title,
  image,
  imagePosition = "object-[center_36%]",
  bookingSection: BookingSection = Appointment,
  initialChoice,
  children,
}: {
  title: string
  image: string
  imagePosition?: string
  bookingSection?: typeof Appointment
  initialChoice?: Choice
  children: (select: (choice: Choice) => void) => ReactNode
}) {
  const [choice, select] = useState<Choice>(
    initialChoice ?? {
      category: STUDIO_DATA.CATEGORIES[0],
      service: STUDIO_DATA.CATEGORIES[0].ITEMS[0],
    }
  )
  return (
    <>
      <div className="relative isolate overflow-hidden bg-neutral-900 text-white">
        <img
          src={image}
          alt=""
          className={`absolute inset-0 -z-10 size-full object-cover ${imagePosition}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-black/65 via-black/10 to-black/65"
        />
        <StudioHeader />
        <div className="px-[4.6%] pt-24 pb-10 md:pt-[10%]">
          <p className="mb-3 text-sm">
            {STUDIO_DATA.BUSINESS.STREET} · {STUDIO_DATA.BUSINESS.CITY}
          </p>
          <h1 className="text-5xl tracking-[-.065em] md:text-7xl">{title}</h1>
        </div>
      </div>
      <main>
        {children(select)}
        <BookingSection choice={choice} onChoiceChange={select} />
      </main>
    </>
  )
}
