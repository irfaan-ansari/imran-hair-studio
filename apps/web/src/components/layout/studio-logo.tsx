import { Link } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"

export function StudioLogo() {
  return (
    <Link
      className="inline-flex flex-none whitespace-nowrap hover:no-underline!"
      to="/"
      hash="home"
      aria-label={`${STUDIO_DATA.BUSINESS.NAME} ${STUDIO_DATA.BUSINESS.WORDMARK_SUBTITLE} home`}
    >
      <span className="font-serif text-[clamp(16px,5.3vw,25px)] leading-[.95] tracking-[-.055em]">
        {STUDIO_DATA.BUSINESS.NAME}
        <small className="mt-[5px] ml-0.5 block font-sans text-[8px] leading-none font-semibold tracking-[.19em] uppercase">
          {STUDIO_DATA.BUSINESS.WORDMARK_SUBTITLE}
        </small>
      </span>
    </Link>
  )
}
