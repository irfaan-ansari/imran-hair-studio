import { StudioHeader } from "./studio-header"
import type { ReactNode } from "react"
import { StudioFooter } from "./studio-footer"

export function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <div
      id="home"
      className="w-full text-[length:var(--studio-size)] leading-[1.2] font-medium tracking-[-.035em] [--page-inset:0.75rem] [--studio-size:clamp(14px,1.15vw,19px)] md:[--page-inset:4.6%] [&_a:hover]:brightness-90 [&_button]:cursor-pointer [&_button:hover]:brightness-90"
    >
      <StudioHeader />
      {children}
      <StudioFooter />
    </div>
  )
}
