"use client";

import LazyVideo from "@/components/case-study/LazyVideo";
import PhoneFrame, { PHONE_ASPECT } from "@/components/case-study/PhoneFrame";
import { PlainMedia, SectionNum } from "@/components/case-study/CaseStudyPage";
import { useReading } from "@/components/case-study/ReadingMotion";
import ArrowIcon from "@/components/site/ArrowIcon";
import type { Chapter, Learning, Visual, Walkthrough as WalkthroughVideo } from "@/lib/headspace-retention-squad";

/*
 * The Retention Squad's blocks, after the Portfolio 2026 Figma ("Headspace
 * Case Study", 1186:161827), built from the shared case-study parts and
 * type roles (CaseStudyPage.tsx): each project is one panel — its number
 * and title over a 560px column of copy (IntroStackBlock's geometry), the
 * prototype in its phone 100px after it, and the highlights 20px beside
 * the phone — then Learnings in the same column.
 */

/** The phone at Figma's 706px, shrinking on windows too short to hold it
 * between the fixed chrome with --cs-pad clear above and below (the same
 * fit as --cs-media-scale, for 706px instead of the 687.3px media row; see
 * globals.css for why tan(atan2())). Its width follows the device's own
 * shape. HorizontalTrack measures the panel, so the story's shared top
 * line makes room for it. */
const PHONE_H =
  "calc(706px * min(1, tan(atan2(100vh - var(--cs-chrome-top) - var(--cs-chrome-bottom) - 2 * var(--cs-pad), 706px))))";
const PHONE_W = `calc(${PHONE_H} * ${PHONE_ASPECT})`;
/** The highlights column: arrow, 21px, then 202px of text. */
const HIGHLIGHTS_W = 240;
/** Figma sets a panel's title 61px below the top of its phone. */
const COPY_TOP = "sideways:pt-[calc(61px*var(--cs-scale,1))]";

/** The cover's metadata column: label with its arrow, values under it. */
function Particulars({ groups }: { groups: { label: string; items: string[] }[] }) {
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

/** A panel's number and title, as on every section (IntroStackBlock). */
function Title({ number, children }: { number: string; children: string }) {
  const { reveal, trigger } = useReading();
  const heading = reveal("heading");
  return (
    <div {...trigger} className="relative">
      <SectionNum number={number} titleLineHeight="41.6px" reveal={heading} />
      <h2
        className={`cs-head display text-[28px] leading-none max-md:text-ink-deep sideways:text-[40px] ${heading.className}`}
        style={heading.style}
      >
        {children}
      </h2>
    </div>
  );
}

/** A prototype, tapped through by the walkthrough recorder
 * (scripts/walkthrough-recorder/projects/headspace-*.mjs) and playing on a
 * loop in a current iPhone. The video carries the status bar, so the frame
 * adds only the island. Until the video arrives, its first frame stands in.
 * Phones: centered at a phone-like width. */
function Walkthrough({ video }: { video: WalkthroughVideo }) {
  const { reveal } = useReading();
  return (
    <PhoneFrame statusBar="island" reveal={{ ...reveal("visual"), "data-reveal": "view" }} className="w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${video.dir}/walkthrough-poster.webp`} alt="" aria-hidden className="absolute inset-0 size-full" />
      <LazyVideo src={`${video.dir}/walkthrough.webm`} label={video.label} className="absolute inset-0 size-full object-cover" />
    </PhoneFrame>
  );
}

function PhoneVisual({ visual }: { visual: Visual }) {
  const { reveal } = useReading();
  return (
    <div className="mx-auto w-full max-w-[22rem] sideways:mx-0 sideways:w-[var(--cs-media-w)] sideways:max-w-none sideways:shrink-0">
      {typeof visual === "object" ? (
        <Walkthrough video={visual} />
      ) : (
        // The empty media box, in the phone's shape, until the video exists.
        <PlainMedia image={{ alt: "", aspect: String(PHONE_ASPECT) }} reveal={reveal("visual", { trigger: true })} />
      )}
    </div>
  );
}

/** A project's panel: number and title, the bet in bold over its context,
 * then the phone and its highlights. */
export function ChapterBlock({ chapter }: { chapter: Chapter }) {
  const { reveal, group } = useReading();
  const copy = reveal("body", { trigger: true });
  return (
    <div
      className="cs-block sideways:flex sideways:items-start sideways:gap-[calc(100px*var(--cs-scale,1))] sideways:pl-[calc(3rem*var(--cs-scale,1))]"
      style={{
        ["--w" as string]: `calc(${560 + 48 + 100 + 20 + HIGHLIGHTS_W}px * var(--cs-scale, 1) + ${PHONE_W})`,
        ["--cs-media-w" as string]: PHONE_W,
      }}
    >
      <div {...group} className={`flex w-full flex-col gap-4 sideways:w-[calc(560px*var(--cs-scale,1))] sideways:shrink-0 ${COPY_TOP}`}>
        <Title number={chapter.number}>{chapter.title}</Title>
        <div {...copy} className={`t-body-sans ${copy.className}`}>
          <p className="mb-4 font-bold">{chapter.sceneSetter}</p>
          <p>{chapter.context}</p>
        </div>
      </div>
      <div
        {...group}
        className="mt-10 flex w-full flex-col gap-8 sideways:mt-0 sideways:w-auto sideways:shrink-0 sideways:flex-row sideways:items-start sideways:gap-[calc(20px*var(--cs-scale,1))]"
      >
        <PhoneVisual visual={chapter.visual} />
        {/* 240px = HIGHLIGHTS_W (a class name has to be written out whole). */}
        <div className="sideways:w-[calc(240px*var(--cs-scale,1))] sideways:shrink-0 sideways:pt-[calc(50px*var(--cs-scale,1))]">
          <Particulars groups={[{ label: "Highlights", items: chapter.highlights }]} />
        </div>
      </div>
    </div>
  );
}

/** Learnings: number and title over the 560px column, each learning a bold
 * lead line with its paragraph under it. */
export function LearningsBlock({ number, title, items }: { number: string; title: string; items: Learning[] }) {
  const { reveal, group } = useReading();
  const copy = reveal("body", { trigger: true });
  return (
    <div className="cs-block sideways:pl-[calc(3rem*var(--cs-scale,1))]" style={{ ["--w" as string]: `calc(${560 + 48}px * var(--cs-scale, 1))` }}>
      <div {...group} className={`flex w-full flex-col gap-3 sideways:w-[calc(560px*var(--cs-scale,1))] ${COPY_TOP}`}>
        <Title number={number}>{title}</Title>
        <div {...copy} className={`t-body-sans flex flex-col gap-4 ${copy.className}`}>
          {items.map((item) => (
            <p key={item.lead}>
              <strong className="font-bold">{item.lead}</strong>
              <br />
              {item.text.map((run, i) => (typeof run === "string" ? run : <em key={i}>{run.em}</em>))}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
