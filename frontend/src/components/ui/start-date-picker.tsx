/**
 * StartDatePicker Component
 *
 * Enhanced version with complete dark mode support:
 * - Placeholder text visible in dark mode
 * - Calendar popup theme-aware
 * - Focus, hover, and disabled states styled for both modes
 */

import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { createTheme, ThemeProvider, useTheme } from "@mui/material/styles";
import { Label } from "@/pages/ui/label";
import { useMediaQuery } from "@mui/material";

export interface StartDatePickerProps {
  value: Date | null | string;
  onChange: (date: Date | null) => void;
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  placeholder?: string;
}

export const StartDatePicker: React.FC<StartDatePickerProps> = ({
  value,
  onChange,
  label = "Start Date",
  required = false,
  error = false,
  helperText,
  disabled = false,
  className = "",
  fullWidth = true,
  placeholder = "Select start date",
}) => {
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

  const dateValue =
    value && typeof value === "string" ? new Date(value) : (value as Date | null);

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
            maxDate={new Date()}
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
                      borderColor: prefersDarkMode ? "#9ca3af" : "hsl(var(--ring))",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: prefersDarkMode ? "#60a5fa" : "hsl(var(--ring))",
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

export default StartDatePicker;
