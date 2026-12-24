import { STUDIO_DATA } from "@/data/studio-data"
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import appCss from "@workspace/ui/globals.css?url"
import { StudioLayout } from "@/components/layout/studio-layout"
import { NotFoundPage } from "@/components/layout/not-found"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        name: "google-site-verification",
        content: "AW2S-XIz3EHB2aEc_goVb8pfQWlfgrkyNPHxXoOayIY",
      },
      {
        name: "theme-color",
        content: "#f8f7f4",
      },
      {
        name: "description",
        content: STUDIO_DATA.PAGES.HOME.DESCRIPTION,
      },
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: STUDIO_DATA.PAGES.HOME.TITLE,
      },
    ],
    links: [
      { rel: "manifest", href: "/manifest.json" },
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      {
        rel: "icon",
        type: "image/svg+xml",
        sizes: "any",
        href: STUDIO_DATA.BUSINESS.LOGO,
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="scroll-pt-[var(--header-height)] scroll-pb-24 [--header-height:4.75rem] motion-safe:scroll-smooth md:scroll-pb-0 lg:[--header-height:calc(2.75rem+3vw)]"
    >
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#f8f7f4] text-[#181818] [--primary-foreground:#ffffff] [--primary:#181818] [--ring:#788577] max-md:pb-24">
        <StudioLayout>{children}</StudioLayout>

        <Scripts />
      </body>
    </html>
  )
}
