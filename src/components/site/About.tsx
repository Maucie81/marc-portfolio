import { rv, rvGroup } from "@/lib/motion";

/**
 * 01 About · Figma 1173:44931 (Portfolio-2026).
 * The intro, 20/28 Bold, on the left; the companies Marc has worked at on
 * the right, set solid at the body copy's 22px leading, so 12px of space
 * shows between one name's baseline and the next one's capitals (the 12px
 * box gap read as ~24px of space; tightened on request 2026-12-03).
 * Below lg the list drops under the intro. Each
 * company is set in the page's body copy (14/22 Regular, ink-2, like the
 * Recent work and Additional work descriptions) behind a "•" at the same
 * size — on request 2026-12-03, in place of the outlined circles and
 * Recent work's company-line style.
 *
 * Motion: the same very quiet treatment as Career history — the intro
 * only fades (500ms), and the companies fade up 3px over 500ms, 100ms
 * apart when they arrive together.
 */
export default function About({ intro, companies }: { intro: string; companies: string[] }) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
      <p
        data-reveal="view"
        className="rv-fade max-w-[515px] text-[18px] font-bold leading-[26px] tracking-[-0.01em] text-ink-deep md:text-[20px] md:leading-[28px]"
        style={rv(0, { dur: 500, ease: "quiet" })}
      >
        {intro}
      </p>
      <ul
        aria-label="Where I’ve worked"
        data-reveal-group
        style={rvGroup(100, { y: 3, ease: "quiet" })}
        className="flex shrink-0 flex-col lg:w-[220px]"
      >
        {companies.map((company) => (
          <li
            key={company}
            data-reveal="view"
            className="rv-rise flex items-baseline gap-2 text-[14px] leading-[22px] text-ink-2"
            style={rv(0, { dur: 500 })}
          >
            <span aria-hidden className="shrink-0">
              •
            </span>
            <span>{company}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
