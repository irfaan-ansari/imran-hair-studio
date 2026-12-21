import { maps, book, mapEmbed, directions } from "./studio-data"
import { cn } from "@workspace/ui/lib/utils"
import { StudioLogo } from "./studio-logo"

const footerColumn = "flex flex-col items-start gap-[.8em]"

export function StudioFooter() {
  return (
    <footer className="grid grid-cols-2 gap-x-[1em] gap-y-[2em] px-3 pt-9 pb-5 md:grid-cols-[2fr_1fr_1fr] md:gap-y-[3em] md:px-[4.6%] md:pt-[5%] md:pb-[2%] [&_a]:underline-offset-4 [&_a:hover]:underline">
      <div className={cn(footerColumn, "max-md:col-span-full")}>
        <StudioLogo />
        <a href={maps}>Mithanpura Chowk, Muzaffarpur ↗</a>
        <span>9 AM – 9 PM</span>
        <iframe
          title="Imran Hair Studio at Mithanpura Chowk, Muzaffarpur"
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="mt-1 h-48 w-full max-w-lg rounded-2xl border border-neutral-200 bg-neutral-200 md:w-[92%]"
        />
        <a href={directions} className="text-sm">
          Get directions ↗
        </a>
      </div>
      <div className={footerColumn}>
        <strong className="mb-[.5em] font-medium text-neutral-500">
          Explore
        </strong>
        <a href="/#services">Services</a>
        <a href="/#finder">Service finder</a>
        <a href="/#studio">Studio</a>
        <a href="/#looks">Style inspiration</a>
        <a href="/#aftercare">Styling tips</a>
        <a href="/#prepare">Before your visit</a>
        <a href="/#faq">Common questions</a>
        <a href="/#visit">Visit</a>
      </div>
      <div id="contact" className={footerColumn}>
        <strong className="mb-[.5em] font-medium text-neutral-500">
          Contact
        </strong>
        <a href="#appointment">Request a visit</a>
        <a href="tel:+919958367688">+91 99583 67688</a>
        <a href={book()}>WhatsApp ↗</a>
      </div>
      <div className="col-span-full flex justify-between border-t border-neutral-300 pt-[1.6em] text-[.9em]">
        <span>© {new Date().getFullYear()} Imran Hair Studio</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
