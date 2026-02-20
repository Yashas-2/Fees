/**
 * DateRangePicker Component
 * 
 * Standardized date range picker with automatic duration calculation.
 * Combines StartDatePicker and EndDatePicker with built-in duration display.
 * 
 * Features:
 * - Start date cannot be in the future
 * - End date cannot be before start date
 * - Automatic duration calculation and display
 * - Optional "Currently ongoing" checkbox
 * - Validates date logic automatically
 * - Consistent MUI styling throughout
 * - Full TypeScript support
 * 
 * Usage:
 * <DateRangePicker
 *   startDate={startDate}
 *   endDate={endDate}
 *   onStartDateChange={setStartDate}
 *   onEndDateChange={setEndDate}
 *   showCurrentlyOngoing
 *   isCurrent={isCurrent}
 *   onCurrentChange={setIsCurrent}
 *   currentLabel="Currently studying here"
 *   startLabel="Start Date"
 *   endLabel="End Date"
 *   startRequired
 *   allowFutureEndDate={false}
 * />
 */

import React, { useMemo } from "react";
import { StartDatePicker } from "./start-date-picker";
import { EndDatePicker } from "./end-date-picker";
import { Input } from "@/pages/ui/input";
import { Label } from "@/pages/ui/label";

export interface DateRangePickerProps {
  startDate: Date | null | string;
  endDate?: Date | null | string;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  startLabel?: string;
  endLabel?: string;
  startRequired?: boolean;
  endRequired?: boolean;
  startError?: boolean;
  endError?: boolean;
  startHelperText?: string;
  endHelperText?: string;
  className?: string;
  showCurrentlyOngoing?: boolean; // Show "Currently ongoing" checkbox
  isCurrent?: boolean; // Is currently ongoing
  onCurrentChange?: (isCurrent: boolean) => void;
  currentLabel?: string; // Label for "Currently ongoing" checkbox
  showDuration?: boolean; // Show duration badge
  allowFutureEndDate?: boolean; // Allow selecting future end dates
  layout?: "horizontal" | "vertical"; // Layout direction
}

/**
 * Calculate duration between two dates
 * Returns formatted string like "2 years 3 months" or "Less than a month"
 */
const calculateDuration = (startDate: string | Date, endDate?: string | Date): string => {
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

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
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
  className = "",
  showCurrentlyOngoing = false,
  isCurrent = false,
  onCurrentChange,
  currentLabel = "Currently ongoing",
  showDuration = true,
  allowFutureEndDate = false,
  layout = "horizontal",
}) => {
  // Calculate duration if start date exists
  const duration = useMemo(() => {
    if (!startDate) return null;
    
    const startDateValue = typeof startDate === "string" ? startDate : startDate.toISOString();
    const endDateValue = isCurrent
      ? undefined
      : endDate
      ? typeof endDate === "string"
        ? endDate
        : endDate.toISOString()
      : undefined;

    return calculateDuration(startDateValue, endDateValue);
  }, [startDate, endDate, isCurrent]);

  const containerClass =
    layout === "horizontal"
      ? "grid grid-cols-1 md:grid-cols-2 gap-4"
      : "space-y-4";

  return (
    <div className={className}>
      {/* Date Pickers */}
      <div className={containerClass}>
        <StartDatePicker
          value={startDate}
          onChange={onStartDateChange}
          label={startLabel}
          required={startRequired}
          error={startError}
          helperText={startHelperText}
        />

        <EndDatePicker
          value={isCurrent ? null : endDate || null}
          onChange={onEndDateChange}
          startDate={startDate}
          label={endLabel}
          required={endRequired}
          error={endError}
          helperText={endHelperText}
          disabled={isCurrent}
          allowFutureDates={allowFutureEndDate}
        />
      </div>

      {/* Currently Ongoing Checkbox with Duration */}
      {showCurrentlyOngoing && (
        <div className="flex items-center flex-wrap justify-between gap-4 mt-4">
          <div className="flex items-center gap-2">
            <Input
              type="checkbox"
              id="currently-ongoing"
              checked={isCurrent}
              onChange={(e) => onCurrentChange?.(e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <Label
              htmlFor="currently-ongoing"
              className="text-sm font-medium text-black-700 cursor-pointer"
            >
              {currentLabel}
            </Label>
          </div>

          {/* Duration Display */}
          {showDuration && startDate && duration && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
              <span className="text-sm font-medium text-blue-700">
                Duration: {duration}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Duration Display (without checkbox) */}
      {!showCurrentlyOngoing && showDuration && startDate && duration && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200 mt-4">
          <span className="text-sm font-medium text-blue-700">
            Duration: {duration}
          </span>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
