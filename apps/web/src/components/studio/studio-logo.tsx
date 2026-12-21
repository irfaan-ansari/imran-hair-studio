export function StudioLogo() {
  return (
    <a
      className="inline-flex flex-none items-center gap-2 whitespace-nowrap hover:no-underline! max-[401px]:[&_img]:w-8"
      href="/#home"
      aria-label="Imran Hair Studio home"
    >
      <img src="/mark.svg" width="40" height="40" alt="" />
      <span className="font-serif text-[29px] leading-[.95] tracking-[-.055em]">
        Imran
        <small className="mt-[5px] ml-0.5 block font-sans text-[8px] leading-none font-semibold tracking-[.19em] uppercase">
          Hair Studio
        </small>
      </span>
    </a>
  )
}
