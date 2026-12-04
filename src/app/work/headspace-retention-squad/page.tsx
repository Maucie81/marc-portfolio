import type { Metadata } from "next";
import HorizontalTrack from "@/components/case-study/HorizontalTrack";
import CaseStudyClosing from "@/components/case-study/CaseStudyClosing";
import ReadingMotion from "@/components/case-study/ReadingMotion";
import { BottomRule, CoverBlock, RailDots } from "@/components/case-study/CaseStudyPage";
import { closingLinksFor } from "@/lib/case-studies";
import { chapters, learnings, meta, sidebar } from "@/lib/headspace-retention-squad";
import { ChapterBlock, LearningsBlock } from "./blocks";

export const metadata: Metadata = {
  title: `${meta.company} | ${meta.title} — Marc Favro`,
  description: meta.subtitle,
};

// The Portfolio 2026 Figma's "Headspace Case Study" (1186:161827): the
// shared cover with the overview as its intro, one panel per project,
// Learnings, then the closing. The fixed top bar comes from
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
          {chapters.map((chapter) => (
            <ChapterBlock key={chapter.number} chapter={chapter} />
          ))}
          <LearningsBlock {...learnings} />
          <CaseStudyClosing links={CLOSING_LINKS} />
        </HorizontalTrack>
      </main>
    </ReadingMotion>
  );
}
