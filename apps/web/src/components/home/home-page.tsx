import { GoogleReviews } from "@/components/reviews/google-reviews"
import { STUDIO_DATA } from "@/data/studio-data"
import { TrustBadges } from "@/components/home/trust-badges"
import { type Choice } from "@/components/services/catalogue"
import { useState } from "react"
import { Services } from "@/components/services/services"
import { Hero } from "@/components/home/hero"
import { ServiceFinder } from "@/components/booking/service-finder"
import { AboutStudio } from "@/components/about/about-studio"
import { MeetArtist } from "@/components/about/meet-artist"
import { Gallery } from "@/components/gallery/gallery"
import { Faq } from "@/components/visit/faq"
import { Visit } from "@/components/visit/visit"
import { BookingBanner } from "@/components/booking/booking-banner"

export function HomePage() {
  const [choice, setChoice] = useState<Choice>({
    category: STUDIO_DATA.CATEGORIES[0],
    service: STUDIO_DATA.CATEGORIES[0].ITEMS[0],
  })
  return (
    <main>
      <Hero />
      <TrustBadges />
      <Services />
      <div id="finder" className="scroll-mt-4">
        <ServiceFinder choice={choice} onChoiceChange={setChoice} />
      </div>
      <AboutStudio />
      <Gallery />
      <MeetArtist />
      <GoogleReviews />
      <Faq />
      <Visit />
      <BookingBanner />
    </main>
  )
}
