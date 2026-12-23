import { createFileRoute, notFound } from "@tanstack/react-router"
import { STUDIO_DATA } from "@/data/studio-data"
import { CategoryPage } from "@/components/services/category-page"

export const Route = createFileRoute("/services/$category")({
  loader: ({ params }) => {
    const category = STUDIO_DATA.CATEGORIES.find(
      (item) => item.SLUG === params.category
    )
    if (!category) throw notFound()
    return category
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title:
              loaderData.NAME +
              " in " +
              STUDIO_DATA.BUSINESS.CITY +
              " | " +
              STUDIO_DATA.BUSINESS.NAME,
          },
          {
            name: "description",
            content:
              "Compare prices for " +
              loaderData.NAME +
              " at " +
              STUDIO_DATA.BUSINESS.STREET +
              ", " +
              STUDIO_DATA.BUSINESS.CITY +
              ". Options include " +
              loaderData.ITEMS.slice(0, 3)
                .map((item) => item.NAME)
                .join(", ") +
              ". Ask for an estimate.",
          },
        ]
      : [],
  }),
  component: ServicePage,
})

function ServicePage() {
  const category = Route.useLoaderData()
  return <CategoryPage key={category.SLUG} category={category} />
}
