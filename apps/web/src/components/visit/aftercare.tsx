import { STUDIO_DATA } from "@/data/studio-data"
import { Card, CardTitle } from "@workspace/ui/components/card"
import { heading, copy } from "@/components/shared/styles"

const tips = STUDIO_DATA.AFTERCARE

export function Aftercare() {
  return (
    <section
      id="aftercare"
      className="px-3 pt-3 pb-10 min-[851px]:px-[4.6%] min-[851px]:pt-0 min-[851px]:pb-[6%]"
    >
      <h2 className={heading}>Between salon visits</h2>
      <div className="mt-6 grid gap-6 min-[851px]:mt-[3em] min-[851px]:grid-cols-3 min-[851px]:gap-[4%]">
        {tips.map(({ TITLE: tipTitle, TEXT: tip }, i) => (
          <Card
            key={tipTitle}
            className="gap-0 rounded-none border-t border-neutral-300 bg-transparent p-0 pt-[1em] text-[1em] shadow-none ring-0"
          >
            <small className="text-[#50604f]">0{i + 1}</small>
            <CardTitle className="mt-[.6em] text-[1.6em] min-[851px]:mt-[1.5em]">
              {tipTitle}
            </CardTitle>
            <p className={copy}>{tip}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
