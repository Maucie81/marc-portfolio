"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";

/** Figma ChevronDown (274:20386) — the exported path, with its fill swapped
 * for currentColor (as CtaArrow does) so it always matches the label. */
function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path
        d="M10.7402 4.50023L6 9.24047L1.25977 4.50023L2.25 3.51L6 7.26L9.75 3.51L10.7402 4.50023Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Additional work's fold · Figma 1183:101079 — "More" in the company line's
 * style (14px Regular, muted, −1%), 5px to a 12px chevron, 26px under the
 * last row like the rows themselves. Clicking it opens the rest of the list
 * above it, so it ends up under the last project, reading "Less" with the
 * chevron turned up; clicking again closes the list. Hover darkens it to
 * ink-2, like Career history's links.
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
  /** The row reveal the button arrives with, as one of the list's rows. */
  revealStyle: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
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

      <div data-reveal="view" className="rv-rise pt-8 md:pt-[26px]" style={revealStyle}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex cursor-pointer items-center gap-[5px] text-[14px] tracking-[-0.01em] text-muted transition-colors hover:text-ink-2"
        >
          {open ? "Less" : "More"}
          <span className="sr-only"> projects</span>
          <ChevronDown
            className={`transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </>
  );
}
