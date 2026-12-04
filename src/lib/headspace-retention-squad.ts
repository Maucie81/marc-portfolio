/**
 * Headspace Retention Squad — case-study content.
 *
 * One umbrella case study for the three bets the Retention Squad placed in
 * 2021, laid out as the Portfolio 2026 Figma has it ("Headspace Case
 * Study", 1186:161827): the cover with the overview as its intro, one
 * panel per project (its number, title, scene-setter and context, the
 * prototype in its phone, and the highlights beside it), then Learnings and
 * the closing.
 *
 * Copy is from "Headspace Retention Squad - case study draft.pdf"
 * (docs/retention-squad), as written; the Learnings are from the Figma
 * page, with their quotes set curly and "Monthly to annual" cased as the
 * chapter is. Comma lists in the particulars are split one item per line,
 * as on UMD.
 *
 * As on UMD, the cover sets `company` over `title`. The project is
 * "Retention squad mobile experimentation" in sentence case, per direct request;
 * the team itself ("the Retention Squad") keeps its capitals in the copy.
 */

const OVERVIEW = [
  "In early 2021, growth in Headspace's subscriber base had stalled. Leadership responded with Project Moonshot: three small, fully dedicated teams, each owning a single metric and racing a hard deadline at the end of May. I was lead designer on the Retention Squad, the team that owned churn.",
  "Over five months we placed three bets on why members stay. The first caught people at the moment they cancel. The second moved monthly members onto annual plans before they could drift away. The third explored whether community could give people a reason to keep practicing. Two shipped. The third shaped where the product went next.",
];

export const meta = {
  title: "Retention squad mobile experimentation",
  subtitle: "Over five months we placed three bets on why members stay.",
  company: "Headspace",
  years: "2021",
  // The outlined opening's title, one line each (uppercased by CSS).
  heroLines: ["Retention squad", "mobile experimentation"],
  // Phones: small enough that "experimentation" fits the column.
  heroFitMobile: 0.12,
  // The cover's copy: the whole overview, in place of the subtitle.
  intro: OVERVIEW,
};

export const sidebar = {
  groups: [
    { label: "Role", items: ["Lead product designer, Retention Squad"] },
    { label: "Timeline", items: ["February to May 2021"] },
    {
      label: "Audience",
      items: ["Headspace consumer subscribers: people deciding whether to stay, upgrade, or leave"],
    },
    { label: "Platforms", items: ["iOS, Android, web"] },
  ],
  highlightsLabel: "Projects",
  highlights: ["Retention flow", "Monthly to annual", "Social support (exploration)"],
};

/** A prototype walkthrough from scripts/walkthrough-recorder: the video
 * (walkthrough.webm) and its first frame (walkthrough-poster.webp) in `dir`,
 * and what it shows, for screen readers. */
export type Walkthrough = { dir: string; label: string };

/** What sits beside a chapter's copy: a walkthrough video in its phone, or
 * an empty phone-shaped box until the video exists. */
export type Visual = Walkthrough | "placeholder";

export type Chapter = {
  number: string;
  title: string;
  /** The bet, in bold, over its context. */
  sceneSetter: string;
  context: string;
  highlights: string[];
  visual: Visual;
};

export const chapters: Chapter[] = [
  {
    number: "01",
    title: "Retention flow",
    sceneSetter:
      "The first bet: if someone is on their way out, the cancellation flow is the last real conversation we get to have with them.",
    context:
      "Support data showed that the most common reasons people left were not realizing the subscription would renew, finding it too expensive, and not using it enough. Read together, “too expensive” usually meant too expensive for how little someone was getting out of it. The existing cancellation path responded to none of that.",
    highlights: [
      "Shipped in about five weeks",
      "A one-week iOS experiment showed a ~10.6% directional lift in retention over control, and the flow rolled out worldwide",
    ],
    visual: {
      dir: "/headspace/retention-flow",
      label:
        "Headspace retention flow prototype walkthrough: choosing why you're cancelling, the 10% offer, Are you sure?, the goodbye screen, then going back to keep the subscription and unlock the offer",
    },
  },
  {
    number: "02",
    title: "Monthly to annual",
    sceneSetter:
      "The second bet: most monthly members who leave do it in the first few months, often before the habit has had time to form. Give them a year instead of a month.",
    context:
      "Monthly members told us a month wasn't enough time to build a meditation practice, and the data agreed: most monthly churn happened early. An annual plan gave members more time to find their footing, and it saved anyone planning to stay a year about $85.",
    highlights: [
      "Tested 4 entry points and multiple copy directions with 60 participants",
      "Launched on Android May 11 and iOS May 18, 2021, and met its renewal-lift goal",
    ],
    visual: {
      dir: "/headspace/monthly-to-annual",
      label:
        "Headspace monthly to annual prototype walkthrough of three experiments: switching to annual from Settings and Subscription details; a Switch to annual card at the bottom of Today; and the annual membership card on Today with its upsell. Each ends on the confirmation, and the Today tab moves on to the next experiment",
    },
  },
  {
    number: "03",
    title: "Social support & accountability",
    sceneSetter:
      "The third bet looked further out: people rarely quit something they do with others. Could community become a reason to keep practicing?",
    context:
      "Loneliness was one of the top problems Headspace members reported, and members had asked for community for years. The existing social features, especially Buddies, weren't giving people the support they needed. Meanwhile, members who joined group meditations or read member stories engaged noticeably more afterward.",
    highlights: [
      "Defined a direction for connecting members to each other, grounded in signals from existing group meditation and member stories",
    ],
    visual: {
      dir: "/headspace/social-support",
      label:
        "Headspace social support prototype walkthrough: the Buddies profile and the Anxiety Reduction support group, inviting three buddies to meditate together, a buddy getting the invitation on their lock screen, the group chat, choosing a group session on managing anxiety, playing it together, and the Well done screen",
    },
  },
];

/** A run of a learning's text: plain, or set in italics. */
export type Run = string | { em: string };

/** A learning: its bold lead line and the paragraph under it. */
export type Learning = { lead: string; text: Run[] };

export const learnings = {
  number: "04",
  title: "Learnings",
  items: [
    {
      lead: "“Too expensive” rarely meant too expensive.",
      text: [
        "Price was the most common reason people gave for leaving. But read alongside “I don't use it enough,” it usually meant ",
        { em: "not worth it for how I'm using it" },
        ". That changed the design. A discount alone wasn't the answer, so the flow paired the offer with a reminder of what members would be giving up.",
      ],
    },
    {
      lead: "The cancel screen is the last chance, not the best one.",
      text: [
        "The retention flow worked, but it caught people at the door. Most monthly churn happened in the first few months, long before anyone opened Settings to cancel. Monthly to annual was our answer to that: reach members while the habit was still forming, not after they'd decided to go.",
      ],
    },
    {
      lead: "The most visible option isn't the most effective one.",
      text: [
        "In testing, the toast notification was the easiest entry point to notice, and almost everyone said they'd dismiss it without reading. The inline card was quieter but felt like part of the experience. How we talked about the offer mattered just as much: a dollar amount was clear, while a percentage confused people.",
      ],
    },
    {
      lead: "Ship on a signal, then keep learning.",
      text: [
        "Our first experiment didn't reach statistical significance. The lift was real but the volume was too small to prove it. Waiting for certainty would have cost the whole window Moonshot gave us, so we shipped, kept measuring, and set up the next tests. Each bet also built on the last: Monthly to annual reused the retention flow's foundation, which is a big part of why it shipped so quickly.",
      ],
    },
  ] satisfies Learning[],
};
