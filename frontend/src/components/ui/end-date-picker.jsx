import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from "@/components/ui/label"

export function EndDatePicker({
  value,
  onChange,
  startDate,
  label = "End Date",
  placeholder = "Select end date",
  className,
  disabled,
  allowFutureDates = false,
}) {
  const date = value ? new Date(value) : undefined
  const minDate = startDate ? new Date(startDate) : undefined

  return (
    <div className={cn("grid gap-2", className)}>
      {label && <Label>{label}</Label>}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
            disabled={disabled}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : <span>{placeholder}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={onChange}
            initialFocus
            disabled={(d) => {
                // Disable dates before start date
                if (minDate && d < minDate) return true;
                // Disable future dates if not allowed
                if (!allowFutureDates && d > new Date()) return true;
                return false;
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
