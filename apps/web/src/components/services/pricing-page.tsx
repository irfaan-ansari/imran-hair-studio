import { serviceThumbnail } from "@/components/shared/styles"
import { STUDIO_DATA } from "@/data/studio-data"
import { Link } from "@tanstack/react-router"
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
} from "@workspace/ui/components/icons"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"
import { StudioSelect } from "@/components/shared/studio-select"
import { useState } from "react"
import { StudioPage } from "@/components/layout/page"
import { menu, rateLabel } from "@/components/services/catalogue"

const allCategories = STUDIO_DATA.PRICING.ALL_CATEGORIES
export function PricingPage() {
  const [query, setQuery] = useState("")
  const [group, setGroup] = useState(allCategories)
  const rows = menu.filter(
    ({ category, service }) =>
      (group === allCategories || category.GOAL === group) &&
      (category.GOAL + " " + service.NAME)
        .toLowerCase()
        .replaceAll("colour", "color")
        .includes(query.trim().toLowerCase().replaceAll("colour", "color"))
  )
  return (
    <StudioPage
      title={STUDIO_DATA.PAGES.PRICING.HEADING}
      image={STUDIO_DATA.PAGES.PRICING.IMAGE}
      imagePosition="object-[82%_center] md:object-center"
    >
      {() => (
        <section className="mx-auto max-w-[1160px] py-10 max-md:px-3 md:w-[90.8%]">
          <p className="mb-6 text-sm text-neutral-600">
            {STUDIO_DATA.PRICING.NOTICE}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              type="search"
              aria-label="Search services"
              placeholder={STUDIO_DATA.PRICING.SEARCH}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 rounded-xl bg-white px-4 md:text-base"
            />
            <StudioSelect
              label="Filter by category"
              className="bg-white"
              options={[
                allCategories,
                ...STUDIO_DATA.CATEGORIES.map((c) => c.GOAL),
              ]}
              value={group}
              onChange={setGroup}
            />
          </div>
          <p role="status" className="my-5 text-sm text-neutral-600">
            {rows.length} of {menu.length} services
          </p>
          {!rows.length && (
            <Button
              variant="link"
              className="mb-6 underline"
              onClick={() => {
                setQuery("")
                setGroup(allCategories)
              }}
            >
              Clear search and filters
            </Button>
          )}
          {rows.map((row) => (
            <article
              key={row.category.SLUG + row.service.NAME}
              className="group/service grid items-center gap-4 border-t border-neutral-300 py-6 last:border-b lg:grid-cols-[1fr_auto_auto] lg:gap-7"
            >
              <div className="flex items-start gap-3 sm:items-center sm:gap-5">
                <img
                  src={row.service.IMAGE}
                  alt=""
                  loading="lazy"
                  width={160}
                  height={160}
                  className={serviceThumbnail}
                />
                <div>
                  <h2 className="mb-1 text-2xl tracking-tighter">
                    {row.service.NAME}
                  </h2>
                  <Link
                    className="text-sm text-[#50604f] hover:underline"
                    to="/services/$category"
                    params={{ category: row.category.SLUG }}
                  >
                    {row.category.GOAL}{" "}
                    <RiArrowRightUpLine
                      aria-hidden="true"
                      className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                    />
                  </Link>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-neutral-600">
                    {row.service.DESCRIPTION}
                  </p>
                </div>
              </div>
              <p className="tabular-nums">{rateLabel(row)}</p>
              <div className="flex items-center gap-5 text-sm">
                <Button
                  nativeButton={false}
                  render={
                    <Link
                      to="/contact"
                      search={{
                        category: row.category.SLUG,
                        service: row.service.NAME,
                      }}
                      hash="appointment"
                    />
                  }
                  className="h-11 px-5"
                  aria-label={
                    "Book " + row.service.NAME + " · " + row.category.GOAL
                  }
                >
                  Book{" "}
                  <RiArrowRightLine
                    aria-hidden="true"
                    className="inline-block size-[1.1em] shrink-0 align-[-0.15em]"
                  />
                </Button>
              </div>
            </article>
          ))}
        </section>
      )}
    </StudioPage>
  )
}
