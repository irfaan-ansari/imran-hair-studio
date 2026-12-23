import { useBookingLink } from "@/components/shared/studio-link"
import { STUDIO_DATA } from "@/data/studio-data"
import {
  RiArrowRightUpLine,
  RiCloseLine,
  RiMenuLine,
} from "@workspace/ui/components/icons"
import { Link, useRouterState } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@workspace/ui/components/navigation-menu"
import { cn } from "@workspace/ui/lib/utils"
import { StudioLogo } from "./studio-logo"

const navigation = STUDIO_DATA.NAVIGATION

const navLink =
  "inline-flex h-9 items-center rounded-lg p-0 px-3 text-[1em] transition-colors duration-150 focus:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 data-[active=true]:focus:bg-transparent"

const inactiveNavLink =
  "text-white/70 hover:bg-white/15 hover:text-white focus-visible:bg-white/15 focus-visible:text-white data-[active=true]:bg-transparent data-[active=true]:hover:bg-white/15"

const activeNavLink =
  "bg-white/15 text-white hover:bg-white/15 focus-visible:bg-white/15 data-[active=true]:bg-white/15 data-[active=true]:hover:bg-white/15 data-[active=true]:focus-visible:bg-white/15"

function isActive(pathname: string, hash: string, href: string) {
  const [path, target] = href.split("#")
  if (target) return pathname === path && hash === target
  if (hash && navigation.some(({ HREF }) => HREF === pathname + "#" + hash))
    return false
  if (path && path !== "/") {
    return pathname === path || pathname.startsWith(path + "/")
  }
  return pathname === "/" && hash === target
}

export function StudioHeader() {
  const bookingLink = useBookingLink()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const { pathname, hash } = useRouterState({
    select: (s) => s.location,
  })

  const links = (
    <NavigationMenuList className="h-11 gap-1 rounded-xl bg-white/7 px-2 py-1 ring-1 ring-white/10 backdrop-blur-md">
      {navigation.map(({ HREF: href, LABEL: item }) => {
        const active = isActive(pathname, hash, href)
        return (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink
              aria-current={active ? "page" : undefined}
              className={cn(navLink, active ? activeNavLink : inactiveNavLink)}
              render={<Link to={href} />}
              onClick={() => setMenu(false)}
            >
              {item}
            </NavigationMenuLink>
          </NavigationMenuItem>
        )
      })}
    </NavigationMenuList>
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-40 -mb-[var(--header-height)] flex h-[var(--header-height)] items-center justify-between gap-2 px-[4.6%] py-4 text-[length:calc(var(--studio-size)*0.9)] leading-[1.2] tracking-[-.035em] text-white transition-colors duration-200 min-[401px]:gap-[1.4em] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-items-start lg:py-[1.5%]",
        scrolled && "bg-neutral-950/95 shadow-sm backdrop-blur-md"
      )}
    >
      <StudioLogo />
      <NavigationMenu className="hidden lg:flex" aria-label="Main">
        {links}
      </NavigationMenu>
      <Popover open={menu} onOpenChange={setMenu}>
        <PopoverTrigger
          render={
            <Button
              variant="ghost"
              className="ml-auto min-h-11 bg-transparent p-0 text-inherit hover:bg-transparent hover:text-inherit aria-expanded:bg-transparent aria-expanded:text-inherit lg:hidden"
            />
          }
        >
          Menu{" "}
          {menu ? (
            <RiCloseLine aria-hidden="true" />
          ) : (
            <RiMenuLine aria-hidden="true" />
          )}
        </PopoverTrigger>
        <PopoverContent
          aria-label="Site menu"
          sideOffset={8}
          className="w-52 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#222222] p-1 text-white lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map(({ HREF: href, LABEL: item }) => {
              const active = isActive(pathname, hash, href)
              return (
                <Link
                  key={href}
                  to={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenu(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-white/75 transition-colors duration-150 hover:bg-white/15 hover:text-white focus-visible:bg-white/15 focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none focus-visible:ring-inset",
                    active && "bg-white/15 text-white"
                  )}
                >
                  {item}
                </Link>
              )
            })}
          </nav>
        </PopoverContent>
      </Popover>
      <Button
        nativeButton={false}
        render={<Link {...bookingLink} />}
        className="justify-self-end rounded-lg bg-[#f8f7f4] px-[.8em] text-[#222222] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[401px]:px-[1.25em]"
        onClick={() => setMenu(false)}
      >
        Book now{" "}
        <RiArrowRightUpLine
          aria-hidden="true"
          className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
        />
      </Button>
    </header>
  )
}
