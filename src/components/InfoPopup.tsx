"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type InfoPopupProps = {
  title: string;
  triggerLabel: string;
  children: ReactNode;
};

export function InfoPopup({ title, triggerLabel, children }: InfoPopupProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open && lastFocus.current) {
      lastFocus.current.focus();
    }
  }, [open]);

  return (
    <div>
      <button
        type="button"
        className="text-left text-sm font-semibold text-teal underline decoration-dotted underline-offset-2 hover:text-teal-ink"
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-lg rounded-xl border border-line bg-card p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <h2 id={titleId} className="serif text-xl text-ink">
                {title}
              </h2>
              <button
                ref={closeRef}
                type="button"
                className="rounded-md border border-line px-2 py-1 text-sm font-semibold"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="space-y-3 text-sm leading-6 text-muted">{children}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
