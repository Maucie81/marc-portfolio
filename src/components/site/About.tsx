import Image from "next/image";
import { rv, rvGroup } from "@/lib/motion";

/**
 * 01 About · Figma 1173:44931 (Portfolio-2026).
 * The intro, 20/28 Bold, on the left; the companies Marc has worked at on
 * the right, each beside an 8px outlined circle (public/about-dot.svg, the
 * Figma's Ellipse 623), 12px apart. Below lg the list drops under the
 * intro. Each company is set exactly like Recent work's company line
 * (Figma 1173:58118): 16px Medium muted, 14px Regular on phones.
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
        className="flex shrink-0 flex-col gap-3 lg:w-[220px]"
      >
        {companies.map((company) => (
          <li
            key={company}
            data-reveal="view"
            className="rv-rise flex items-center gap-2"
            style={rv(0, { dur: 500 })}
          >
            <Image
              src="/about-dot.svg"
              alt=""
              width={8}
              height={8}
              unoptimized
              className="mr-1 shrink-0"
            />
            {/* The same classes as Recent work's company line. */}
            <span className="text-[14px] tracking-[-0.01em] text-muted md:text-[16px] md:font-medium">
              {company}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
