"use client";

import LazyVideo from "@/components/case-study/LazyVideo";
import PhoneFrame, { PHONE_ASPECT } from "@/components/case-study/PhoneFrame";
import { PlainMedia } from "@/components/case-study/CaseStudyPage";
import { useReading } from "@/components/case-study/ReadingMotion";
import ArrowIcon from "@/components/site/ArrowIcon";
import type { Chapter, Part, Stack } from "@/lib/headspace-retention-squad";

/*
 * The Retention Squad's chapter blocks, built from the same parts and type
 * roles as the shared case-study blocks (CaseStudyPage.tsx): a chapter
 * opening that sets its italic scene-setter beside its particulars (the
 * cover's metadata list), and copy stacks on IntroStackBlock's geometry —
 * a 560px column inset 3rem, its visual 100px after it at the shared 609px
 * media height.
 */

/** The phone is as tall as every other case study's media row (609px ×
 * --cs-media-scale, so it shrinks with them on short windows); its width
 * follows the device's own shape. */
const PHONE_W = `calc(609px * ${PHONE_ASPECT} * var(--cs-media-scale, 1))`;
/** The shared media box (PlainMedia's 1440:1024) at the 609px row. */
const BOX_W = "calc(857px * var(--cs-media-scale, 1))";

const DIR = "/headspace/retention-flow";

/** The cover's metadata column: label with its arrow, values under it. */
function Particulars({ groups }: { groups: Chapter["particulars"] }) {
  const { reveal } = useReading();
  const list = reveal("meta", { trigger: true });
  return (
    <dl {...list} className={`flex flex-col gap-5 ${list.className}`} style={list.style}>
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <dt className="cs-label relative pl-[calc(16px+21px*var(--cs-scale,1))]">
            <ArrowIcon className="text-muted absolute left-0 top-0" />
            {group.label}
          </dt>
          <dd className="flex flex-col gap-2 cs-meta pl-[calc(16px+21px*var(--cs-scale,1))]">
            {group.items.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A chapter's opening: number and status, the title in the cover's coral
 * (a step down from its 56px, wrapping in the column), the italic scene-setter under it, and the
 * chapter's particulars beside them, as on the cover. */
export function ChapterOpening({ chapter }: { chapter: Chapter }) {
  const { reveal, trigger, group } = useReading();
  const heading = reveal("heading");
  const copy = reveal("body", { trigger: true });
  return (
    <div className="cs-block" style={{ ["--w" as string]: "max-content" }}>
      <div className="flex flex-col gap-12 sideways:flex-row sideways:items-start sideways:gap-[calc(120px*var(--cs-scale,1))]">
        <div {...group} className="flex flex-col gap-5 sideways:w-[calc(560px*var(--cs-scale,1))] sideways:shrink-0">
          <div {...trigger} className="flex flex-col gap-3">
            <p className={`cs-kicker ${heading.className}`} style={heading.style}>
              <span className="cs-section-num">{chapter.number}</span> · {chapter.status}
            </p>
            <h2
              className={`relative z-[39] text-[32px] font-extrabold leading-[36.8px] tracking-[-0.02em] text-accent [font-family:var(--font-display)] sideways:text-[48px] sideways:leading-[55.2px] ${heading.className}`}
              style={heading.style}
            >
              {chapter.title}
            </h2>
          </div>
          <p
            {...copy}
            className={`max-w-[480px] text-[16px] font-medium italic leading-[26px] text-ink-2 [font-family:var(--font-display)] sideways:text-[18px] sideways:leading-[28px] ${copy.className}`}
          >
            {chapter.sceneSetter}
          </p>
        </div>
        <div className="w-full sideways:w-[calc(295px*var(--cs-scale,1))] sideways:shrink-0">
          <Particulars groups={chapter.particulars} />
        </div>
      </div>
    </div>
  );
}

function PartCopy({ part }: { part: Part }) {
  const { reveal, trigger } = useReading();
  const heading = reveal("heading");
  const copy = reveal("body", { trigger: true });
  const leads = part.points?.some((p) => p.lead);
  return (
    <div className="flex flex-col gap-4">
      <div {...trigger}>
        <h3
          className={`cs-head display text-[28px] leading-none tracking-normal max-md:text-ink-deep sideways:text-[40px] ${heading.className}`}
          style={heading.style}
        >
          {part.heading}
        </h3>
      </div>
      {part.body ? (
        <div {...copy} className={`t-body-sans flex flex-col gap-4 ${copy.className}`}>
          {part.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : null}
      {part.points ? (
        // Points with a lead read like every section's bullets (bold
        // sub-label over its text); plain ones are a bulleted list.
        <ul
          {...copy}
          className={`flex flex-col ${leads ? "gap-4" : "t-body-sans list-disc gap-3 pl-5 marker:text-muted"} ${copy.className}`}
        >
          {part.points.map((point) =>
            point.lead ? (
              <li key={point.text}>
                <p className="cs-sub-label">{point.lead}</p>
                <p className="t-body-sans mt-1">{point.text}</p>
              </li>
            ) : (
              // Among lead points (Monthly to annual's Process), a plain one
              // is just its text, in the body type.
              <li key={point.text} className={leads ? "t-body-sans" : undefined}>
                {point.text}
              </li>
            ),
          )}
        </ul>
      ) : null}
    </div>
  );
}

/** The retention flow's prototype, tapped through by the walkthrough
 * recorder (scripts/walkthrough-recorder/projects/headspace-retention-flow.mjs)
 * and playing on a loop in a current iPhone. Until the video arrives, its
 * first frame stands in. Phones: centered at a phone-like width. */
function Walkthrough() {
  const { reveal } = useReading();
  return (
    <div className="mx-auto w-full max-w-[22rem] sideways:max-w-none">
      <PhoneFrame reveal={{ ...reveal("visual"), "data-reveal": "view" }} className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${DIR}/walkthrough-poster.webp`} alt="" aria-hidden className="absolute inset-0 size-full" />
        <LazyVideo
          src={`${DIR}/walkthrough.webm`}
          label="Headspace retention flow prototype walkthrough: from the Today tab to cancelling, the 10% offer, Are you sure?, the goodbye screen, and accepting the offer"
          className="absolute inset-0 size-full object-cover"
        />
      </PhoneFrame>
    </div>
  );
}

/** A copy stack — one or more parts in IntroStackBlock's 560px column — and
 * its visual 100px after it, if it has one: the walkthrough, or an empty
 * media box until that visual exists. */
export function StackBlock({ stack }: { stack: Stack }) {
  const { reveal, group } = useReading();
  const mediaWidth = stack.visual === "walkthrough" ? PHONE_W : BOX_W;
  return (
    <div
      className={`cs-block sideways:pl-[calc(3rem*var(--cs-scale,1))] ${
        stack.visual ? "sideways:flex sideways:items-start sideways:gap-[calc(100px*var(--cs-scale,1))]" : ""
      }`}
      style={{
        ["--w" as string]: stack.visual
          ? `calc(${560 + 48 + 100}px * var(--cs-scale, 1) + ${mediaWidth})`
          : `calc(${560 + 48}px * var(--cs-scale, 1))`,
        ["--cs-media-w" as string]: mediaWidth,
      }}
    >
      <div {...group} className="flex w-full flex-col gap-12 sideways:w-[calc(560px*var(--cs-scale,1))] sideways:shrink-0">
        {stack.parts.map((part) => (
          <PartCopy key={part.heading} part={part} />
        ))}
      </div>
      {stack.visual ? (
        <div {...group} className="mt-10 w-full sideways:mt-0 sideways:w-[var(--cs-media-w)] sideways:shrink-0">
          {stack.visual === "walkthrough" ? (
            <Walkthrough />
          ) : (
            <PlainMedia image={{ alt: "" }} reveal={reveal("visual", { trigger: true })} />
          )}
        </div>
      ) : null}
    </div>
  );
}
