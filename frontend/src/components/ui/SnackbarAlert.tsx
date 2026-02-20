import React from 'react';
import { AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SnackbarAlertProps {
  open: boolean;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
  duration?: number; // seconds
}

const iconMap = {
  success: <CheckCircle className="w-5 h-5 text-green-600" />,
  error: <X className="w-5 h-5 text-red-600" />,
  warning: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
  info: <Info className="w-5 h-5 text-blue-600" />,
};

const SnackbarAlert: React.FC<SnackbarAlertProps> = ({
  open,
  message,
  type = 'info',
  onClose,
  duration = 3,
}) => {
  React.useEffect(() => {
    if (open && onClose) {
      const timer = setTimeout(onClose, duration * 1000);
      return () => clearTimeout(timer);
    }
  }, [open, onClose, duration]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-end justify-end p-6 pointer-events-none">
      <div
        className={cn(
          'flex items-center gap-3 bg-white border px-4 py-3 rounded shadow-lg pointer-events-auto max-w-sm animate-slide-in',
          type === 'success' && 'border-green-500',
          type === 'error' && 'border-red-500',
          type === 'warning' && 'border-yellow-500',
          type === 'info' && 'border-blue-500'
        )}
        role="alert"
        aria-live="assertive"
      >
        <span>{iconMap[type]}</span>
        <span className="text-sm font-medium text-gray-800">{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 p-1 rounded hover:bg-gray-100 focus:outline-none"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SnackbarAlert;
