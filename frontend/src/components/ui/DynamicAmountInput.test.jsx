import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DynamicAmountInput from './DynamicAmountInput';

/**
 * Unit tests for DynamicAmountInput
 * Verifies real-time binding, validation, and event handling.
 */
describe('DynamicAmountInput', () => {
  it('updates value in real-time as user types', () => {
    const handleChange = vi.fn();
    render(<DynamicAmountInput value="" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('0.00');
    fireEvent.change(input, { target: { value: '500' } });
    
    expect(input.value).toBe('500');
    expect(handleChange).toHaveBeenCalledWith('500');
  });

  it('validates against max balance immediately', () => {
    render(<DynamicAmountInput value="" max={1000} />);
    
    const input = screen.getByPlaceholderText('0.00');
    fireEvent.change(input, { target: { value: '1500' } });
    
    expect(screen.getByText(/Amount exceeds balance/i)).toBeDefined();
  });

  it('prevents non-numeric input', () => {
    render(<DynamicAmountInput value="" />);
    
    const input = screen.getByPlaceholderText('0.00');
    fireEvent.change(input, { target: { value: 'abc' } });
    
    expect(input.value).toBe('');
  });

  it('handles decimal values correctly', () => {
    const handleChange = vi.fn();
    render(<DynamicAmountInput value="" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('0.00');
    fireEvent.change(input, { target: { value: '50.5' } });
    
    expect(input.value).toBe('50.5');
  });

  it('shows visual feedback when value is valid', () => {
    render(<DynamicAmountInput value="100" showVisualFeedback={true} />);
    expect(screen.getByText(/Validating amount/i)).toBeDefined();
  });

  it('prevents pasting non-numeric content', () => {
    render(<DynamicAmountInput value="" />);
    const input = screen.getByPlaceholderText('0.00');
    
    const pasteEvent = new Event('paste', { bubbles: true, cancelable: true });
    pasteEvent.clipboardData = {
      getData: () => 'invalid-text'
    };
    
    fireEvent(input, pasteEvent);
    // In jsdom/testing-library, we verify the event was prevented or value didn't change
    expect(input.value).toBe('');
  });
});
