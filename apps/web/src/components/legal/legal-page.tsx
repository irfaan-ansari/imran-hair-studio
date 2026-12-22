import { STUDIO_DATA } from "@/data/studio-data"
import {
  RiArrowLeftLine,
  RiArrowRightUpLine,
} from "@workspace/ui/components/icons"
import { StudioHeader } from "@/components/layout/studio-header"
import { maps, phoneLink, address } from "@/lib/studio-links"
import type { ReactNode } from "react"

const external = { target: "_blank", rel: "noopener noreferrer" }

export function LegalPage({
  background,
  title,
  updated,
  children,
}: {
  background: string
  title: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <div className="relative isolate overflow-hidden bg-neutral-900 text-white">
        <div className="absolute inset-0 -z-10" style={{ background }} />
        <StudioHeader />
        <div className="px-[4.6%] pt-24 pb-10 md:pt-[10%]">
          <a href="/" className="inline-flex gap-2 text-sm hover:underline">
            <RiArrowLeftLine
              aria-hidden="true"
              className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
            />
            Home
          </a>
          <h1 className="mt-5 text-5xl tracking-[-.065em] md:text-7xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-neutral-300">
            Last updated: {updated}
          </p>
        </div>
      </div>
      <main className="mx-auto max-w-[760px] px-[var(--page-inset)] py-10 md:py-[6%]">
        <div className="space-y-9">{children}</div>

        <LegalContact />
        <nav
          aria-label="Legal pages"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-neutral-300 pt-6 text-sm"
        >
          <a href="/terms" className="underline-offset-4 hover:underline">
            Terms and conditions
          </a>
          <a href="/privacy" className="underline-offset-4 hover:underline">
            Privacy policy
          </a>
        </nav>
      </main>
    </>
  )
}

export function LegalSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl tracking-tighter md:text-3xl">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-neutral-700 md:text-base">
        {children}
      </div>
    </section>
  )
}

function LegalContact() {
  return (
    <LegalSection title="Questions?">
      <p>
        For anything about these terms or your personal information, contact{" "}
        {STUDIO_DATA.BUSINESS.NAME} at {address},{" "}
        {STUDIO_DATA.BUSINESS.REGION}.
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-1">
        <a href={phoneLink} className="underline underline-offset-4">
          {STUDIO_DATA.BUSINESS.PHONE}
        </a>
        <a href={maps} {...external} className="underline underline-offset-4">
          Google Maps{" "}
          <RiArrowRightUpLine
            aria-hidden="true"
            className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
          />
        </a>
      </p>
    </LegalSection>
  )
}
