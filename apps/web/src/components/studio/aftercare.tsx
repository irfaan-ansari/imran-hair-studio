import { RevealSection } from "./motion"
import { Card, CardTitle } from "@workspace/ui/components/card"
import { heading, copy } from "./styles"

const tips = [
  [
    "Keep your shape",
    "Dry your fringe and face-framing layers first. Direct the roots with your fingers while the hair is still damp.",
  ],
  [
    "Keep colour fresh",
    "Wash with lukewarm water and use a colour-safe shampoo. Wear a hat when you’re out in strong sun.",
  ],
  [
    "Refresh waves",
    "Lightly mist flattened sections, twist them around a finger and let them dry before separating the waves.",
  ],
]

export function Aftercare() {
  return (
    <RevealSection
      id="aftercare"
      className="px-3 pt-3 pb-10 min-[851px]:px-[4.6%] min-[851px]:pt-0 min-[851px]:pb-[6%]"
    >
      <h2 className={heading}>Between salon visits</h2>
      <div className="mt-6 grid gap-6 min-[851px]:mt-[3em] min-[851px]:grid-cols-3 min-[851px]:gap-[4%]">
        {tips.map(([tipTitle, tip], i) => (
          <Card
            key={tipTitle}
            className="gap-0 rounded-none border-t border-neutral-300 bg-transparent p-0 pt-[1em] text-[1em] shadow-none ring-0"
          >
            <small className="text-[#896441]">0{i + 1}</small>
            <CardTitle className="mt-[.6em] text-[1.6em] min-[851px]:mt-[1.5em]">
              {tipTitle}
            </CardTitle>
            <p className={copy}>{tip}</p>
          </Card>
        ))}
      </div>
    </RevealSection>
  )
}
