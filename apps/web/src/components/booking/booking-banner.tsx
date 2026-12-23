import { STUDIO_DATA } from "@/data/studio-data"
import { RiArrowRightUpLine } from "@workspace/ui/components/icons"
import { book } from "@/lib/studio-links"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { heading, pill, circle } from "@/components/shared/styles"

export function BookingBanner() {
  return (
    <section
      style={{
        backgroundImage:
          "linear-gradient(#0006,#0006),url(" +
          STUDIO_DATA.BOOKING.BANNER_IMAGE +
          ")",
      }}
      className="mx-(--page-inset) mb-8 rounded-2xl bg-cover bg-center p-[10%] text-center text-white md:mb-16 md:rounded-[1.65vw]"
    >
      <h2 className={heading}>
        {STUDIO_DATA.BOOKING.BANNER_LINES[0]}
        <br />
        {STUDIO_DATA.BOOKING.BANNER_LINES[1]}
      </h2>
      <Button
        nativeButton={false}
        render={<a href={book()} target="_blank" rel="noopener noreferrer" />}
        className={cn(pill, "mx-auto bg-white text-black hover:bg-white")}
      >
        Check times on WhatsApp{" "}
        <span className={circle}>
          <RiArrowRightUpLine
            aria-hidden="true"
            className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
          />
        </span>
      </Button>
    </section>
  )
}
