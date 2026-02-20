import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Edit3 } from 'lucide-react';
import { Input } from '../../../../ui/input';
import { Button } from '../../../../ui/button';
import { Textarea } from '../../../../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../../ui/select';

interface InlineEditProps {
  value: any;
  type?: 'text' | 'number' | 'textarea' | 'select';
  options?: { label: string; value: any }[];
  onSave: (newValue: any) => void;
  onCancel?: () => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

const InlineEdit: React.FC<InlineEditProps> = ({
  value,
  type = 'text',
  options = [],
  onSave,
  onCancel,
  disabled = false,
  placeholder,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (type === 'text' || type === 'number') {
        (inputRef.current as HTMLInputElement).select();
      }
    }
  }, [isEditing, type]);

  const handleSave = async () => {
    if (editValue === value) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      await onSave(editValue);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving value:', error);
      setEditValue(value); // Reset to original value on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditValue(value);
    setIsEditing(false);
    onCancel?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (type !== 'textarea' || e.ctrlKey)) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  const renderEditControl = () => {
    const commonProps = {
      value: editValue || '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setEditValue(e.target.value),
      onKeyDown: handleKeyDown,
      className: `w-full ${className}`,
      placeholder,
      disabled: isLoading,
    };

    switch (type) {
      case 'textarea':
        return (
          <Textarea
            {...commonProps}
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            rows={2}
          />
        );
      case 'number':
        return (
          <Input
            {...commonProps}
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="number"
          />
        );
      case 'select':
        return (
          <Select
            value={editValue?.toString() || ''}
            onValueChange={setEditValue}
            disabled={isLoading}
          >
            <SelectTrigger className={`w-full ${className}`}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Input {...commonProps} ref={inputRef as React.RefObject<HTMLInputElement>} type="text" />
        );
    }
  };

  if (!isEditing) {
    return (
      <div
        className={`group relative inline-flex items-center gap-2 ${
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        }`}
        onClick={() => !disabled && setIsEditing(true)}
      >
        <span className="truncate">{value || placeholder}</span>
        {!disabled && (
          <Edit3 className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 min-w-32">
      <div className="flex-1">{renderEditControl()}</div>
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="ghost"
          onClick={handleSave}
          disabled={isLoading}
          className="h-6 w-6 p-0"
        >
          <Check className="h-3 w-3" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCancel}
          disabled={isLoading}
          className="h-6 w-6 p-0"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

export default InlineEdit;
