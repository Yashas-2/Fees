/**
 * EndDatePicker Component
 *
 * Standardized date picker for end dates across the application.
 * Validates against start date and respects current date logic.
 *
 * Features:
 * - Cannot select dates before start date
 * - Can optionally allow/restrict future dates based on context
 * - Consistent MUI styling
 * - Optional label and error handling
 * - Full TypeScript support
 *
 * Usage:
 * <EndDatePicker
 *   value={endDate}
 *   onChange={setEndDate}
 *   startDate={startDate}
 *   label="End Date"
 *   allowFutureDates={true}
 *   error={hasError}
 *   helperText="End Date cannot be before Start Date"
 * />
 */

import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useMediaQuery } from "@mui/material";
import { createTheme, ThemeProvider, useTheme } from "@mui/material/styles";
import { Label } from "@/pages/ui/label";

export interface EndDatePickerProps {
  value: Date | null | string;
  onChange: (date: Date | null) => void;
  startDate?: Date | null | string;
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  placeholder?: string;
  allowFutureDates?: boolean; // Whether to allow selecting future dates
  maxDate?: Date; // Override max date if needed
}

export const EndDatePicker: React.FC<EndDatePickerProps> = ({
  value,
  onChange,
  startDate,
  label = "End Date",
  required = false,
  error = false,
  helperText,
  disabled = false,
  className = "",
  fullWidth = true,
  placeholder = "Select end date",
  allowFutureDates = false,
  maxDate,
}) => {
  // Convert string to Date if needed
  const dateValue = value
    ? typeof value === "string"
      ? new Date(value)
      : value
    : null;

  const minDateValue = startDate
    ? typeof startDate === "string"
      ? new Date(startDate)
      : startDate
    : undefined;

  // Determine max date based on allowFutureDates flag
  const maxDateValue = maxDate
    ? maxDate
    : allowFutureDates
      ? undefined
      : new Date();

  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const outerTheme = useTheme();

  // Local MUI theme override for the popup & text field
  const pickerTheme = React.useMemo(
    () =>
      createTheme({
        ...outerTheme,
        palette: {
          mode: prefersDarkMode ? "dark" : "light",
          ...(prefersDarkMode
            ? {
                background: {
                  default: "#111827",
                  paper: "#1f2937",
                },
                text: {
                  primary: "#f9fafb",
                  secondary: "#9ca3af",
                },
              }
            : {
                background: {
                  default: "#ffffff",
                  paper: "#ffffff",
                },
                text: {
                  primary: "#111827",
                  secondary: "#6b7280",
                },
              }),
        },
      }),
    [prefersDarkMode, outerTheme]
  );
  return (
     <ThemeProvider theme={pickerTheme}>
    <div className={`space-y-2 ${className}`}>
       {label && (
          <Label className="block text-md font-medium text-gray-700 dark:text-gray-200">
            {label} {required && <span className="text-red-500">*</span>}
          </Label>
        )}
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          value={dateValue}
          onChange={onChange}
          disabled={disabled}
          minDate={minDateValue} // Cannot select dates before start date
          maxDate={maxDateValue} // Controlled by allowFutureDates flag
          slotProps={{
            textField: {
              fullWidth,
              variant: "outlined",
              error,
              helperText: error ? helperText : undefined,
              placeholder,
              sx: {
                "& .MuiOutlinedInput-root": {
                  backgroundColor: prefersDarkMode ? "#1f2937" : "#ffffff",
                  color: prefersDarkMode ? "#f9fafb" : "#111827",
                  borderRadius: "6px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: prefersDarkMode ? "#4b5563" : "#d1d5db",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: prefersDarkMode
                      ? "#9ca3af"
                      : "hsl(var(--ring))",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: prefersDarkMode
                      ? "#60a5fa"
                      : "hsl(var(--ring))",
                    boxShadow: prefersDarkMode
                      ? "0 0 0 2px rgba(96,165,250,0.3)"
                      : "0 0 0 2px hsl(var(--ring) / 0.2)",
                  },
                  "&.Mui-disabled": {
                    opacity: 0.5,
                    backgroundColor: prefersDarkMode ? "#374151" : "#f5f5f5",
                    color: prefersDarkMode ? "#9ca3af" : "#999",
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: prefersDarkMode ? "#9ca3af" : "#9ca3af",
                  opacity: 1, // make placeholder fully visible
                },
                "& .MuiInputAdornment-root svg": {
                  color: prefersDarkMode ? "#9ca3af" : "#6b7280",
                },
              },
            },
          }}
        />
      </LocalizationProvider>
      {error && helperText && (
        <p className="text-sm text-red-600">{helperText}</p>
      )}
    </div>
    </ThemeProvider>
  );
};

export default EndDatePicker;
