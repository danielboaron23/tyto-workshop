import type { ReactNode } from "react";
import { Asset } from "./asset";
import { Card } from "./card";

export type PreparationCardProps = {
  title: string;
  description: string;
  /** Drawn inside a 68x64 box on the left. Use one of components/illustrations.tsx. */
  illustration: ReactNode;
  /** Extra content under the text, 16px below it (for example <StepProgress />). */
  children?: ReactNode;
  href?: string;
  className?: string;
};

/** Illustration + title with a ">" + description, on a Card (Figma "Preparation Card"). */
export function PreparationCard({ title, description, illustration, children, href, className = "" }: PreparationCardProps) {
  return (
    <Card href={href} className={`flex items-center gap-4 ${className}`}>
      <div className="relative h-16 w-[68px] shrink-0">{illustration}</div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h3 className="min-w-0 flex-1 text-h4 text-tyto-black">{title}</h3>
            <Asset name="icon-arrow-right-20" width={20} height={20} />
          </div>
          <p className="text-b2 text-tyto-black">{description}</p>
        </div>
        {children}
      </div>
    </Card>
  );
}
