import Link from "next/link";
import { Asset } from "./asset";

export type HealthToolTone = "lilac" | "sand" | "sage";

export type HealthToolCardProps = {
  title: string;
  /** File name in public/figma of the 58x58 drawing, for example "tool-asthma". */
  illustration: string;
  tone: HealthToolTone;
  /** Makes the tile a link. Without it the tile is inert. */
  href?: string;
  /** Figma tilts the asthma and blood pressure drawings by -0.34deg. */
  tilted?: boolean;
  /** Width: "w-[132px] shrink-0" in the Home carousel, nothing in the Care Center grid. */
  className?: string;
};

const TONE_CLASS: Record<HealthToolTone, string> = {
  lilac: "bg-tile-lilac",
  sand: "bg-tile-sand",
  sage: "bg-tile-sage",
};

/** Tinted 162px-high tile of the "Add health tools" block (Figma "Discover items"). */
export function HealthToolCard({ title, illustration, tone, href, tilted = false, className = "" }: HealthToolCardProps) {
  const classes = `flex h-[162px] flex-col items-end gap-2 rounded-tile p-3 ${TONE_CLASS[tone]} ${className}`;
  const content = (
    <>
      <h3 className="h-[72px] w-full break-words text-s1 text-tyto-black">{title}</h3>
      <div className="flex w-full items-end justify-between">
        {tilted ? (
          <div className="flex size-[58.341px] shrink-0 items-center justify-center">
            <Asset name={illustration} width={58} height={58} className="rotate-[-0.34deg]" />
          </div>
        ) : (
          <Asset name={illustration} width={58} height={58} />
        )}
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tyto-white">
          <Asset name="icon-arrow-right-24" width={24} height={24} />
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return <div className={classes}>{content}</div>;
}
