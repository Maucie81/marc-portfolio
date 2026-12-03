import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import CtaArrow from "@/components/site/CtaArrow";
import type { Project } from "@/lib/home";
import { rv } from "@/lib/motion";

/* Panel geometry · Figma "Mockup" 215:210133 — 714 × 412, 12px corners.
   The graph paper is 23 × 15 cells (30 × 26.5 + 1px #ccc57c rules), so it's
   drawn as a fraction of the panel rather than a fixed pitch: the cell
   count stays the design's at every width. The halftone sheet sits over it
   at 65% multiply (Figma: 40%, darkened per request), turned 180° and
   softened 0.5px. */
const PANEL_W = 714;
const PANEL_H = 412;
// Same rule colour and paper as the reference library's graph paper
// (page.tsx LIBRARY_RULE / LIBRARY_PAPER).
const GRID_LINE = "#e7e1cb";

/* Motion: each card plays once as it scrolls in (or, for the first one,
   with the opening screen), as one unit — its copy, panel and tags all
   softly become visible together (.rv-soft: an 8px rise as it fades in,
   850ms), no mask, nothing inside it on its own clock. The reveal sits on
   each of the three parts rather than the card, so the panel (lifted
   above the page grain) is never inside an animating wrapper. */
const CARD = rv(0);

/** The bezel's own 14px corners, as a share of the export; its corners
 * outside them carry the page paper, so they're clipped off. */
const bezelRadius = ({ box }: Project["mockup"]) =>
  `${(14.04 / box.w) * 100}% / ${(14.04 / box.h) * 100}%`;

function MockupPanel({ project, eager }: { project: Project; eager: boolean }) {
  const { mockup } = project;
  const { box } = mockup;
  return (
    <div
      className="product-media rv-soft relative isolate overflow-hidden rounded-[4px] bg-[#fcf9f1] max-md:hidden md:rounded-[6px]"
      style={{
        ...CARD,
        aspectRatio: `${PANEL_W} / ${PANEL_H}`,
        backgroundImage: [
          `linear-gradient(to right, ${GRID_LINE} 1px, transparent 1px)`,
          `linear-gradient(to bottom, ${GRID_LINE} 1px, transparent 1px)`,
        ].join(","),
        backgroundSize: "calc(100% / 23) calc(100% / 15)",
        boxShadow: `inset 0 0 0 1px ${GRID_LINE}`,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rotate-180 opacity-[0.65] mix-blend-multiply blur-[0.5px]"
        style={{ background: "url(/additional-work-texture.webp) center / cover no-repeat" }}
      />
      <Image
        src={mockup.src}
        alt={mockup.alt}
        width={mockup.width}
        height={mockup.height}
        // Served as exported: the optimizer's re-encode softens small UI type.
        unoptimized
        // The first card's panel is in the opening viewport at 1440 × 1024.
        priority={eager}
        className="absolute block max-w-none"
        style={{
          left: `${(box.x / PANEL_W) * 100}%`,
          top: `${(box.y / PANEL_H) * 100}%`,
          width: `${(box.w / PANEL_W) * 100}%`,
          height: `${(box.h / PANEL_H) * 100}%`,
          borderRadius: bezelRadius(mockup),
        }}
      />
    </div>
  );
}

/** Phones (< 768px) · Figma 326:4139: the device alone, full column width —
 * no graph paper behind it. */
function PhoneMockup({ project, eager }: { project: Project; eager: boolean }) {
  const { mockup } = project;
  return (
    <Image
      src={mockup.src}
      alt={mockup.alt}
      width={mockup.width}
      height={mockup.height}
      unoptimized
      priority={eager}
      className="product-media rv-soft block h-auto w-full md:hidden"
      style={{ ...CARD, borderRadius: bezelRadius(mockup) }}
    />
  );
}

/** Project focus · Figma "Meta data" 1181:98547 — Roboto Mono 10px in
 * #444440 at 60%, two skills to a line with a 6px "•" between (6px either
 * side), lines 18px apart, 12px under the description. Each line holds its
 * pair on one line. Hidden on phones (< 640px), as the old tag row was. */
function ProjectMeta({ skills }: { skills: string[] }) {
  const lines: string[][] = [];
  for (let i = 0; i < skills.length; i += 2) lines.push(skills.slice(i, i + 2));
  return (
    <ul
      aria-label="Project focus"
      className="mt-3 hidden flex-col text-[10px] leading-[18px] text-[rgba(68,68,64,0.6)] sm:flex"
    >
      {lines.map((line) => (
        <li key={line.join()} className="flex items-center gap-1.5 whitespace-nowrap">
          {line.map((skill, i) => (
            <Fragment key={skill}>
              {i > 0 ? (
                <>
                  <span aria-hidden className="w-1.5 text-center [font-family:var(--font-display),system-ui,sans-serif]">
                    •
                  </span>
                  <span className="sr-only">, </span>
                </>
              ) : null}
              <span className="[font-family:var(--font-mono),ui-monospace,monospace]">{skill}</span>
            </Fragment>
          ))}
        </li>
      ))}
    </ul>
  );
}

/** Figma 1181:98543: a text link now, not the filled button — 14px
 * SemiBold accent, 4px to the 12px arrow, 36px under the meta data. Hover
 * deepens the color, like the phone link. */
function ProjectCta({ project, className }: { project: Project; className: string }) {
  return project.href ? (
    <Link
      href={project.href}
      className={`w-fit items-center gap-1 text-[14px] font-semibold leading-6 text-accent transition-colors hover:text-[var(--accent-deep)] ${className}`}
    >
      Project Preview
      <CtaArrow />
    </Link>
  ) : null;
}

/** Phones · Figma 337:2250: the button becomes a plain accent link under
 * the device — 12px Medium, 6px to its arrow. */
function PhoneProjectLink({ project }: { project: Project }) {
  return project.href ? (
    <Link
      href={project.href}
      className="rv-soft mt-3 flex w-fit items-center gap-1.5 text-[12px] font-medium leading-5 text-accent transition-colors hover:text-[var(--accent-deep)] md:hidden"
      style={CARD}
    >
      Project Preview
      <CtaArrow size={10} />
    </Link>
  ) : null;
}

/* The Figma's own line breaks, from 1280px up — the width its columns are
   drawn at — and on phones from 360px, where the phone Figma keeps them
   (326:4133) and they still fit. Otherwise the lines run on and wrap to
   the column. */
function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <span key={i} className="min-[360px]:max-md:block xl:block">
      {i > 0 ? " " : null}
      {line}
    </span>
  ));
}

/**
 * One Recent work card · Figma "Project Card" 215:210119 / 215:210869 /
 * 215:211653. 379px of copy and a 714px panel with a 32px gutter, the
 * panel alternating sides card to card — kept side by side, scaling down,
 * from 768px up; below that the copy stacks over the panel. Copy is ~25–30% of the row.
 *
 * Lockup · Figma 1181:98582 (2026-12-03): company, title, description,
 * the meta data, then the text-link CTA, the whole lockup centered on the
 * panel (and the panel on it, wherever the lockup is the taller). The
 * card keeps the old tag row's room under the panel (32px on the first
 * card, 22px on the others, whose row overhung their frame by 10px), so
 * no card moves.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const mediaLeft = project.media === "left";
  const panel = <MockupPanel project={project} eager={index === 0} />;

  return (
    <article
      id={`work-${project.company.toLowerCase()}`}
      data-reveal="view"
      // /analytics: the card counts as seen once it's meaningfully on
      // screen (lib/analytics/exposure.ts), by its case study's slug.
      data-track-card={project.href?.startsWith("/work/") ? project.href.slice(6) : undefined}
      className={`relative grid scroll-mt-[100px] gap-y-4 lg:scroll-mt-[90px] md:gap-x-8 md:gap-y-0 ${
        index === 0 ? "md:pb-8" : "md:pb-[22px]"
      } ${
        mediaLeft
          ? "md:grid-cols-[minmax(0,714fr)_minmax(0,379fr)]"
          : "md:grid-cols-[minmax(0,379fr)_minmax(0,714fr)]"
      }`}
    >
      {/* Project Info · 215:210120 — company 16 Medium, title 20 Bold,
          description 14/22, then the meta data and the CTA — one lockup at
          every width (above the panel when stacked), centered on the panel.
          "hold" (Headspace) keeps its copy where the old lockup (copy,
          20px, a 32px button) sat, centered 5px over the panel's middle:
          the new lockup is 56px taller (12 + 36 meta, 36 + 24 CTA, against
          20 + 32), so it centers with 46px less room below it. */}
      <div
        className={`rv-soft flex flex-col md:row-start-1 md:self-center ${
          mediaLeft ? "md:col-start-2" : "md:col-start-1"
        } ${project.copyAlign === "hold" ? "md:mb-[-46px]" : ""}`}
        style={CARD}
      >
        {/* Phones · Figma 326:4133: the company in Career history's date
            style (14px muted, per direct request), then the title 18,
            trimmed to its caps like every phone heading, 8px from both. */}
        <div className="flex flex-col gap-2 md:gap-1">
          <div className="flex flex-col gap-2">
            <p className="text-[14px] tracking-[-0.01em] text-muted md:text-[16px] md:font-medium">
              {project.company}
            </p>
            <h3 className="phone-cap-trim text-[18px] font-bold leading-6 tracking-[-0.01em] text-ink-deep md:text-[20px] md:leading-[1.5]">
              {project.title}
            </h3>
          </div>
          <p className="max-w-[375px] text-[14px] leading-[22px] text-ink-2">
            <Lines lines={project.description} />
          </p>
        </div>
        <ProjectMeta skills={project.skills} />
        <ProjectCta project={project} className="mt-9 hidden md:flex" />
      </div>

      {/* The panel. The whole panel opens the case study. */}
      <div className={`md:row-start-1 md:self-center ${mediaLeft ? "md:col-start-1" : "md:col-start-2"}`}>
        {project.href ? (
          <Link
            href={project.href}
            aria-label={`Open the ${project.company} ${project.title} case study`}
            className="block rounded-[4px] md:rounded-[6px]"
          >
            {panel}
            <PhoneMockup project={project} eager={index === 0} />
          </Link>
        ) : (
          <>
            {panel}
            <PhoneMockup project={project} eager={index === 0} />
          </>
        )}
        <PhoneProjectLink project={project} />
      </div>

      {/* Phones: the whole card opens the case study (per direct request).
          One link laid over the card, above the device (z-39); the
          "Project Preview" link under it stays the one keyboards and
          screen readers use. */}
      {project.href ? (
        <Link
          href={project.href}
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 z-40 md:hidden"
        />
      ) : null}
    </article>
  );
}

export default function RecentWork({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-3 flex flex-col gap-12 md:mt-0 md:gap-[100px] lg:gap-[200px]">
      {projects.map((project, i) => (
        <ProjectCard key={project.company + project.title} project={project} index={i} />
      ))}
    </div>
  );
}
