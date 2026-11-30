"use client";

import { useEffect, useId, useRef } from "react";
import { PrimaryButton } from "@/components/primary-button";

export type ExamSheetProps = {
  open: boolean;
  /** "Mark as done". */
  onDone: () => void;
  /** "Not now", the backdrop and Escape. */
  onClose: () => void;
};

/**
 * Bottom sheet for the wheeze detection step. The guided lung exam is not built in this prototype,
 * so the sheet says so and lets the presenter mark the step as done. Ours, not in Figma.
 */
export function ExamSheet({ open, onDone, onClose }: ExamSheetProps) {
  const textId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 mx-auto flex w-full max-w-[430px] flex-col justify-end">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-tyto-black/40 transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={textId}
        tabIndex={-1}
        className="relative flex flex-col items-center gap-6 rounded-t-card bg-tyto-white px-5 pt-8 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-card outline-none transition-transform duration-200 ease-out starting:translate-y-full motion-reduce:transition-none"
      >
        <p id={textId} className="max-w-[345px] text-center text-b1 text-tyto-black">
          The guided lung exam is not part of this prototype.
        </p>
        <div className="flex w-full flex-col items-center gap-2">
          <PrimaryButton onClick={onDone}>Mark as done</PrimaryButton>
          <button
            type="button"
            onClick={onClose}
            className="relative flex h-10 items-center justify-center rounded-tile px-4 py-3 text-center text-button-l whitespace-nowrap text-tyto-purple after:absolute after:inset-x-0 after:-inset-y-0.5"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
