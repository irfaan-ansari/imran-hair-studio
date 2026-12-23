import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { ServiceFinder } from "@/components/booking/service-finder"
import { StudioPage } from "@/components/layout/page"
import { menu, type Choice } from "@/components/services/catalogue"
import { heading } from "@/components/shared/styles"
import { STUDIO_DATA } from "@/data/studio-data"

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Salon services in Muzaffarpur | Imran Hair Studio" },
      {
        name: "description",
        content:
          "Explore haircuts, beard styling, colour, skin care and bridal makeup at Imran Hair Studio in Mithanpura Chowk. Compare starting prices and book a visit.",
      },
    ],
  }),
  component: ServicesPage,
})

const chapters = [
  {
    id: "cuts",
    label: "Cuts & care",
    title: "How do you wear your hair most days?",
    story:
      "If you tie it up for work, show us where the shorter pieces slip out. If you wear it loose, let us see where it falls. That helps us decide where the first layer should sit or how close to take the sides.",
    groups: ["female-hair", "male-hair"],
    image: "/images/work/curtain-bangs.webp",
  },
  {
    id: "colour",
    label: "Colour",
    title: "A little light around the face.",
    story:
      "A few brighter strands can bring out the shape of a cut. For a softer grow-out, ask about balayage. If you love your current shade and just want the roots to match, start with a touch-up.",
    groups: ["hair-coloring"],
    image: "/images/work/ribbon-highlights.webp",
  },
  {
    id: "skin",
    label: "Skin care",
    title: "Leave a little time for your skin.",
    story:
      "A cleanup can fit into the same visit as a haircut. If you’re planning a facial before a wedding, tell us the date and how your skin usually reacts so we can plan the timing together.",
    groups: ["female-skin", "male-skin"],
    image: "/images/editorial/womens-skin.webp",
  },
  {
    id: "makeup",
    label: "Makeup",
    title: "What time do you need to be ready?",
    story:
      "Tell us when the ceremony or photos start. We’ll work backwards from there and suggest when to come in, allowing time for you to get dressed.",
    groups: ["makeup"],
    image: "/images/editorial/makeup.webp",
  },
]

function ServicesPage() {
  const [choice, setChoice] = useState<Choice>(menu[0])
  return (
    <StudioPage
      title="Services"
      image="/images/editorial/services-banner.png"
      imagePosition="object-[60%_center]"
    >
      {() => (
        <>
          <nav
            aria-label="Service chapters"
            className="flex justify-evenly border-b border-black/10 px-1 text-xs sm:justify-center sm:gap-8 sm:text-base"
          >
            {chapters.map(({ id, label }, index) => (
              <Link
                key={id}
                to="."
                hash={id}
                search={true}
                className="flex min-h-14 items-center gap-2 px-1 underline-offset-4 hover:underline lg:min-h-18"
              >
                <span
                  aria-hidden="true"
                  className="hidden text-xs text-[#50604f] sm:inline"
                >
                  0{index + 1}
                </span>
                {label}
              </Link>
            ))}
          </nav>
          <div className="mx-[var(--page-inset)]">
            {chapters.map(
              ({ id, label, title, story, groups, image }, index) => (
                <section
                  key={id}
                  id={id}
                  aria-labelledby={id + "-title"}
                  className="grid items-center gap-6 py-9 md:grid-cols-2 md:gap-[7%] md:py-[5%]"
                >
                  <div className={index % 2 ? "md:order-last" : ""}>
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="aspect-5/4 max-h-[75svh] w-full rounded-3xl object-cover object-[center_30%] md:aspect-4/5"
                    />
                  </div>
                  <div className="px-1 md:max-w-[34rem] md:justify-self-center">
                    <p className="mb-5 flex items-center gap-3 text-sm text-[#50604f]">
                      <span className="border-b border-current pb-1">
                        0{index + 1}
                      </span>
                      {label}
                    </p>
                    <h2
                      id={id + "-title"}
                      className={heading + " text-balance"}
                    >
                      {title}
                    </h2>
                    <p className="mt-5 max-w-[46ch] leading-relaxed text-neutral-600">
                      {story}
                    </p>
                    <div className="mt-7 divide-y divide-black/15 border-y border-black/15">
                      {STUDIO_DATA.CATEGORIES.filter((category) =>
                        groups.includes(category.SLUG)
                      ).map((category) => (
                        <Link
                          key={category.SLUG}
                          to="/services/$category"
                          params={{ category: category.SLUG }}
                          className="group flex items-center justify-between gap-2 py-4"
                        >
                          <span className="text-lg tracking-tight md:text-xl">
                            {category.GOAL}
                          </span>
                          <span className="flex items-center gap-3 text-sm whitespace-nowrap">
                            From ₹
                            {Math.min(
                              ...category.ITEMS.map((item) => item.PRICE_INR)
                            ).toLocaleString("en-IN")}
                            <span className="grid size-9 place-items-center rounded-full bg-white transition-colors group-hover:bg-primary group-hover:text-white">
                              <RiArrowRightUpLine aria-hidden="true" />
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              )
            )}
          </div>
          <div id="finder">
            <ServiceFinder choice={choice} onChoiceChange={setChoice} />
          </div>
        </>
      )}
    </StudioPage>
  )
}
