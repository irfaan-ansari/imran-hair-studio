import { motion } from "motion/react"
import { RevealTitle } from "../components/studio/motion"
import { useState } from "react"
import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { Button } from "@workspace/ui/components/button"
import { Appointment } from "../components/studio/appointment"
import { categories, type Category } from "../components/studio/catalogue"
import { details, serviceImages } from "../components/studio/service-details"
import { StudioHeader } from "../components/studio/studio-header"
import { StudioFooter } from "../components/studio/studio-footer"

export const Route = createFileRoute("/services/$category")({
  loader: ({ params }) => {
    const category = categories.find((item) => item.slug === params.category)
    if (!category) throw notFound()
    return category
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: loaderData.name + " | Imran Hair Studio" },
          {
            name: "description",
            content:
              "Explore " +
              loaderData.name +
              " at Imran Hair Studio, Muzaffarpur. Choose a service and request an appointment.",
          },
        ]
      : [],
  }),
  component: ServicePage,
})

function ServicePage() {
  const category = Route.useLoaderData()
  return <CategoryPage key={category.slug} category={category} />
}

function CategoryPage({ category }: { category: Category }) {
  const [choice, setChoice] = useState({ category, service: category.items[0] })
  return (
    <div
      id="home"
      className="mx-auto max-w-[1680px] p-2 font-medium tracking-tight md:p-[1vw] [&_button]:cursor-pointer"
    >
      <div className="relative isolate overflow-hidden rounded-3xl bg-neutral-900 text-white">
        <img
          src={category.image}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:left-auto md:w-3/5"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-neutral-950 via-black/25 to-black/50 md:bg-linear-to-r md:from-neutral-900 md:from-40% md:via-neutral-900/50 md:to-transparent" />
        <StudioHeader />
        <div className="px-[4.6%] pt-40 pb-8 md:py-[7%]">
          <Link
            to="/"
            hash="services"
            className="inline-flex gap-2 text-sm hover:underline"
          >
            ← All services
          </Link>
          <RevealTitle
            lines={[category.name]}
            className="mt-5 max-w-[11ch] text-5xl leading-[.98] font-[550] tracking-[-.065em] md:text-[min(6vw,96px)]"
          />
        </div>
      </div>
      <main>
        <section className="px-3 py-10 md:px-[4.6%] md:py-[5%]">
          <h2 className="mb-6 text-3xl tracking-tighter md:text-5xl">
            Choose a service
          </h2>
          <ul className="divide-y divide-neutral-300 border-y border-neutral-300">
            {category.items.map((service) => (
              <motion.li
                initial={{ y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                key={service}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 py-6 md:grid-cols-[auto_1fr_1.4fr_auto] md:gap-6 lg:gap-8"
              >
                <img
                  src={
                    serviceImages[category.slug]?.[service] ?? category.image
                  }
                  alt=""
                  width={128}
                  height={128}
                  loading="lazy"
                  className="size-20 rounded-2xl object-cover object-[center_30%] max-md:row-span-3 max-md:self-start md:size-24 lg:size-32"
                />
                <h3 className="text-xl leading-tight tracking-tighter md:text-3xl">
                  {service}
                </h3>
                <p className="max-w-[52ch] text-sm leading-relaxed text-neutral-600 max-md:col-start-2 md:text-base">
                  {details[service]}
                </p>
                <Button
                  nativeButton={false}
                  render={<a href="#appointment" />}
                  className="justify-self-start max-md:col-start-2"
                  aria-label={"Book " + service}
                  onClick={() => setChoice({ category, service })}
                >
                  Book ↘
                </Button>
              </motion.li>
            ))}
          </ul>
        </section>
        <Appointment choice={choice} onChoiceChange={setChoice} />
      </main>
      <StudioFooter />
    </div>
  )
}
