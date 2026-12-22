import { STUDIO_DATA } from "@/data/studio-data"
import { LegalPage, LegalSection } from "./legal-page"

export function TermsPage() {
  const { NAME, HOURS, PHONE } = STUDIO_DATA.BUSINESS
  return (
    <LegalPage
      background="linear-gradient(125deg, #201816 24%, #563a2c 68%, #302120)"
      title={STUDIO_DATA.PAGES.TERMS.HEADING}
      updated={STUDIO_DATA.PAGES.TERMS.UPDATED}
    >
      <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
        These terms cover appointments and use of the {NAME} website at{" "}
        {STUDIO_DATA.BUSINESS.STREET}, {STUDIO_DATA.BUSINESS.CITY}. By requesting
        an appointment or visiting the studio, you agree to them.
      </p>

      <LegalSection title="Booking and confirmation">
        <p>
          Appointment requests sent through this website or by phone are
          requests, not confirmed bookings. A slot is only confirmed once the
          studio replies on WhatsApp or by phone to agree on a date and time.
        </p>
        <p>
          Studio hours are {HOURS}. Requests sent outside these hours are
          answered when the studio reopens. Please provide the service you want
          and a preferred day and time so we can check availability.
        </p>
      </LegalSection>

      <LegalSection title="Changes and cancellations">
        <p>
          If you need to reschedule or cancel, let us know as early as possible
          on WhatsApp or at {PHONE}. Because appointments are held for you, we
          ask for at least a few hours' notice. Repeated no-shows may mean we
          can no longer hold advance slots.
        </p>
      </LegalSection>

      <LegalSection title="Services and estimates">
        <p>
          Prices shown or quoted are estimates based on the information shared
          before your visit. The final price is confirmed at the studio after a
          consultation, since hair length, density, previous colour and the
          products required can change the work involved.
        </p>
        <p>
          For colour, lightening or chemical services, tell us about previous
          dye, bleach or henna and any allergies or scalp conditions. We may
          recommend a patch test or decline a service if it is not safe to
          perform. Results depend on your starting hair and aftercare.
        </p>
      </LegalSection>

      <LegalSection title="Payments">
        <p>
          Payment is settled directly at the studio. This website does not take
          online payments or collect card details.
        </p>
      </LegalSection>

      <LegalSection title="Website content">
        <p>
          Service descriptions, photos and estimates are for guidance. We may
          update the website, prices and these terms at any time; the version
          shown here with the date above applies to your visit.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
