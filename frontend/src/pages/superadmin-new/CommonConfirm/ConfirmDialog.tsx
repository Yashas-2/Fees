import React, { useEffect, useRef } from "react";
import { X, AlertTriangle } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmDestructive?: boolean; // red confirm button if true
  onConfirm: () => void;
  onCancel: () => void;
  // optional: show count of items (example: "Are you sure you want to delete {count} items?")
  count?: number | null;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES: Record<string, string> = {
  sm: "max-w-md",
  md: "max-w-2xl",
  lg: "max-w-3xl",
};

export default function ConfirmDialog({
  open,
  title = "Confirm",
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmDestructive = true,
  onConfirm,
  onCancel,
  count = null,
  size = "md",
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const confirmRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    // Focus confirm button when modal opens
    const t = setTimeout(() => confirmRef.current?.focus(), 80);
    // prevent scrolling on body while modal open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6"
      aria-modal="true"
      role="dialog"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />

      {/* Modal panel */}
      <div
        ref={dialogRef}
        className={`relative z-10 w-full ${SIZE_CLASSES[size]} mx-auto transform overflow-hidden rounded-lg bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 transition-all`}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-tr from-red-500 to-orange-500 p-2">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 id="confirm-dialog-title" className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {title}
              </h2>
              {typeof count === "number" ? (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Are you sure you want to delete {count} selected item{count !== 1 ? "s" : ""}? This action cannot be undone.</p>
              ) : null}
            </div>
          </div>

          {/* close X */}
          {/* <button
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-md p-2 text-gray-300 hover:bg-white/5 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button> */}
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {description ? (
            <div id="confirm-dialog-desc" className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {description}
            </div>
          ) : (
            <div id="confirm-dialog-desc" className="text-sm text-gray-600 dark:text-gray-400">
              This action is irreversible. Please confirm to proceed.
            </div>
          )}
        </div>

        {/* Footer / Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <button
            onClick={onCancel}
            className="rounded-md px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {cancelText}
          </button>

          <button
            ref={confirmRef}
            onClick={onConfirm}
            className={`rounded-md px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 transition-colors ${
              confirmDestructive
                ? "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm"
                : "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
