import { STUDIO_DATA } from "@/data/studio-data"
import { cn } from "@workspace/ui/lib/utils"
import { heading, split } from "@/components/shared/styles"

export function VisitPreparation() {
  return (
    <section
      id="prepare"
      className={cn(
        split,
        "mx-[var(--page-inset)] items-center rounded-[2vw] bg-white"
      )}
    >
      <img
        className="h-[50vw] w-full rounded-3xl object-cover object-right md:h-full md:min-h-[280px]"
        src={STUDIO_DATA.BOOKING.BANNER_IMAGE}
        alt=""
        loading="lazy"
      />
      <div>
        <h2 className={heading}>Before your visit</h2>
        <ol className="mt-6 list-[decimal-leading-zero] pl-8 marker:text-[#50604f] md:mt-[2em]">
          {STUDIO_DATA.PREPARATION.map((step) => (
            <li
              key={step}
              className="border-t border-neutral-300 py-[1.25em] pl-3 leading-normal"
            >
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
