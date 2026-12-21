import { categories, type Choice } from "./components/studio/catalogue"
import { useState } from "react"
import { Services } from "./components/studio/services"
import { Hero } from "./components/studio/hero"
import { ServiceFinder } from "./components/studio/service-finder"
import { AboutStudio } from "./components/studio/about-studio"
import { Gallery } from "./components/studio/gallery"
import { Aftercare } from "./components/studio/aftercare"
import { VisitPreparation } from "./components/studio/visit-preparation"
import { Faq } from "./components/studio/faq"
import { Visit } from "./components/studio/visit"
import { Appointment } from "./components/studio/appointment"
import { BookingBanner } from "./components/studio/booking-banner"
import { StudioFooter } from "./components/studio/studio-footer"

export function Studio() {
  const [choice, setChoice] = useState<Choice>({
    category: categories[0],
    service: categories[0].items[0],
  })
  return (
    <div
      className="mx-auto max-w-[1680px] p-2 text-[clamp(14px,1.15vw,19px)] leading-[1.2] font-medium tracking-[-.035em] md:p-[1vw] [&_a:hover]:brightness-90 [&_button]:cursor-pointer [&_button:hover]:brightness-90"
      id="home"
    >
      <main>
        <Hero />
        <Services />
        <ServiceFinder choice={choice} onChoiceChange={setChoice} />
        <AboutStudio />
        <Gallery />
        <Aftercare />
        <VisitPreparation />
        <Faq />
        <Visit />
        <Appointment choice={choice} onChoiceChange={setChoice} />
        <BookingBanner />
      </main>
      <StudioFooter />
    </div>
  )
}
