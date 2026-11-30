import type { CSSProperties } from "react";

export type AssetProps = {
  /** File name in public/figma, without the extension. */
  name: string;
  /** The natural size of the file (the width/height on its <svg> root). Assets are never stretched. */
  width: number;
  height: number;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  /** File extension, "svg" by default. */
  ext?: "svg" | "png";
};

/** A Figma asset from public/figma, drawn at its natural size. */
export function Asset({ name, width, height, alt = "", className = "", style, ext = "svg" }: AssetProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVGs, nothing for next/image to optimize
    <img
      src={`/figma/${name}.${ext}`}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      draggable={false}
      decoding="async"
      className={`block max-w-none shrink-0 select-none ${className}`}
      style={{ width, height, ...style }}
    />
  );
}
