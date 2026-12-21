import { RevealSection } from "./motion"
import { cn } from "@workspace/ui/lib/utils"
import { heading, split } from "./styles"

export function VisitPreparation() {
  return (
    <RevealSection
      id="prepare"
      className={cn(split, "items-center rounded-[2vw] bg-white")}
    >
      <img
        className="h-[50vw] w-full rounded-3xl object-cover md:h-full md:min-h-[280px]"
        src="/craft.webp"
        alt=""
        loading="lazy"
      />
      <div>
        <h2 className={heading}>Before your visit</h2>
        <ol className="mt-6 list-[decimal-leading-zero] pl-8 marker:text-[#896441] md:mt-[2em]">
          <li className="border-t border-neutral-300 py-[1.25em] pl-3 leading-normal">
            Save a photo of a cut or shade you like. Pick out the details you
            want to keep.
          </li>
          <li className="border-t border-neutral-300 py-[1.25em] pl-3 leading-normal">
            Think about how much time you want to spend styling your hair each
            morning.
          </li>
          <li className="border-t border-neutral-300 py-[1.25em] pl-3 leading-normal">
            For colour appointments, note when you last used dye, bleach or
            henna.
          </li>
        </ol>
      </div>
    </RevealSection>
  )
}
