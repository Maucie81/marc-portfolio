import type { Metadata } from "next";
import HorizontalTrack from "@/components/case-study/HorizontalTrack";
import CaseStudyClosing from "@/components/case-study/CaseStudyClosing";
import LazyVideo from "@/components/case-study/LazyVideo";
import PhoneFrame, { PHONE_ASPECT } from "@/components/case-study/PhoneFrame";
import ReadingMotion from "@/components/case-study/ReadingMotion";
import {
  BottomRule,
  CoverBlock,
  IntroStackBlock,
  RailDots,
} from "@/components/case-study/CaseStudyPage";
import { closingLinksFor } from "@/lib/case-studies";
import { READING, reading, rvGroup } from "@/lib/motion";
import { context, meta, sidebar } from "@/lib/headspace-retention-flow";

export const metadata: Metadata = {
  title: `${meta.company} | ${meta.title} — Marc Favro`,
  description: meta.subtitle,
};

// Same composition as Headspace Unified Main Door (headspace-umd/page.tsx):
// the shared cover, one Context stack, the walkthrough, then the closing. The
// fixed top bar comes from PersistentHeader via CASE_STUDY_TITLES.

const CLOSING_LINKS = closingLinksFor("headspace-retention-flow");

/** The phone is as tall as every other case study's media row (609px ×
 * --cs-media-scale, so it shrinks with them on short windows); its width
 * follows the device's own shape. */
const PHONE_W = `calc(609px * ${PHONE_ASPECT} * var(--cs-media-scale, 1))`;

/* Case-study motion (READING), set directly as on UMD: the phone settles
   like section media. */
const MEDIA_REVEAL = { "data-reveal": "view" as const, ...reading("visual") };

const DIR = "/headspace/retention-flow";

/** A recording of the Figma prototype being tapped through, playing on a
 * loop in a current iPhone: UMD's walkthrough slot. The video is the
 * phone's screen (made by the walkthrough recorder from PhonePrototype —
 * see scripts/walkthrough-recorder/projects/headspace-retention-flow.mjs);
 * the frame draws the device and status bar over it. Until the video
 * arrives, its first frame stands in. Phones: centered in the column at a
 * phone-like width. */
function WalkthroughBlock() {
  return (
    <div className="cs-block" style={{ ["--w" as string]: PHONE_W }}>
      <div
        data-reveal-group=""
        className="mx-auto max-w-[22rem] sideways:max-w-none"
        style={rvGroup(READING.stagger)}
      >
        <PhoneFrame reveal={MEDIA_REVEAL} className="w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${DIR}/walkthrough-poster.webp`} alt="" aria-hidden className="absolute inset-0 size-full" />
          <LazyVideo
            src={`${DIR}/walkthrough.webm`}
            label="Headspace retention flow prototype walkthrough: from the Today tab to cancelling, the 10% offer, Are you sure?, the goodbye screen, and accepting the offer"
            className="absolute inset-0 size-full object-cover"
          />
        </PhoneFrame>
      </div>
    </div>
  );
}

export default function HeadspaceRetentionFlowPage() {
  return (
    <ReadingMotion>
      <main className="bg-bg">
        <BottomRule />

        <HorizontalTrack fade={false}>
          <RailDots />
          <CoverBlock meta={meta} sidebar={sidebar} />
          <IntroStackBlock heading="Context" body={context} />
          <WalkthroughBlock />
          <CaseStudyClosing links={CLOSING_LINKS} />
        </HorizontalTrack>
      </main>
    </ReadingMotion>
  );
}
