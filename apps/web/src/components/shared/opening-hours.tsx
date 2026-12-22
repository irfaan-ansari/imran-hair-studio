import { useEffect, useState } from "react"
import { STUDIO_DATA } from "@/data/studio-data"
import { Badge } from "@workspace/ui/components/badge"
import { cn } from "@workspace/ui/lib/utils"

import { studioNow } from "@/lib/studio-time"

const schedule = STUDIO_DATA.BUSINESS.HOURS_BY_DAY

function formatHour(hour: number) {
  const value = hour % 12 || 12
  return `${value} ${hour < 12 ? "AM" : "PM"}`
}

function useScheduleStatus() {
  const [status, setStatus] = useState<{
    todayIndex: number
    isOpen: boolean
  } | null>(null)

  useEffect(() => {
    const update = () => {
      const now = studioNow()
      const todayIndex = (now.getDay() + 6) % 7
      const time = now.getHours() + now.getMinutes() / 60
      const today = schedule[todayIndex]
      setStatus({
        todayIndex,
        isOpen: time >= today.OPEN && time < today.CLOSE,
      })
    }
    update()
    const interval = window.setInterval(update, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  return status
}

function LiveDot() {
  return (
    <span
      aria-hidden="true"
      className="relative size-1.5 shrink-0 rounded-full bg-current"
    >
      <span className="absolute inset-0 rounded-full bg-current opacity-60 motion-safe:animate-ping motion-safe:[animation-duration:2s]" />
    </span>
  )
}

export function OpeningHoursStatus({
  className,
  animated = false,
}: {
  className?: string
  animated?: boolean
}) {
  const status = useScheduleStatus()

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        status?.isOpen
          ? "border-[#b7e2c8] bg-[#e7f6ed] text-[#1c6b3d]"
          : "border-neutral-300 bg-neutral-200/80 text-neutral-700",
        className
      )}
    >
      {animated && status?.isOpen ? (
        <LiveDot />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            status?.isOpen ? "bg-[#1c9a54]" : "bg-neutral-500"
          )}
        />
      )}
      {status === null
        ? "Opening hours"
        : status.isOpen
          ? "Open now"
          : "Closed now"}
    </Badge>
  )
}

export function OpeningHours() {
  const status = useScheduleStatus()

  return (
    <ol className="mt-3 space-y-1 text-sm">
      {schedule.map(({ DAY, OPEN, CLOSE }, index) => {
        const active = status?.todayIndex === index
        return (
          <li
            key={DAY}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative flex items-center justify-between gap-2 rounded-xl px-3 py-2 motion-safe:transition-colors motion-safe:duration-500",
              active ? "bg-primary text-white" : "text-neutral-700"
            )}
          >
            {active && status.isOpen && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] bg-emerald-400/15 motion-safe:animate-pulse motion-safe:[animation-duration:3s]"
              />
            )}
            <span className="flex items-center gap-2">
              <span className={active ? "font-medium" : undefined}>{DAY}</span>
              {active && status && (
                <Badge
                  variant="outline"
                  className={cn(
                    "gap-1.5 rounded-full px-2 py-0.5 text-[11px]",
                    status.isOpen
                      ? "border-emerald-400/40 bg-emerald-400/20 text-emerald-200"
                      : "border-white/20 bg-white/15 text-white/80"
                  )}
                >
                  {status.isOpen && <LiveDot />}
                  {status.isOpen ? "Open" : "Closed"}
                </Badge>
              )}
            </span>
            <span className="tabular-nums">
              {formatHour(OPEN)} – {formatHour(CLOSE)}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
