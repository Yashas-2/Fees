import React, { useState, useEffect, useCallback } from 'react';
import { Input } from './input';
import { cn } from '@/lib/utils';

/**
 * DynamicAmountInput - A reusable input component for financial values
 * that provides real-time feedback and validation.
 */
const DynamicAmountInput = ({ 
  value, 
  onChange, 
  max, 
  label, 
  placeholder = "0.00",
  className,
  errorClassName,
  showVisualFeedback = true,
  ...props 
}) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [error, setError] = useState(null);

  // Sync internal state with external value changes
  useEffect(() => {
    if (value !== internalValue) {
      setInternalValue(value || '');
      validate(value);
    }
  }, [value]);

  const validate = useCallback((val) => {
    const numVal = parseFloat(val);
    if (val && isNaN(numVal)) {
      setError("Please enter a valid number");
      return false;
    }
    if (numVal < 0) {
      setError("Amount cannot be negative");
      return false;
    }
    if (max !== undefined && numVal > max) {
      setError(`Amount exceeds balance (Max: ₹${max.toLocaleString()})`);
      return false;
    }
    setError(null);
    return true;
  }, [max]);

  const handleChange = (e) => {
    const newVal = e.target.value;
    
    // Prevent non-numeric characters (except decimal point)
    if (newVal !== '' && !/^\d*\.?\d*$/.test(newVal)) return;

    setInternalValue(newVal);
    validate(newVal);
    
    // Immediate callback for real-time binding
    if (onChange) {
      onChange(newVal);
    }
  };

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData('text');
    if (!/^\d*\.?\d*$/.test(pastedText)) {
      e.preventDefault();
    }
  };

  return (
    <div className={cn("space-y-2 w-full", className)}>
      <Input
        type="text"
        inputMode="decimal"
        placeholder={placeholder}
        value={internalValue}
        onChange={handleChange}
        onPaste={handlePaste}
        className={cn(
          "text-lg font-bold transition-all duration-200",
          error ? "border-destructive focus-visible:ring-destructive bg-destructive/5" : "border-input",
          internalValue && !error && "border-primary/50 bg-primary/5"
        )}
        {...props}
      />
      
      {showVisualFeedback && (
        <div className="flex justify-between items-center min-h-[1.25rem]">
          {error ? (
            <p className={cn("text-[11px] text-destructive font-medium animate-in fade-in slide-in-from-top-1", errorClassName)}>
              {error}
            </p>
          ) : internalValue ? (
            <p className="text-[11px] text-primary/80 font-medium animate-in fade-in slide-in-from-top-1">
              Validating amount...
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default DynamicAmountInput;
