import { StudioMotion } from "../components/studio/motion"
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import appCss from "@workspace/ui/globals.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        name: "google-site-verification",
        content: "AW2S-XIz3EHB2aEc_goVb8pfQWlfgrkyNPHxXoOayIY",
      },
      {
        name: "theme-color",
        content: "#f3f3f2",
      },
      {
        name: "description",
        content:
          "Haircuts, colour and styling at Imran Hair Studio, Mithanpura Chowk, Muzaffarpur. Call or request an appointment on WhatsApp.",
      },
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Imran Hair Studio | Unisex Salon in Muzaffarpur",
      },
    ],
    links: [
      { rel: "manifest", href: "/manifest.json" },
      { rel: "icon", href: "/mark.svg" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  notFoundComponent: () => (
    <main className="container mx-auto p-4 pt-16">
      <h1>404</h1>
      <p>The requested page could not be found.</p>
    </main>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#f3f3f2] text-neutral-900">
        <StudioMotion>{children}</StudioMotion>
        <Scripts />
      </body>
    </html>
  )
}
