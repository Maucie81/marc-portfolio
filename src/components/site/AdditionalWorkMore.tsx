"use client";

import { useCallback, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { spinExpandGlyph } from "@/components/site/ExpandGlyph";

/**
 * Additional work's fold · Figma 1180:98460 — a 1px black rule the width
 * of the project column with the Figma's 12px circle-plus (public/
 * additional-work-more.svg, "Exclude" 1180:98454) centered in it, 6px of
 * air either side. Clicking it opens the rest of the list underneath; the
 * plus spins to an × (the site's expand-glyph spin) and closes it again.
 *
 * The opening is the case-study ExpandCollapse's: grid rows 0fr → 1fr
 * over 450ms, the rows fading in 150ms behind. The hidden rows carry no
 * reveal of their own, so nothing plays twice.
 */
export default function AdditionalWorkMore({
  children,
  revealStyle,
}: {
  children: ReactNode;
  /** The row reveal the toggle arrives with, as one of the list's rows. */
  revealStyle: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const glyphRef = useRef<HTMLSpanElement | null>(null);
  const id = useId();

  const toggle = useCallback(() => {
    const next = !open;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spinExpandGlyph(glyphRef.current, next);
    }
    setOpen(next);
  }, [open]);

  return (
    <>
      <div data-reveal="view" className="rv-rise pt-8 md:pt-[26px]" style={revealStyle}>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={id}
          aria-label={open ? "Show fewer projects" : "Show more projects"}
          // 8px of extra hit area above and below, given back so the
          // rule sits exactly where the 12px glyph puts it.
          className="-my-2 flex w-full cursor-pointer items-center gap-1.5 py-2 transition-opacity hover:opacity-75"
        >
          <span aria-hidden className="h-px flex-1 bg-black" />
          <span
            ref={glyphRef}
            aria-hidden
            className="block shrink-0"
            style={{ transform: open ? "rotate(45deg)" : undefined }}
          >
            <Image src="/additional-work-more.svg" alt="" width={12} height={12} unoptimized className="block" />
          </span>
          <span aria-hidden className="h-px flex-1 bg-black" />
        </button>
      </div>

      <div
        id={id}
        inert={!open}
        className="grid overflow-hidden transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div
          className={`min-h-0 overflow-hidden transition-opacity duration-300 motion-reduce:transition-none ${
            open ? "opacity-100 delay-150" : "opacity-0"
          }`}
        >
          {children}
        </div>
      </div>
    </>
  );
}
