"use client";

import { Children, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Asset } from "./asset";

export type PrepareCarouselProps = {
  title: string;
  /** One full-width card per child. */
  children: ReactNode;
};

/**
 * Titled, swipeable row of full-width cards with page dots (Figma "Carousel" on Home).
 * Expects a parent with 12px left and 13px right padding, as on Home.
 */
export function PrepareCarousel({ title, children }: PrepareCarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const step = first.offsetWidth + 16; // card width + gap
    setActive(Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / step))));
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-s1 text-tyto-black">{title}</h2>
      {/* The negative margins let the cards scroll edge to edge and keep their shadow unclipped. */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar -my-3 -ml-3 -mr-[13px] flex snap-x snap-mandatory scroll-pl-3 items-center gap-4 overflow-x-auto py-3 pl-3 pr-[13px]"
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full shrink-0 snap-start">
            {slide}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 pr-px" aria-hidden>
        {slides.map((_, index) => (
          <Asset key={index} name={index === active ? "carousel-dot-on" : "carousel-dot-off"} width={8} height={8} />
        ))}
      </div>
    </section>
  );
}
