import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { cn } from "@workspace/ui/lib/utils"

type StudioSelectProps = {
  id?: string
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  className?: string
}

export function StudioSelect({
  id,
  label,
  value,
  options,
  onChange,
  className,
}: StudioSelectProps) {
  return (
    <Select
      items={options.map((option) => ({ value: option, label: option }))}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onChange(next)
      }}
    >
      <SelectTrigger
        id={id}
        aria-label={label}
        className={cn(
          "w-full min-w-0 rounded-xl bg-[#f8f7f4] px-3 data-[size=default]:h-12 md:text-base",
          className
        )}
      >
        <SelectValue className="min-w-0 truncate" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="rounded-xl p-1">
        {options.map((option) => (
          <SelectItem
            key={option}
            value={option}
            className="min-h-10 cursor-pointer rounded-lg"
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
