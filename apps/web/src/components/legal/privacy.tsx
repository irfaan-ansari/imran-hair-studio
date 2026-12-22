import { STUDIO_DATA } from "@/data/studio-data"
import { LegalPage, LegalSection } from "./legal-page"

const external = { target: "_blank", rel: "noopener noreferrer" }

export function PrivacyPage() {
  const { NAME, PHONE } = STUDIO_DATA.BUSINESS
  return (
    <LegalPage
      background="radial-gradient(ellipse at 84% 110%, #507567, #203d35 48%, #101c19)"
      title={STUDIO_DATA.PAGES.PRIVACY.HEADING}
      updated={STUDIO_DATA.PAGES.PRIVACY.UPDATED}
    >
      <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
        This policy explains what information {NAME} receives when you use this
        website or contact the studio. We keep it simple: we only use what you
        choose to share with us.
      </p>

      <LegalSection title="What we collect">
        <p>
          The website has no account, newsletter signup or contact form that
          stores your details. When you call or message us on WhatsApp, we
          receive the phone number, name and message you choose to send, so we
          can reply and confirm your appointment.
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          We use your contact details and messages only to answer enquiries,
          confirm or change appointments and follow up about a service you
          asked for. We do not sell, rent or share your contact details with
          marketers.
        </p>
      </LegalSection>

      <LegalSection title="Embedded and third-party services">
        <p>
          The footer embeds a Google Maps view, and the site links to our Google
          Maps listing and reviews. When you load or open these, Google may set
          cookies or collect usage data under{" "}
          <a
            href="https://policies.google.com/privacy"
            {...external}
            className="underline underline-offset-4"
          >
            Google's privacy policy
          </a>
          . WhatsApp messages are handled by WhatsApp under its own privacy
          terms.
        </p>
      </LegalSection>

      <LegalSection title="Retention and your choices">
        <p>
          Appointment messages stay in the studio's phone and WhatsApp
          conversation so we can keep track of bookings. You can ask us at any
          time to delete your conversation or stop contacting you; reach us at{" "}
          {PHONE} or in person at the studio.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this policy as our website or practices change. The
          date at the top shows when it was last revised.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
