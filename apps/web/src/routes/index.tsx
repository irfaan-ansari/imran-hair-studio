import { HomePage } from "@/components/home/home-page"
import { STUDIO_DATA } from "@/data/studio-data"
import { maps, phoneNumber } from "@/lib/studio-links"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HairSalon",
          name: STUDIO_DATA.BUSINESS.NAME,
          telephone: phoneNumber,
          hasMap: maps,
          address: {
            "@type": "PostalAddress",
            streetAddress: STUDIO_DATA.BUSINESS.STREET,
            addressLocality: STUDIO_DATA.BUSINESS.CITY,
            addressRegion: STUDIO_DATA.BUSINESS.REGION,
            addressCountry: STUDIO_DATA.BUSINESS.COUNTRY,
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Salon services",
            itemListElement: STUDIO_DATA.CATEGORIES.map((c) => ({
              "@type": "OfferCatalog",
              name: c.GOAL,
              itemListElement: c.ITEMS.map(({ NAME: name }) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            })),
          },
        }),
      },
    ],
  }),
  component: HomePage,
})
