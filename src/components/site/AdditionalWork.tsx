import Link from "next/link";
import AdditionalWorkMore from "@/components/site/AdditionalWorkMore";
import CtaArrow from "@/components/site/CtaArrow";
import { additionalWorkShown, type SmallProject } from "@/lib/home";
import { rv, rvGroup } from "@/lib/motion";

/* The Figma's own line breaks, from 1280px up — the width its columns are
   drawn at. Narrower, the lines run on and wrap to the column, with
   `text-pretty` on the paragraph so a last word never sits alone on its
   own line. */
function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <span key={i} className="xl:block">
      {i > 0 ? " " : null}
      {line}
    </span>
  ));
}

/**
 * 03 Additional work · Figma 215:212485 — a compact index, deliberately
 * quieter than Recent work: an intro, then a 560px list of company /
 * title → / description lockups, 26px apart. The list starts where the
 * Figma puts it (236px + the gap in); the intro column is 288px rather
 * than 236 so its copy sets in two lines, like the other sections' sub
 * copy, instead of three short ones (on request, 2026-12-03). The gap
 * gives back the 52px, so the list doesn't move.
 *
 * The list folds after "Data visualization at scale" (additionalWorkShown): a
 * "More ⌄" under the last row (AdditionalWorkMore, Figma 1183:101079)
 * opens the rest above it.
 *
 * Motion: quiet, but meant to be seen — each row (the intro, then every
 * lockup) fades up 4px over 500ms once it's properly on screen; rows
 * arriving together step 110ms apart. No masks, no clipping.
 */
const ROW = rv(0, { dur: 500 });

/** One company / title → / description lockup. Rows behind the fold carry
 * no reveal: the fold's own opening brings them in. */
function Row({ item, reveal }: { item: SmallProject; reveal: boolean }) {
  const live = Boolean(item.href) && !item.comingSoon;
  const title = (
    <>
      {item.title}
      {/* Set as Meta data (.t-meta-sm, Roboto Mono 12/20 muted) on
          request, 2026-12-03 — beside the title from md up, its own line
          under it on phones (Figma 329:2662's placement). */}
      {live ? null : (
        <>
          <span className="t-meta-sm hidden md:inline"> — Coming soon</span>
          <span className="t-meta-sm block md:hidden">Coming soon</span>
        </>
      )}
    </>
  );
  return (
    <li
      data-reveal={reveal ? "view" : undefined}
      className={`${reveal ? "rv-rise " : ""}flex flex-col gap-1.5`}
      style={reveal ? ROW : undefined}
    >
      <div className="flex flex-col gap-1">
        <p className="text-[14px] tracking-[-0.01em] text-muted">{item.company}</p>
        <h3 className="text-[16px] font-semibold leading-6 text-accent">
          {live ? (
            <Link
              href={item.href!}
              data-track="additional_work"
              className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-deep)]"
            >
              {title}
              <span className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
                <CtaArrow />
              </span>
            </Link>
          ) : (
            title
          )}
        </h3>
      </div>
      <p className="max-w-[475px] text-[14px] leading-[22px] text-pretty text-ink-2">
        <Lines lines={item.description} />
      </p>
    </li>
  );
}

export default function AdditionalWork({
  intro,
  items,
}: {
  intro: string[];
  items: SmallProject[];
}) {
  const shown = items.slice(0, additionalWorkShown);
  const more = items.slice(additionalWorkShown);
  return (
    <div
      data-reveal-group
      style={rvGroup(110, { y: 4, ease: "quiet" })}
      className="grid gap-8 md:grid-cols-[288px_minmax(0,560px)] md:gap-x-[clamp(2.5rem,13vw_-_52px,136px)]"
    >
      <div data-reveal="view" className="rv-rise flex flex-col gap-2" style={ROW}>
        <h2 id="additional-work-title" className="phone-cap-trim text-[18px] font-bold leading-6 tracking-[-0.01em] text-ink-deep md:text-[20px] md:leading-[1.5]">
          Additional work
        </h2>
        <p className="text-[14px] leading-[22px] text-pretty text-ink-2">
          <Lines lines={intro} />
        </p>
      </div>

      {/* The project column: the rows above the fold, then the rows the
          fold opens and the More button, on the same 26px rhythm. */}
      <div className="flex flex-col">
        <ul className="flex flex-col gap-8 md:gap-[26px]">
          {shown.map((item) => (
            <Row key={item.company + item.title} item={item} reveal />
          ))}
        </ul>
        {more.length ? (
          <AdditionalWorkMore revealStyle={ROW}>
            <ul className="flex flex-col gap-8 pt-8 md:gap-[26px] md:pt-[26px]">
              {more.map((item) => (
                <Row key={item.company + item.title} item={item} reveal={false} />
              ))}
            </ul>
          </AdditionalWorkMore>
        ) : null}
      </div>
    </div>
  );
}
