import type { ReactElement } from "react"
import { styleDetails, book } from "./studio-data"
import { Button } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@workspace/ui/components/dialog"
import { pill, circle } from "./styles"

export function ServiceDialog({
  service,
  look,
  children,
}: {
  service: number
  look?: { label: string; portrait: ReactElement }
  children: ReactElement
}) {
  const [title, photo, description] = styleDetails[service]
  return (
    <Dialog>
      <DialogTrigger render={children} />
      <DialogContent className="max-h-[90dvh] max-w-[min(92vw,460px)] gap-0 overflow-auto rounded-3xl p-0 sm:max-w-[460px]">
        {look ? (
          <div className="relative h-[min(35vh,110vw)] overflow-hidden">
            {look.portrait}
          </div>
        ) : (
          <img
            className="h-[35vh] w-full object-cover"
            src={"/" + photo + ".webp"}
            alt={title}
          />
        )}
        <DialogHeader className="p-[9%]">
          <DialogTitle className="text-[2em] leading-[1.05] tracking-tighter">
            {look?.label ?? title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
          <Button
            nativeButton={false}
            render={
              <a href={book(look ? title + " (" + look.label + ")" : title)} />
            }
            className={pill}
          >
            Book on WhatsApp <b className={circle}>↗</b>
          </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
