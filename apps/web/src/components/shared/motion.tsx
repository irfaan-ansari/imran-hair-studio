import type { ReactNode } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react"

export function LightCard({ children }: { children: ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reduced = useReducedMotion()
  const background = useMotionTemplate`radial-gradient(230px circle at ${x}px ${y}px, rgb(255 209 154 / .25), transparent 100%)`
  return (
    <motion.div
      className="relative min-w-0"
      initial="rest"
      whileHover={reduced ? undefined : "hover"}
      whileTap={reduced ? undefined : { scale: 0.985 }}
      variants={{ rest: { y: 0 }, hover: { y: -5 } }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set(event.clientX - rect.left)
        y.set(event.clientY - rect.top)
      }}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl mix-blend-screen md:rounded-[1.65vw]"
        style={{ background }}
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
      />
    </motion.div>
  )
}
