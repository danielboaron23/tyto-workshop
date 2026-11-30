import type { ReactNode } from "react";

export type TextBlockProps = {
  title: ReactNode;
  /** Body text under the title. */
  children?: ReactNode;
  /** "h1" = 28/34 extra bold with 16/21 body (screen titles). "h4" = 16/21 extra bold with 16/21 body (empty states). */
  size?: "h1" | "h4";
  /** "default" = Tyto black, "muted" = gray 5. */
  tone?: "default" | "muted";
  align?: "center" | "left";
  className?: string;
};

/** Title + body, 12px apart (Figma "Text Block"). Add outer padding with className. */
export function TextBlock({ title, children, size = "h1", tone = "default", align = "center", className = "" }: TextBlockProps) {
  const Heading = size === "h1" ? "h1" : "h2";
  return (
    <div
      className={`flex w-full flex-col gap-3 break-words ${align === "center" ? "items-center text-center" : "items-start text-left"} ${
        tone === "muted" ? "text-tyto-gray-5" : "text-tyto-black"
      } ${className}`}
    >
      <Heading className={`w-full ${size === "h1" ? "text-h1" : "text-h4"}`}>{title}</Heading>
      {children ? <p className={`w-full text-b1 ${size === "h1" ? "max-w-[345px]" : ""}`}>{children}</p> : null}
    </div>
  );
}
