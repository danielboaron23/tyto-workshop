import Link from "next/link";
import type { ReactNode } from "react";

export type CardProps = {
  children: ReactNode;
  /** Makes the whole card a link. Without it the card is a plain, inert block. */
  href?: string;
  className?: string;
};

/** White surface, 16px radius, soft shadow, 16px/20px padding (Figma "Preparation Card" shell). */
export function Card({ children, href, className = "" }: CardProps) {
  const classes = `block rounded-card bg-tyto-white px-4 py-5 shadow-card ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return <div className={classes}>{children}</div>;
}
