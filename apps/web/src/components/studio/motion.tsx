import { useEffect, useRef, type ComponentProps, type ReactNode } from "react"
import {
  animate,
  inView,
  MotionConfig,
  motion,
  stagger,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react"

const ease = [0.22, 1, 0.36, 1] as const

export function StudioMotion({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 240, damping: 34 })
  const reduced = useReducedMotion()
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.55, ease }}>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduced ? scrollYProgress : progress }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-[#ac6039] via-[#e6ac78] to-[#fff0cf] shadow-[0_0_10px_#e6ac7899]"
      />
      {children}
    </MotionConfig>
  )
}

// Start from visible server markup so the page stays readable without JavaScript.
export function RevealSection(props: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const section = ref.current
    if (!section || reduced) return
    const animations: Array<{ complete: () => void }> = []
    const disconnect = inView(section, () => {
      const targets = Array.from(section.children)
      animations.push(
        animate(
          targets,
          {
            opacity: [0.25, 1],
            transform: ["translateY(28px)", "translateY(0px)"],
          },
          { duration: 0.65, ease, delay: stagger(0.075) }
        )
      )
    })
    return () => {
      disconnect()
      animations.forEach((animation) => animation.complete())
    }
  }, [reduced])
  return <section {...props} ref={ref} />
}

export function RevealTitle({
  lines,
  className,
}: {
  lines: string[]
  className: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!ref.current || reduced) return
    const animation = animate(
      ref.current.querySelectorAll("span > span"),
      { transform: ["translateY(105%)", "translateY(0%)"], opacity: [0, 1] },
      { duration: 0.85, delay: stagger(0.085), ease }
    )
    return () => animation.complete()
  }, [reduced])
  return (
    <h1 ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span
          key={line}
          className="-mb-[.12em] block overflow-hidden pb-[.12em]"
        >
          <span className="block">{line}</span>
        </span>
      ))}
    </h1>
  )
}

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
