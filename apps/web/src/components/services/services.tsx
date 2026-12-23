import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"

import { Link } from "@tanstack/react-router"
import { heading, circle } from "@/components/shared/styles"

export function Services() {
  return (
    <section id="services" className="px-3 py-9 md:px-[4.6%] md:py-[6%]">
      <h2 className={heading}>Services for women and men</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-[1.5vw]">
        {STUDIO_DATA.CATEGORIES.map((category) => (
          <Link
            key={category.SLUG}
            to="/services/$category"
            params={{ category: category.SLUG }}
            className="group relative isolate flex aspect-3/4 h-auto w-full flex-col items-start justify-end gap-1 overflow-hidden rounded-2xl border-0 bg-neutral-900 p-3 text-left whitespace-normal text-white hover:text-white md:aspect-4/5 md:rounded-[1.65vw] md:p-6"
          >
            <img
              loading="lazy"
              src={category.IMAGE}
              alt=""
              className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
            <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
            <strong className="text-base leading-tight font-medium tracking-tighter md:text-[clamp(20px,2vw,32px)]">
              {category.NAME}
            </strong>
            <span className="mt-1 flex w-full items-center justify-between text-xs md:text-sm">
              {category.ITEMS.length} services{" "}
              <span className={circle}>
                <RiArrowRightUpLine
                  aria-hidden="true"
                  className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
