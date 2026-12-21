import { RevealSection } from "./motion"
import { book } from "./studio-data"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { heading, pill, circle } from "./styles"

export function BookingBanner() {
  return (
    <RevealSection className="rounded-2xl bg-[linear-gradient(#0006,#0006),url(/craft.webp)] bg-cover bg-center p-[10%] text-center text-white md:rounded-[1.65vw]">
      <h2 className={heading}>
        Ready for a<br />
        new look?
      </h2>
      <Button
        nativeButton={false}
        render={<a href={book()} />}
        className={cn(pill, "mx-auto bg-white text-black hover:bg-white")}
      >
        Book on WhatsApp <b className={circle}>↗</b>
      </Button>
    </RevealSection>
  )
}
