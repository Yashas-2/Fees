import * as React from "react"
import { StartDatePicker } from "./start-date-picker"
import { EndDatePicker } from "./end-date-picker"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

const calculateDuration = (startDate, endDate) => {
  const start = typeof startDate === "string" ? new Date(startDate) : startDate;
  const end = endDate
    ? typeof endDate === "string"
      ? new Date(endDate)
      : endDate
    : new Date();

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 30) {
    return "Less than a month";
  }

  const years = Math.floor(diffDays / 365);
  const months = Math.floor((diffDays % 365) / 30);

  if (years === 0) {
    return `${months} month${months !== 1 ? "s" : ""}`;
  }

  if (months === 0) {
    return `${years} year${years !== 1 ? "s" : ""}`;
  }

  return `${years} year${years !== 1 ? "s" : ""} ${months} month${
    months !== 1 ? "s" : ""
  }`;
};

export function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  startLabel = "Start Date",
  endLabel = "End Date",
  startRequired = false,
  endRequired = false,
  startError = false,
  endError = false,
  startHelperText,
  endHelperText,
  className,
  showCurrentlyOngoing = false,
  isCurrent = false,
  onCurrentChange,
  currentLabel = "Currently ongoing",
  showDuration = true,
  allowFutureEndDate = false,
  layout = "horizontal",
}) {
  const duration = React.useMemo(() => {
    if (!startDate) return null;
    return calculateDuration(startDate, isCurrent ? null : endDate);
  }, [startDate, endDate, isCurrent]);

  return (
    <div className={cn("space-y-4", className)}>
      <div className={cn("grid gap-4", layout === "horizontal" ? "sm:grid-cols-2" : "grid-cols-1")}>
        <StartDatePicker
          value={startDate}
          onChange={onStartDateChange}
          label={startLabel}
          // error={startError} 
          // helperText={startHelperText}
          // required={startRequired}
        />
        
        {!isCurrent && (
          <EndDatePicker
            value={endDate}
            onChange={onEndDateChange}
            startDate={startDate}
            label={endLabel}
            allowFutureDates={allowFutureEndDate}
            // error={endError}
            // helperText={endHelperText}
            // required={endRequired}
          />
        )}
      </div>

      {showCurrentlyOngoing && (
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="currently-ongoing" 
            checked={isCurrent} 
            onCheckedChange={onCurrentChange}
          />
          <Label htmlFor="currently-ongoing">{currentLabel}</Label>
        </div>
      )}

      {showDuration && duration && (
        <p className="text-sm text-muted-foreground">
          Duration: {duration}
        </p>
      )}
    </div>
  )
}
