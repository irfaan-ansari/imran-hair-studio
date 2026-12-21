import { LightCard, RevealSection } from "./motion"
import { Link } from "@tanstack/react-router"
import { cn } from "@workspace/ui/lib/utils"
import { categories } from "./catalogue"
import { heading, circle } from "./styles"

export function Services() {
  return (
    <RevealSection id="services" className="px-3 py-9 md:px-[4.6%] md:py-[6%]">
      <h2 className={heading}>Our services</h2>
      {["Male Services", "Female Services"].map((audience) => {
        const group = categories.filter(
          (category) => category.audience === audience
        )
        return (
          <div key={audience} className="mt-8 md:mt-12">
            <h3 className="mb-4 flex items-center gap-5 text-xl tracking-tighter after:h-px after:flex-1 after:bg-neutral-300 md:text-3xl">
              {audience}
            </h3>
            <div
              className={cn(
                "grid grid-cols-2 gap-3 md:gap-[1.5vw]",
                group.length > 2 && "lg:grid-cols-4"
              )}
            >
              {group.map((category) => (
                <LightCard key={category.slug}>
                  <Link
                    to="/services/$category"
                    params={{ category: category.slug }}
                    className={cn(
                      "group relative isolate flex h-auto w-full flex-col items-start justify-end gap-1 overflow-hidden rounded-2xl border-0 bg-neutral-900 p-3 text-left whitespace-normal text-white hover:text-white md:rounded-[1.65vw] md:p-6",
                      group.length === 2
                        ? "aspect-3/4 md:aspect-5/3"
                        : "aspect-3/4"
                    )}
                  >
                    <img
                      loading="lazy"
                      src={category.image}
                      alt=""
                      className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                    <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
                    <strong className="text-base leading-tight font-medium tracking-tighter md:text-[clamp(20px,2vw,32px)]">
                      {category.name}
                    </strong>
                    <span className="mt-1 flex w-full items-center justify-between text-xs md:text-sm">
                      {category.items.length} services{" "}
                      <b className={circle}>↗</b>
                    </span>
                  </Link>
                </LightCard>
              ))}
            </div>
          </div>
        )
      })}
    </RevealSection>
  )
}
