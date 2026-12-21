import { useState } from "react"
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
import { StudioLogo } from "./studio-logo"

const navigation = [
  ["services", "Services"],
  ["looks", "Gallery"],
  ["studio", "Studio"],
  ["visit", "Visit"],
  ["contact", "Contact"],
] as const

export function StudioHeader() {
  const [menu, setMenu] = useState(false)
  const links = (
    <NavigationMenuList className="gap-[2em] rounded-xl bg-white/7 px-[1.6em] py-[.8em] backdrop-blur-md">
      {navigation.map(([id, item]) => (
        <NavigationMenuItem key={id}>
          <NavigationMenuLink
            className="p-0 text-[1em] hover:bg-transparent hover:underline focus:bg-transparent focus:underline"
            href={id === "contact" ? "#contact" : "/#" + id}
            onClick={() => setMenu(false)}
          >
            {item}
          </NavigationMenuLink>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
  )
  return (
    <header className="relative z-10 flex items-center justify-between gap-2 px-2.5 py-4 text-[.9em] min-[401px]:gap-[1.4em] min-[401px]:px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:justify-items-start md:p-[1.5%]">
      <StudioLogo />
      <NavigationMenu className="hidden md:flex" aria-label="Main">
        {links}
      </NavigationMenu>
      <Popover open={menu} onOpenChange={setMenu}>
        <PopoverTrigger
          render={
            <Button
              variant="ghost"
              className="ml-auto min-h-11 bg-transparent p-0 text-inherit hover:bg-transparent hover:text-inherit aria-expanded:bg-transparent aria-expanded:text-inherit md:hidden"
            />
          }
        >
          Menu {menu ? "−" : "+"}
        </PopoverTrigger>
        <PopoverContent
          aria-label="Site menu"
          sideOffset={8}
          className="w-52 max-w-[calc(100vw-2rem)] rounded-2xl bg-neutral-800 p-1 text-white md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map(([id, item]) => (
              <a
                key={id}
                href={id === "contact" ? "#contact" : "/#" + id}
                onClick={() => setMenu(false)}
                className="rounded-xl px-4 py-3 hover:bg-white/10 focus-visible:bg-white/10"
              >
                {item}
              </a>
            ))}
          </nav>
        </PopoverContent>
      </Popover>
      <Button
        nativeButton={false}
        render={<a href="#appointment" />}
        className="h-auto justify-self-end rounded-lg bg-white px-[.8em] py-[.75em] text-black hover:bg-white min-[401px]:px-[1.25em]"
        onClick={() => setMenu(false)}
      >
        Book now ↗
      </Button>
    </header>
  )
}
