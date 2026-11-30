import Link from "next/link";
import type { ReactNode } from "react";

export type PrimaryButtonProps = {
  children: ReactNode;
  /** Renders a link. Without it a <button> is rendered. */
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  /** Grayed out and not clickable. The disabled look is ours: no Figma node for it was in scope. */
  disabled?: boolean;
  /** Width and layout overrides. Default is full width up to 400px (the footer button); Home uses "w-[157px]". */
  className?: string;
};

/** Purple pill button, 40px high (Figma "Button", Primary). The tap area is extended to 44px. */
export function PrimaryButton({ children, href, onClick, type = "button", disabled = false, className = "w-full max-w-[400px]" }: PrimaryButtonProps) {
  const classes = `relative flex h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-pill px-4 py-3 text-center text-button-l whitespace-nowrap text-tyto-white after:absolute after:inset-x-0 after:-inset-y-0.5 ${
    disabled ? "bg-tyto-gray-4" : "bg-tyto-purple active:bg-tyto-purple/90"
  } ${className}`;

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
