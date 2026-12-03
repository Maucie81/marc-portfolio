import { type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { preload } from "react-dom";
import SectionNumber from "@/components/site/SectionNumber";
import SectionRail from "@/components/site/SectionRail";
import HomepageHero from "@/components/site/HomepageHero";
import About from "@/components/site/About";
import RecentWork from "@/components/site/RecentWork";
import AdditionalWork from "@/components/site/AdditionalWork";
import ReferenceLibrary from "@/components/site/ReferenceLibrary";
import CareerHistory from "@/components/site/CareerHistory";
import RevealObserver from "@/components/site/motion/RevealObserver";
import { FURNITURE, rv, rvGroup } from "@/lib/motion";
import {
  about,
  additionalWork,
  additionalWorkIntro,
  contact,
  projects,
  roles,
  skills,
} from "@/lib/home";

/* Homepage · Figma Portfolio-Playground 215:205616 (approved redesign).
   Order: hero → 01 About → 02 Recent work → 03 Additional work → 04 My
   personal reference library → 05 Career history + skills → 06 Contact.
   data-track-hero / data-track-section are /analytics hooks: the hero
   edition and section reach are recorded once seen (lib/analytics/
   exposure.ts). They change nothing on screen. */

/* The content column, applied per band instead of once on <main>.
   w-[min(1376px,...)], centered (mx-auto): 1376 = the 1440 design width
   minus the 32px rail on each side. Below that width the min() falls
   through to the fluid calc(100%-4rem) term, so the column always stops
   exactly at the rails' inner edge. Each band owns its own copy because the
   paper fill belongs to the BAND (full-bleed, uncapped) while the content
   inside it stays capped. */
const SHELL = "mx-auto px-6 md:px-12 lg:w-[min(1376px,calc(100%-4rem))] lg:px-8";

/* 32px of bare white between bands, matching the perimeter rails' own
   width — the Figma separates every section this way. Halved to 16px below
   lg, where there are no rails. Full-bleed by
   construction: it sits outside SHELL, so the white it exposes is the
   <body> itself. */
function BandGap() {
  return <div aria-hidden className="h-4 bg-white lg:h-8" />;
}

/* Band fills are painted, not set as background-color, so they stop at the
   1376px content column on screens wider than the 1440 design frame and the
   body's white shows beyond. Below 1440 the fill is the band's full width
   (the rails cover its outer 32px). */
const BAND_SIZE = "min(1376px, 100%) 100%";

function bandFill(color: string, ...layers: string[]) {
  return {
    backgroundImage: [...layers, `linear-gradient(${color}, ${color})`].join(","),
    backgroundSize: BAND_SIZE,
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
  };
}

/* A band: its paper fill, with its section on top. The fill is a layer of
   its own so that on the opening screen it can settle in together with the
   hero board, ahead of its own content (data-reveal="open" +
   data-reveal-fill, see src/lib/motion.ts); anywhere below that screen it's
   simply there. The white beneath is what it settles onto — below lg the
   page's base is the footer's ink. The section must be positioned to sit
   over the fill. */
function Band({ fill, children }: { fill: CSSProperties; children: ReactNode }) {
  return (
    <div className="relative bg-white">
      <div
        aria-hidden
        data-reveal="open"
        data-reveal-fill
        className="paper-grain rv-settle absolute inset-0"
        style={{ ...fill, ...rv(0) }}
      />
      {children}
    </div>
  );
}

/* Same limit for the absolutely-positioned texture sheets inside a band:
   clipped rather than resized, so their dot scale is untouched. */
const BAND_CLIP = { clipPath: "inset(0 max(0px, calc((100% - 1376px) / 2)))" };

/* A section title as section furniture: static, unless it's on the opening
   screen, where it fades up with the rest (see src/lib/motion.ts). */
const TITLE_REVEAL = rv(0, FURNITURE);

/* Reference library graph paper · Figma "Grid" 267:296755 — 20px cells of
   #fcf9f1 with 1px rules of #bfb37f at 30% over the paper (= #e7e1cb). */
const LIBRARY_PAPER = "#fcf9f1";
const LIBRARY_RULE = "#e7e1cb";
const GRAPH_PAPER = bandFill(
  LIBRARY_PAPER,
  `repeating-linear-gradient(to right, ${LIBRARY_RULE} 0 1px, transparent 1px 21px)`,
  `repeating-linear-gradient(to bottom, ${LIBRARY_RULE} 0 1px, transparent 1px 21px)`,
);

/* The halftone sheet — public/additional-work-texture.webp is the Figma's
   "Background" fill byte for byte. */
const TEXTURE_SRC = "/additional-work-texture.webp";

export default function Home() {
  // The hero's halftone is a CSS background, so the browser would only find
  // it once the stylesheet loads — fetch it up front instead.
  preload(TEXTURE_SRC, { as: "image", fetchPriority: "high" });

  return (
    <main id="home">
      {/* ---------- Hero ---------- */}
      {/* Flush to the rails at lg (no side padding), 42px under the fixed
          top band. Below lg it runs full bleed — no side inset.
          scroll-mt = the header's height, so the nav's "/#hero" lands where
          a plain "/" load does. Painted white: below lg the page's base is
          the footer's ink, and the board fades in over this, not over
          that. */}
      <section
        id="hero"
        aria-label="Introduction"
        data-reveal="load"
        data-track-hero
        className="mx-auto scroll-mt-[52px] bg-white lg:w-[min(1376px,calc(100%-4rem))] lg:scroll-mt-0 lg:px-0 lg:pt-[42px]"
      >
        <HomepageHero />
      </section>

      <BandGap />

      {/* ---------- 01 About ---------- */}
      {/* Figma 1173:44931 — on Recent work's padding and the 60px title gap
          the other sections use. */}
      <Band fill={bandFill("var(--bg)")}>
        <section
          id="about"
          aria-labelledby="about-title"
          data-track-section="about"
          className={`${SHELL} sec relative py-12 md:pb-[60px] md:pt-10 lg:pb-[100px]`}
        >
          <SectionRail dots={3} flush reveal />
          <SectionNumber number="01" label="About" reveal />
          <div className="min-w-0">
            <h2
              id="about-title"
              data-reveal="open"
              className="t-section-title rv-rise"
              style={{ ...TITLE_REVEAL, marginBottom: 60 }}
            >
              About
            </h2>
            <About intro={about} companies={roles.map((r) => r.company)} />
          </div>
        </section>
      </Band>

      <BandGap />

      {/* ---------- 02 Recent work ---------- */}
      <Band fill={bandFill("var(--bg)")}>
        <section
          id="work"
          aria-labelledby="work-title"
          data-track-section="recent-work"
          className={`${SHELL} sec relative py-12 md:pb-[60px] md:pt-10 lg:pb-[100px]`}
        >
          <SectionRail dots={3} flush reveal />
          <SectionNumber number="02" label="Recent work" reveal />
          <div className="min-w-0">
            <h2
              id="work-title"
              data-reveal="open"
              className="t-section-title rv-rise"
              style={{ ...TITLE_REVEAL, marginBottom: 32 }}
            >
              Recent work
            </h2>
            <RecentWork projects={projects} />
          </div>
        </section>
      </Band>

      <BandGap />

      {/* ---------- 03 Additional work ---------- */}
      <Band fill={bandFill("var(--bg)")}>
        <section
          id="additional-work"
          aria-labelledby="additional-work-title"
          // 80px under the last line: Figma's 20px frame padding plus the
          // ~60px the list stops short of its 538px frame (263:276081).
          className={`${SHELL} sec relative py-12 md:py-[50px] lg:pb-20 lg:pt-10`}
        >
          <SectionRail dots={3} flush reveal />
          <SectionNumber number="03" label="A little bit more" reveal />
          <div className="min-w-0">
            <p data-reveal="open" className="t-section-title rv-rise" style={{ ...TITLE_REVEAL, marginBottom: 60 }}>
              A little bit more
            </p>
            <AdditionalWork intro={additionalWorkIntro} items={additionalWork} />
          </div>
        </section>
      </Band>

      <BandGap />

      {/* ---------- 04 My personal reference library ---------- */}
      <Band fill={GRAPH_PAPER}>
        <section
          id="interests"
          aria-labelledby="library-title"
          data-track-section="reference-library"
          className={`${SHELL} sec relative py-12 md:pb-[60px] md:pt-10 lg:pb-[100px]`}
        >
          <SectionRail dots={3} flush reveal />
          <SectionNumber number="04" label="Reference library" reveal />
          {/* The intro and the gallery are separate triggers; when they
              arrive together the gallery follows 250ms behind. */}
          <div className="min-w-0" data-reveal-group style={rvGroup(250)}>
            {/* Figma 1173:80879 — the section title as every other
                section's label, the intro 20px Bold underneath it. Phones
                keep their 18px heading over 14/22 copy (see .lib-title in
                globals.css). */}
            {/* Motion: the title is section furniture like every other
                section's; the intro fades in (500ms, quiet) and the library
                panel softly appears like every card (see ReferenceLibrary). */}
            <div data-reveal="view" className="lib-head">
              <h2
                id="library-title"
                data-reveal="open"
                className="t-section-title lib-title rv-rise"
                style={TITLE_REVEAL}
              >
                My personal reference library
              </h2>
              <p className="lib-copy rv-fade" style={rv(0, { dur: 500, ease: "quiet" })}>
                A collection of images, objects, and environments that continue to shape my taste
                and influence how I approach design.
              </p>
            </div>
            <div className="mt-8">
              <ReferenceLibrary />
            </div>
          </div>
        </section>
      </Band>

      <BandGap />

      {/* ---------- 05 Career history + Skills ---------- */}
      <Band fill={bandFill("var(--bg)")}>
        <section
          id="experience"
          aria-labelledby="experience-title"
          data-track-section="experience"
          className={`${SHELL} sec relative py-12 md:py-[50px] lg:py-[100px]`}
        >
          <SectionRail dots={3} flush reveal />
          <SectionNumber number="05" label="Where I’ve been" reveal />
          <div className="min-w-0">
            <p data-reveal="open" className="t-section-title rv-rise" style={{ ...TITLE_REVEAL, marginBottom: 60 }}>
              Where I’ve been
            </p>
            <CareerHistory roles={roles} skills={skills} work={[...projects, ...additionalWork]} />
          </div>
        </section>
      </Band>

      <BandGap />

      {/* ---------- 06 Contact ---------- */}
      {/* Figma 1173:71396 (Portfolio-2026) — the reference library's graph
          paper, all type in the accent: the section's own title, the 40px
          call to action, the contact line, and the credit in mono at the
          lower right. Same grid as every numbered section (hidden rail
          column, "06" 64px in, the lockup after it); below lg the title
          folds into the "06" label, as elsewhere. */}
      <footer id="contact" data-track-section="contact" className="paper-grain relative" style={GRAPH_PAPER}>
        {/* Motion: restrained — no mask, no movement. It starts as soon as
            the lockup is on screen: the title and call to action fade in
            almost at once, so the CTA is readable straight away; the
            contact line follows. */}
        <div className={`${SHELL} pt-12 md:pt-[50px] lg:pt-10`}>
          <div data-reveal="view" data-reveal-quiet className="sec relative">
            <SectionRail dots={2} flush className="invisible" />
            <SectionNumber number="06" label="We should probably chat, right?" />
            <div className="min-w-0">
              <p
                className="t-section-title rv-fade"
                style={{ ...rv(60, { dur: 400, ease: "quiet" }), marginBottom: 13 }}
              >
                We should probably chat, right?
              </p>
              <h2 className="footer-cta rv-fade" style={rv(60, { dur: 400, ease: "quiet" })}>
                <Link href="/contact" className="transition-opacity hover:opacity-75">
                  <span className="md:hidden">Get in touch →</span>
                  <span className="hidden md:inline">Get in touch to learn more about my work →</span>
                </Link>
              </h2>
              <p
                className="rv-fade mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[16px] font-semibold leading-6 text-accent"
                style={rv(180, { dur: 400, ease: "quiet" })}
              >
                <a
                  href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="transition-opacity hover:opacity-75"
                >
                  {contact.phone}
                </a>
                <span aria-hidden className="text-[12px] font-normal leading-[18px]">
                  |
                </span>
                <a
                  href={contact.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-opacity hover:opacity-75"
                >
                  Resume
                </a>
                <span aria-hidden className="text-[12px] font-normal leading-[18px]">
                  |
                </span>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-opacity hover:opacity-75"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
          {/* 16px under the contact line, 30px in from the column's right
              edge (centered on phones), 34px above the band's end. */}
          <p className="footer-credit mt-6 pb-6 text-center sm:text-right lg:mt-4 lg:pb-[34px] lg:pr-[30px]">
            Built using Claude Code
          </p>
        </div>
      </footer>

      {/* The fixed bottom band (PerimeterFrame) covers the page's last
          32px at lg; this keeps the footer clear of it, as in the Figma.
          Below lg there's no bottom band, so no gap. */}
      <div aria-hidden className="hidden h-8 lg:block" />

      <RevealObserver />
    </main>
  );
}
