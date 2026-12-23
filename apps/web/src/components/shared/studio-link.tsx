import { Link, useRouterState } from "@tanstack/react-router"
import type { ComponentPropsWithoutRef } from "react"

// Studio data mixes page paths, section links, phone numbers and map URLs.
export function StudioLink({
  href,
  ...props
}: ComponentPropsWithoutRef<"a"> & { href: string }) {
  if (!href.startsWith("/") && !href.startsWith("#")) {
    return <a href={href} {...props} />
  }

  const [path, hash] = href.split("#")
  return path ? (
    <Link to={path} hash={hash} {...props} />
  ) : (
    <Link to="." hash={hash} search={true} {...props} />
  )
}

export function useBookingLink() {
  const needsContact = useRouterState({
    select: ({ location, matches }) =>
      ["/pricing", "/terms", "/privacy"].includes(location.pathname) ||
      matches.length === 1 ||
      matches.some((match) => match.status === "notFound"),
  })
  return needsContact
    ? ({ to: "/contact", hash: "appointment" } as const)
    : ({ to: ".", hash: "appointment", search: true } as const)
}
