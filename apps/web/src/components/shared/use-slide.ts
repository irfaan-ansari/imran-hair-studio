import { useEffect, useState } from "react"
import { type CarouselApi } from "@workspace/ui/components/carousel"

export function useSlide(initialIndex = 0) {
  const [api, setApi] = useState<CarouselApi>()
  const [index, setIndex] = useState(initialIndex)
  useEffect(() => {
    if (!api) return
    const sync = () => setIndex(api.selectedScrollSnap())
    sync()
    api.on("select", sync).on("reInit", sync)
    return () => {
      api.off("select", sync).off("reInit", sync)
    }
  }, [api])
  return { api, setApi, index }
}
