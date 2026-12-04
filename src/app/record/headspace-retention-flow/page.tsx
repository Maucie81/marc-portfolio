import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhoneFrame from "@/components/case-study/PhoneFrame";
import PhonePrototype from "@/components/case-study/PhonePrototype";
import { prototype } from "@/lib/headspace-retention-flow";

export const metadata: Metadata = {
  title: "Retention flow prototype (recording)",
  robots: { index: false, follow: false },
};

/**
 * What the walkthrough recorder films for the Headspace retention flow
 * video (scripts/walkthrough-recorder/projects/headspace-retention-flow.mjs):
 * the Figma prototype, rebuilt in PhonePrototype, filling a 393 × 852
 * window exactly — the phone's screen, without the frame or its status bar
 * glyphs, which the case study draws over the video. Dev server only.
 */
export default function RecordHeadspaceRetentionFlow() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="fixed inset-0 z-[2147483000] overflow-hidden bg-white">
      {/* Next's dev-tools badge would be filmed. */}
      <style>{"nextjs-portal{display:none!important}"}</style>
      {/* The frame is 419pt wide with a 13pt bezel: offset so its screen
          sits on the window, 1 CSS px per point. */}
      <PhoneFrame statusBar={false} className="absolute! left-[-13px] top-[-13px] w-[419px]">
        <PhonePrototype prototype={prototype} />
      </PhoneFrame>
    </div>
  );
}
