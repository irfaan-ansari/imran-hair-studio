import { RevealSection } from "./motion"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { ServiceDialog } from "./service-dialog"
import { heading } from "./styles"

export function AboutStudio() {
  return (
    <RevealSection
      id="studio"
      className="overflow-hidden rounded-[2vw] bg-white"
    >
      <h2
        className={cn(
          heading,
          "mx-auto px-3 py-9 text-center md:w-[78%] md:py-[6%] md:text-[min(3.2vw,54px)]"
        )}
      >
        At Imran Hair Studio, every appointment starts with a conversation.{" "}
        <span className="text-neutral-400">
          Tell us how you wear your hair and how much time you spend styling it.
        </span>
      </h2>
      <figure className="px-3 md:px-[4.6%]">
        <img
          className="block h-[clamp(240px,50vw,400px)] w-full rounded-2xl object-cover md:rounded-3xl"
          width={1536}
          height={1024}
          loading="lazy"
          src="/studio.webp"
          alt="Interior of Imran Hair Studio in Muzaffarpur"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-3 py-5">
          <span>Imran Hair Studio · Muzaffarpur, Bihar</span>
          <ServiceDialog service={3}>
            <Button variant="outline" aria-label="Explore blowouts and waves">
              Blowouts &amp; waves ↗
            </Button>
          </ServiceDialog>
        </figcaption>
      </figure>
    </RevealSection>
  )
}
