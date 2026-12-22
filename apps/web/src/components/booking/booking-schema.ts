import { z } from "zod"
import { bookingHours, studioNow } from "@/lib/studio-time"

const fields = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  date: z
    .date()
    .nullable()
    .refine((value) => value !== null, "Please select a date."),
  hour: z
    .number()
    .int()
    .min(0)
    .max(23)
    .nullable()
    .refine((value) => value !== null, "Please select a time."),
  notes: z.string().max(500, "Keep your notes to 500 characters or fewer."),
})

export function bookingSchema(minutes: number) {
  return fields.superRefine(({ date, hour }, ctx) => {
    if (!date) return
    const hours = bookingHours(date, minutes, studioNow())
    if (!hours.length) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message:
          "Please choose another date. No times remain for this service.",
      })
    } else if (hour != null && !hours.includes(hour)) {
      ctx.addIssue({
        code: "custom",
        path: ["hour"],
        message: "Please choose another time for this service.",
      })
    }
  })
}

export const bookingDefaults: z.input<typeof fields> = {
  name: "",
  date: null,
  hour: null,
  notes: "",
}
