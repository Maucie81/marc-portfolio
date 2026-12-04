import type { Metadata } from "next";
import { Fragment } from "react";
import HorizontalTrack from "@/components/case-study/HorizontalTrack";
import CaseStudyClosing from "@/components/case-study/CaseStudyClosing";
import ReadingMotion from "@/components/case-study/ReadingMotion";
import {
  BottomRule,
  CoverBlock,
  IntroStackBlock,
  RailDots,
} from "@/components/case-study/CaseStudyPage";
import { closingLinksFor } from "@/lib/case-studies";
import { chapters, meta, overview, sidebar } from "@/lib/headspace-retention-squad";
import { ChapterOpening, StackBlock } from "./blocks";

export const metadata: Metadata = {
  title: `${meta.company} | ${meta.title} — Marc Favro`,
  description: meta.subtitle,
};

// Headspace Unified Main Door's composition (headspace-umd/page.tsx), once
// for the squad and once per project: the shared cover and its
// particulars, an overview, then each chapter's opening, its Context and
// the rest of its story, and the closing. The fixed top bar comes from
// PersistentHeader via CASE_STUDY_TITLES.

const CLOSING_LINKS = closingLinksFor("headspace-retention-squad");

export default function HeadspaceRetentionSquadPage() {
  return (
    <ReadingMotion>
      <main className="bg-bg">
        <BottomRule />

        <HorizontalTrack fade={false}>
          <RailDots />
          <CoverBlock meta={meta} sidebar={sidebar} />
          <IntroStackBlock heading="Overview" body={overview} />
          {chapters.map((chapter) => (
            <Fragment key={chapter.number}>
              <ChapterOpening chapter={chapter} />
              {chapter.stacks.map((stack) => (
                <StackBlock key={stack.parts[0].heading} stack={stack} />
              ))}
            </Fragment>
          ))}
          <CaseStudyClosing links={CLOSING_LINKS} />
        </HorizontalTrack>
      </main>
    </ReadingMotion>
  );
}
