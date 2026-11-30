"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Asset } from "./asset";

export type BackHeaderProps = {
  /** Where the arrow goes. Without it the arrow goes one step back in history. */
  href?: string;
  /** Called instead of navigating (only when href is not set). */
  onBack?: () => void;
  /** Content for the right side of the bar. */
  right?: ReactNode;
  /** Accessible name of the arrow. */
  label?: string;
  className?: string;
};

/** 44px bar with a back arrow on the left (Figma "Navigation" on the asthma screens). */
export function BackHeader({ href, onBack, right, label = "Back", className = "" }: BackHeaderProps) {
  const router = useRouter();
  const arrowClasses = "relative flex size-7 items-center justify-center after:absolute after:-inset-2";
  const arrow = <Asset name="icon-arrow-left-28" width={28} height={28} />;

  return (
    <header className={`flex h-11 shrink-0 items-center gap-2 p-3 ${className}`}>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {href ? (
          <Link href={href} aria-label={label} className={arrowClasses}>
            {arrow}
          </Link>
        ) : (
          <button type="button" aria-label={label} className={arrowClasses} onClick={onBack ?? (() => router.back())}>
            {arrow}
          </button>
        )}
      </div>
      <div className="flex h-7 min-w-0 flex-1 items-center justify-end gap-2">{right}</div>
    </header>
  );
}
