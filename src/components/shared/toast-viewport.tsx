"use client";

import { X } from "lucide-react";
import { useDemo } from "@/lib/mock/demo-store";
import { cn } from "@/lib/utils";

export function ToastViewport() {
  const { toasts, dismissToast } = useDemo();

  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-50 flex w-[min(92vw,24rem)] -translate-x-1/2 flex-col gap-2 md:bottom-6 md:left-auto md:right-6 md:translate-x-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-[var(--shadow-soft)] animate-fade-up",
            toast.tone === "success" &&
              "border-accent/20 bg-accent-soft text-accent-hover",
            toast.tone === "error" &&
              "border-danger/20 bg-danger-soft text-danger",
            toast.tone === "info" &&
              "border-card-border bg-white text-foreground",
          )}
          role="status"
        >
          <div className="flex-1">
            <p className="font-medium">
              {toast.tone === "info" ? "Demo" : null}
              {toast.tone === "success" ? "Saved locally" : null}
              {toast.tone === "error" ? "Something’s off" : null}
            </p>
            <p className="mt-0.5 text-[13px] opacity-90">{toast.message}</p>
          </div>
          <button
            type="button"
            className="rounded-lg p-1 hover:bg-black/5"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
