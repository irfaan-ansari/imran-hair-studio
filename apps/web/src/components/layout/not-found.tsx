import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import {
  RiArrowLeftLine,
  RiArrowRightUpLine,
  RiPhoneLine,
} from "@workspace/ui/components/icons"
import { Button } from "@workspace/ui/components/button"
import { phoneLink } from "@/lib/studio-links"

export function NotFoundPage() {
  return (
    <div className="relative isolate flex h-svh min-h-[700px] flex-col overflow-hidden bg-neutral-900 pt-[var(--header-height)] text-white">
      <img
        src="/images/editorial/violet-highlights.webp"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 via-black/60 to-neutral-950" />
      <main className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-start justify-center px-[var(--page-inset)] py-12">
        <p className="text-sm font-medium tracking-widest text-neutral-300 uppercase">
          Error 404
        </p>
        <p
          aria-hidden="true"
          className="-my-4 text-[min(28vw,220px)] leading-none font-[550] tracking-[-.09em] text-white/15"
        >
          404
        </p>
        <h1 className="mt-2 text-4xl leading-tight tracking-[-.055em] md:text-6xl">
          This page isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-neutral-300 md:text-base">
          The link may be out of date or mistyped. The studio is still open, and
          our services, gallery and booking are just a click away.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            nativeButton={false}
            render={<Link to="/" />}
            className="h-12 gap-2 rounded-xl bg-[#f8f7f4] px-5 text-base text-black hover:bg-white"
          >
            <RiArrowLeftLine aria-hidden="true" className="size-4 shrink-0" />
            Back to home
          </Button>
          <Button
            nativeButton={false}
            render={<Link to="/services" />}
            variant="outline"
            className="h-12 gap-2 rounded-xl border-white/50 bg-black/60 px-5 text-base text-white hover:bg-black/80 hover:text-white"
          >
            Browse services
            <RiArrowRightUpLine
              aria-hidden="true"
              className="size-4 shrink-0"
            />
          </Button>
          <Button
            nativeButton={false}
            render={<a href={phoneLink} />}
            variant="ghost"
            className="h-12 gap-2 rounded-xl px-4 text-base text-white hover:bg-white/10 hover:text-white"
          >
            <RiPhoneLine aria-hidden="true" className="size-4 shrink-0" />
            {STUDIO_DATA.BUSINESS.PHONE}
          </Button>
        </div>
      </main>
    </div>
  )
}
