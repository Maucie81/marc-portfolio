/**
 * Headspace Retention Squad — case-study content.
 *
 * One umbrella case study for the three bets the Retention Squad placed in
 * 2021: the cover and its particulars, an overview, then three chapters
 * (Retention flow, Monthly to annual, Social support & accountability).
 * Each chapter opens with an italic scene-setter beside its own
 * particulars, then the Context pattern from Headspace Unified Main Door.
 *
 * Copy is from "Headspace Retention Squad - case study draft.pdf"
 * (docs/retention-squad), as written. The draft's "Before publishing" note
 * and source list are notes to the author, not page copy. Comma lists in
 * the particulars are split one item per line, as on UMD.
 *
 * As on UMD, the cover sets `company` over `title`; "Retention Squad" is
 * the team's name, so it keeps its capitals.
 */

export const meta = {
  title: "Retention Squad",
  subtitle: "Over five months we placed three bets on why members stay.",
  company: "Headspace",
  years: "2021",
  // The outlined opening's title, one line each (uppercased by CSS).
  heroLines: ["Retention", "Squad"],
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

export const overview = [
  "In early 2021, growth in Headspace's subscriber base had stalled. Leadership responded with Project Moonshot: three small, fully dedicated teams, each owning a single metric and racing a hard deadline at the end of May. I was lead designer on the Retention Squad, the team that owned churn.",
  "Over five months we placed three bets on why members stay. The first caught people at the moment they cancel. The second moved monthly members onto annual plans before they could drift away. The third explored whether community could give people a reason to keep practicing. Two shipped. The third shaped where the product went next.",
];

/** A bulleted point: an optional bold lead ("Tell us why you're leaving")
 * and its text. */
export type Point = { lead?: string; text: string };

/** One heading and what's under it: paragraphs, points, or both. */
export type Part = { heading: string; body?: string[]; points?: Point[] };

/** A prototype walkthrough from scripts/walkthrough-recorder: the video
 * (walkthrough.webm) and its first frame (walkthrough-poster.webp) in `dir`,
 * and what it shows, for screen readers. */
export type Walkthrough = { dir: string; label: string };

/** What sits beside a stack: a walkthrough video in its phone, or an empty
 * media box until the visual exists. */
export type Visual = Walkthrough | "placeholder";

/** A copy stack on the track: one or more parts, and maybe a visual. */
export type Stack = { parts: Part[]; visual?: Visual };

export type Chapter = {
  number: string;
  status: string;
  title: string;
  sceneSetter: string;
  particulars: { label: string; items: string[] }[];
  stacks: Stack[];
};

export const chapters: Chapter[] = [
  {
    number: "01",
    status: "Shipped",
    title: "Retention flow",
    sceneSetter:
      "The first bet: if someone is on their way out, the cancellation flow is the last real conversation we get to have with them.",
    particulars: [
      { label: "Role", items: ["Lead product designer, owning the experience across iOS, Android and web"] },
      { label: "Timeline", items: ["February to March 2021"] },
      {
        label: "Areas of influence",
        items: [
          "Flow and interaction design",
          "Cancel-reason branching",
          "The save offer",
          "Lottie animation moments",
          "Experiment variants",
          "Engineering handoff and QA",
        ],
      },
      {
        label: "Highlights",
        items: [
          "Shipped in about five weeks",
          "A one-week iOS experiment showed a ~10.6% directional lift in retention over control, and the flow rolled out worldwide",
        ],
      },
    ],
    stacks: [
      {
        parts: [
          {
            heading: "Context",
            body: [
              "Support data showed that the most common reasons people left were not realizing the subscription would renew, finding it too expensive, and not using it enough. Read together, “too expensive” usually meant too expensive for how little someone was getting out of it. The existing cancellation path responded to none of that.",
            ],
          },
        ],
      },
      {
        parts: [
          {
            heading: "What I designed",
            points: [
              { lead: "Tell us why you're leaving", text: "A short reason picker that routes people down different paths." },
              {
                lead: "A save offer for price",
                text: "Choosing “too expensive” opens a full-screen 10% offer. Accepting leads to “Welcome back to Headspace Plus” instead of an exit.",
              },
              {
                lead: "A reminder of value",
                text: "Everyone else sees a short looping carousel of what they'd lose, plus a note that the Basics stay free.",
              },
              {
                lead: "A respectful goodbye",
                text: "“We'll miss you” gives clear, platform-specific cancellation steps, with no dead ends.",
              },
            ],
          },
        ],
        visual: {
          dir: "/headspace/retention-flow",
          label:
            "Headspace retention flow prototype walkthrough: choosing why you're cancelling, the 10% offer, Are you sure?, the goodbye screen, then going back to keep the subscription and unlock the offer",
        },
      },
      {
        parts: [
          {
            heading: "Outcome",
            body: [
              "The iOS experiment showed a ~10.6% improvement in retention over control after one week. Volume was too low for statistical significance, but the signal was strong enough to ship worldwide, and it led to follow-on tests on discount depth and on proactive renewal offers.",
            ],
          },
        ],
      },
    ],
  },
  {
    number: "02",
    status: "Shipped",
    title: "Monthly to annual",
    sceneSetter:
      "The second bet: most monthly members who leave do it in the first few months, often before the habit has had time to form. Give them a year instead of a month.",
    particulars: [
      { label: "Role", items: ["Lead product designer"] },
      { label: "Timeline", items: ["March to May 2021"] },
      {
        label: "Areas of influence",
        items: [
          "Entry-point exploration",
          "Copy direction",
          "Unmoderated user testing and synthesis",
          "Upsell and confirmation design",
          "Animation direction",
        ],
      },
      {
        label: "Highlights",
        items: [
          "Tested 4 entry points and multiple copy directions with 60 participants",
          "Launched on Android May 11 and iOS May 18, 2021, and met its renewal-lift goal",
        ],
      },
    ],
    stacks: [
      {
        parts: [
          {
            heading: "Context",
            body: [
              "Monthly members told us a month wasn't enough time to build a meditation practice, and the data agreed: most monthly churn happened early. An annual plan gave members more time to find their footing, and it saved anyone planning to stay a year about $85.",
            ],
          },
        ],
      },
      {
        parts: [
          {
            heading: "Process",
            points: [
              {
                lead: "Where should the offer live?",
                text: "We tested four entry points with 45 participants: a top-nav button, a profile promo, an inline card in the Today tab's Dynamic Playlist, and a toast notification.",
              },
              {
                lead: "How should it sound?",
                text: "We tested monetary, statistical and personal-growth copy with 15 participants.",
              },
              {
                text: "I synthesized every session into a single view of discoverability and comprehension, so the team could weigh the reactions, not just pick a winner.",
              },
            ],
          },
        ],
        visual: "placeholder",
      },
      {
        parts: [
          {
            heading: "What we learned",
            points: [
              { text: "Showing the discount as a percentage confused people. A dollar figure was clearer." },
              { text: "The toast was the most noticeable option, but nearly everyone said they would dismiss it without reading." },
              { text: "People expected the nav button to open messages, not an offer." },
              { text: "Several directions created product decisions well beyond the project's scope." },
            ],
          },
        ],
      },
      {
        parts: [
          {
            heading: "What we shipped",
            body: [
              "An inline card placed just after the member's morning content, where it reads as a pause in the scroll rather than an ad. The copy frames a year of Headspace as more space and time for your goals, with the $85 savings as a bonus. A day-to-night animation carries the idea of time passing, and on the upsell and confirmation screens the Headspace dot finds its balance, then crosses the finish line. We shipped in two parts: first the ability to switch plans from Settings, built on the retention flow's foundations, then the Today tab entry point.",
            ],
          },
        ],
        visual: {
          dir: "/headspace/monthly-to-annual",
          label:
            "Headspace monthly to annual prototype walkthrough of three experiments: switching to annual from Settings and Subscription details; a Switch to annual card at the bottom of Today; and the annual membership card on Today with its upsell. Each ends on the confirmation, and the Today tab moves on to the next experiment",
        },
      },
    ],
  },
  {
    number: "03",
    status: "Exploration",
    title: "Social support & accountability",
    sceneSetter:
      "The third bet looked further out: people rarely quit something they do with others. Could community become a reason to keep practicing?",
    particulars: [
      { label: "Role", items: ["Design owner (Buddies 3.0)"] },
      { label: "Timeline", items: ["March to May 2021"] },
      {
        label: "Areas of influence",
        items: ["Competitive analysis", "Problem framing", "A vision for social features", "Buddies redesign concepts"],
      },
      {
        label: "Highlights",
        items: [
          "Defined a direction for connecting members to each other, grounded in signals from existing group meditation and member stories",
        ],
      },
    ],
    stacks: [
      {
        parts: [
          {
            heading: "Context",
            body: [
              "Loneliness was one of the top problems Headspace members reported, and members had asked for community for years. The existing social features, especially Buddies, weren't giving people the support they needed. Meanwhile, members who joined group meditations or read member stories engaged noticeably more afterward.",
            ],
          },
          {
            heading: "The member we designed for",
            body: [
              "Someone new to mindfulness who feels isolated, wants to connect with people on the same path, and suspects they're doing it wrong because they've never done it before.",
            ],
          },
        ],
      },
      {
        parts: [
          {
            heading: "Process",
            points: [
              {
                text: "Ran a team brainstorm that narrowed a loyalty-and-rewards investigation down to two directions: live events and community.",
              },
              {
                text: "Led the competitive analysis of Insight Timer, Shine and The Big Quiet, and studied how teachers ran Headspace's live sessions.",
              },
              {
                text: "Audited Headspace's existing social features (Buddies, Community Stories and Group Meditation) to find what to build on rather than replace.",
              },
            ],
          },
        ],
        visual: "placeholder",
      },
      {
        parts: [
          {
            heading: "What I explored",
            points: [
              {
                lead: "A rebuilt Buddies experience",
                text: "Simpler invites, clearer notifications, and every state from empty to expired link.",
              },
              {
                lead: "Meditate with your buddies",
                text: "Invite friends into a shared session, where everyone plays the same content on their own device.",
              },
              { lead: "Encouragement", text: "Short messages of support that show up in a buddy's daily playlist." },
              {
                lead: "Reflection",
                text: "Monthly check-ins on how members experienced stress, shared at their own discretion.",
              },
            ],
          },
        ],
        visual: "placeholder",
      },
      {
        parts: [
          {
            heading: "Outcome",
            body: [
              "These concepts were exploratory and didn't ship as designed. They gave the team a shared picture of what community could look like at Headspace and a clear set of next steps to test.",
            ],
          },
        ],
      },
    ],
  },
];
