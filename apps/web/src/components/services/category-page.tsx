import { serviceThumbnail } from "@/components/shared/styles"
import {
  rateLabel,
  type Category,
} from "@/components/services/catalogue"
import {
  RiArrowLeftLine,
  RiArrowRightDownLine,
  RiArrowRightUpLine,
} from "@workspace/ui/components/icons"
import { motion } from "motion/react"
import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Button } from "@workspace/ui/components/button"
import { Appointment } from "@/components/booking/appointment"
import { StudioHeader } from "@/components/layout/studio-header"

export function CategoryPage({ category }: { category: Category }) {
  const [choice, setChoice] = useState({ category, service: category.ITEMS[0] })
  return (
    <>
      <div className="relative isolate overflow-hidden bg-neutral-900 text-white">
        <img
          src={category.IMAGE}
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
            <RiArrowLeftLine
              aria-hidden="true"
              className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
            />{" "}
            All services
          </Link>
          <h1
            className="mt-5 max-w-[11ch] text-5xl leading-[.98] font-[550] tracking-tighter md:text-[min(6vw,96px)]"
            aria-label={category.NAME}
          >
            <span className="-mb-1 block overflow-hidden pb-1">
              <span className="block">{category.NAME}</span>
            </span>
          </h1>
        </div>
      </div>
      <main>
        <section className="mx-auto max-w-[1160px] py-10 max-md:px-3 md:w-[90.8%] md:py-[5%]">
          <h2 className="mb-6 text-3xl tracking-tighter md:text-5xl">
            Plan your visit
          </h2>
          <p className="mb-5 max-w-[65ch] leading-relaxed text-neutral-600">
            {category.GUIDANCE}
          </p>
          <a
            href="/pricing"
            className="mb-8 inline-block underline underline-offset-4"
          >
            Compare all services{" "}
            <RiArrowRightUpLine
              aria-hidden="true"
              className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
            />
          </a>
          <ul className="divide-y divide-neutral-300 border-y border-neutral-300">
            {category.ITEMS.map((service) => (
              <motion.li
                initial={{ y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                key={service.NAME}
                className="group/service grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 py-6 pl-4 sm:pl-5 md:grid-cols-[auto_1fr_1.4fr_auto] md:gap-6 lg:gap-8"
              >
                <img
                  src={service.IMAGE ?? category.IMAGE}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  className={serviceThumbnail + " max-md:row-span-3 max-md:self-start"}
                />
                <h3 className="text-xl leading-tight tracking-tighter md:text-3xl">
                  {service.NAME}
                </h3>
                <p className="max-w-[52ch] text-sm leading-relaxed text-neutral-600 max-md:col-start-2 md:text-base">
                  {service.DESCRIPTION}
                  <span className="mt-2 block font-medium text-[#50604f]">
                    {rateLabel({ category, service })}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-3 max-md:col-start-2">
                  <Button
                    nativeButton={false}
                    render={<a href="#appointment" />}
                    className="justify-self-start max-md:col-start-2"
                    aria-label={"Book " + service.NAME}
                    onClick={() => setChoice({ category, service })}
                  >
                    Book{" "}
                    <RiArrowRightDownLine
                      aria-hidden="true"
                      className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                    />
                  </Button>
                </div>
              </motion.li>
            ))}
          </ul>
        </section>
        <Appointment choice={choice} onChoiceChange={setChoice} />
      </main>
    </>
  )
}
