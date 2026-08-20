"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FAQ_ITEMS } from "@/lib/faq";

type FaqModalProps = {
  open: boolean;
  onClose: () => void;
};

export function FaqModal({ open, onClose }: FaqModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id ?? "");

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open && lastFocus.current) {
      lastFocus.current.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-3 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-xl border border-line bg-card shadow-2xl"
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-card px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal">
              Reactive FAQ
            </p>
            <h2 id={titleId} className="serif text-2xl text-ink">
              Questions about this demonstration
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="space-y-2 px-5 py-4">
          {FAQ_ITEMS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id} className="rounded-lg border border-line bg-paper/60">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-base font-semibold"
                    aria-expanded={expanded}
                    onClick={() => setOpenId(expanded ? "" : item.id)}
                  >
                    {item.question}
                    <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                </h3>
                {expanded ? (
                  <p className="border-t border-line px-4 py-3 text-sm leading-6 text-muted">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
