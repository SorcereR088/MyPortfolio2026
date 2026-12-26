"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export type Slide = { src: string; alt: string };

export function Carousel({ images }: { images: Slide[] }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const count = images.length;

  if (count === 0) return null;

  const loop = count > 1;
  const offsets = loop ? [-2, -1, 0, 1, 2] : [0];
  const wrap = (n: number) => ((n % count) + count) % count;
  const go = (step: number) => loop && setIndex((i) => i + step);

  return (
    <figure
      className="relative left-1/2 my-12 w-[calc(100vw-1rem)] -translate-x-1/2 overflow-hidden"
      aria-roledescription="carousel"
      tabIndex={loop ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="relative touch-pan-y select-none">
        {/* Sets the height of the track */}
        <div className="mx-auto aspect-video w-[78%] max-w-[1100px]" />

        {offsets.map((offset) => {
          const i = wrap(index + offset);
          return (
            <div
              key={index + offset}
              onClick={() => offset !== 0 && go(offset)}
              aria-hidden={offset !== 0}
              className={`absolute top-0 left-1/2 aspect-video w-[78%] max-w-[1100px] overflow-hidden rounded-2xl bg-surface-alt transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
                offset === 0 ? "opacity-100" : "cursor-pointer opacity-50"
              }`}
              style={{
                transform: `translateX(calc(-50% + ${offset} * (100% + 1rem)))`,
              }}
            >
              <Image
                src={images[i].src}
                alt={images[i].alt}
                fill
                draggable={false}
                sizes="(min-width: 1400px) 1100px, 78vw"
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      {loop && (
        <div className="mt-4 flex items-center justify-center">
          {images.map((_, i) => {
            const active = i === wrap(index);
            return (
              <button
                key={i}
                type="button"
                onClick={() => setIndex((n) => n + (i - wrap(n)))}
                aria-label={`Show image ${i + 1} of ${count}`}
                aria-current={active}
                className="group/dot grid h-7 w-5 cursor-pointer place-items-center"
              >
                <span
                  className={`rounded-full bg-text-primary transition-all duration-300 ${
                    active ? "h-2.5 w-2.5" : "h-2 w-2 opacity-25 group-hover/dot:scale-125 group-hover/dot:opacity-60"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </figure>
  );
}