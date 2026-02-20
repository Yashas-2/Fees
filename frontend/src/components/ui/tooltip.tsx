/**
 * Tooltip Component
 * Purpose: Provides accessible tooltips with positioning and animations
 * Compatible with Radix UI patterns
 */

import React, { useState, useRef, useEffect, createContext, useContext } from 'react';

interface TooltipContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  delayDuration: number;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

interface TooltipProviderProps {
  children: React.ReactNode;
  delayDuration?: number;
}

const TooltipProviderComponent: React.FC<TooltipProviderProps> = ({
  children,
  delayDuration = 500,
}) => {
  return <div>{children}</div>;
};

interface TooltipRootProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const TooltipRoot: React.FC<TooltipRootProps> = ({
  children,
  open: controlledOpen,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = (newOpen: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  return (
    <TooltipContext.Provider value={{ open, setOpen, delayDuration: 500 }}>
      <div className="relative inline-block">{children}</div>
    </TooltipContext.Provider>
  );
};

interface TooltipTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
}

const TooltipTriggerComponent: React.FC<TooltipTriggerProps> = ({ children, asChild }) => {
  const context = useContext(TooltipContext);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    if (!context) return;

    timeoutRef.current = setTimeout(() => {
      context.setOpen(true);
    }, context.delayDuration);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    context?.setOpen(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onFocus: handleMouseEnter,
      onBlur: handleMouseLeave,
    });
  }

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className="cursor-help"
    >
      {children}
    </div>
  );
};

interface TooltipContentProps {
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  className?: string;
}

const TooltipContentComponent: React.FC<TooltipContentProps> = ({
  children,
  side = 'top',
  align = 'center',
  className = '',
}) => {
  const context = useContext(TooltipContext);

  if (!context?.open) {
    return null;
  }

  const getPositionClasses = () => {
    const positionClasses = {
      top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
      bottom: ' top-full left-1/2 transform -translate-x-1/2 mt-2',
      left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
      right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
    };

    return positionClasses[side];
  };

  return (
    <div
    style={{ zIndex: '99999' }}
      className={`
        absolute px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded-md shadow-lg
        pointer-events-none transition-opacity duration-200 whitespace-nowrap
        ${getPositionClasses()}
        ${className}
      `}
      role="tooltip"
    >
      {children}
      <div    style={{ zIndex:10 }} className={`absolute w-0 h-0 ${getArrowClasses(side)}`} />
    </div>
  );
};

const getArrowClasses = (side: string) => {
  const arrowClasses = {
    top: 'top-full left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900',
    bottom:
      'bottom-full left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900',
    left: 'left-full top-1/2 transform -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900',
    right:
      'right-full top-1/2 transform -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900',
  };

  return arrowClasses[side as keyof typeof arrowClasses] || arrowClasses.top;
};

// Legacy tooltip props interface
interface TooltipProps {
  content: string | React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Legacy Tooltip Component with positioning and accessibility
 */
const LegacyTooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  delay = 500,
  disabled = false,
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [actualPosition, setActualPosition] = useState(position);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const showTooltip = () => {
    if (disabled || !content) return;

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      // Calculate best position based on viewport
      if (triggerRef.current && tooltipRef.current) {
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const viewport = {
          width: window.innerWidth,
          height: window.innerHeight,
        };

        let bestPosition = position;

        // Check if tooltip fits in preferred position
        switch (position) {
          case 'top':
            if (triggerRect.top - tooltipRect.height < 0) {
              bestPosition = 'bottom';
            }
            break;
          case 'bottom':
            if (triggerRect.bottom + tooltipRect.height > viewport.height) {
              bestPosition = 'top';
            }
            break;
          case 'left':
            if (triggerRect.left - tooltipRect.width < 0) {
              bestPosition = 'right';
            }
            break;
          case 'right':
            if (triggerRect.right + tooltipRect.width > viewport.width) {
              bestPosition = 'left';
            }
            break;
        }

        setActualPosition(bestPosition);
      }
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const getTooltipClasses = () => {
    const baseClasses = `
      absolute z-99999 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded-md shadow-lg
      pointer-events-none transition-opacity duration-200 whitespace-nowrap
      ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
    `;

    const positionClasses = {
      top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-1',
      bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-1',
      left: 'right-full top-1/2 transform -translate-y-1/2 mr-1',
      right: 'left-full top-1/2 transform -translate-y-1/2 ml-1',
    };

    return `${baseClasses} ${positionClasses[actualPosition]} ${className}`;
  };

  const getArrowClasses = () => {
    const arrowClasses = {
      top: 'z-999999 top-full left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900',
      bottom:
        'z-999999 bottom-full left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900',
      left: 'left-full top-1/2 transform -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900',
      right:
        'right-full top-1/2 transform -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900',
    };

    return `absolute w-0 h-0 ${arrowClasses[actualPosition]}`;
  };

  if (!content || disabled) {
    return <>{children}</>;
  }

  return (
    <div className="relative inline-block">
      <div
        ref={triggerRef}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        className="cursor-help"
      >
        {children}
      </div>

      <div ref={tooltipRef} className={getTooltipClasses()} role="tooltip" aria-hidden={!isVisible}>
        {content}
        <div className={getArrowClasses()} />
      </div>
    </div>
  );
};

// Export Radix UI-style components
export const Tooltip = TooltipRoot;
export const TooltipTrigger = TooltipTriggerComponent;
export const TooltipContent = TooltipContentComponent;
export const TooltipProvider = TooltipProviderComponent;

// Export legacy component as default
export default LegacyTooltip;
