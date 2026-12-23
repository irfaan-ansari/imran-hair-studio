import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"

export function StudioLogo() {
  return (
    <Link
      className="inline-flex flex-none items-center gap-2 whitespace-nowrap hover:no-underline! max-[401px]:[&_img]:w-8"
      to="/"
      hash="home"
      aria-label={STUDIO_DATA.BUSINESS.NAME + " home"}
    >
      <img src={STUDIO_DATA.BUSINESS.LOGO} width="40" height="40" alt="" />
      <span className="font-serif text-[29px] leading-[.95] tracking-[-.055em]">
        {STUDIO_DATA.BUSINESS.WORDMARK}
        <small className="mt-[5px] ml-0.5 block font-sans text-[8px] leading-none font-semibold tracking-[.19em] uppercase">
          {STUDIO_DATA.BUSINESS.WORDMARK_SUBTITLE}
        </small>
      </span>
    </Link>
  )
}
