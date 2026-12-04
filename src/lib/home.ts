/**
 * Homepage content. Copy follows the approved homepage Figma (Portfolio-
 * Playground 215:205616); facts, routes and destinations are the live
 * site's.
 */

export type Project = {
  company: string;
  title: string;
  /** Figma breaks the description at a fixed point on desktop; below lg the
   * lines run together and wrap freely. */
  description: string[];
  href: string | null;
  /** The device mockup, exported from the Figma card (bezel and screen
   * baked in). `box` is where it sits in the 714 × 412 grid panel. */
  mockup: {
    src: string;
    alt: string;
    width: number;
    height: number;
    box: { x: number; y: number; w: number; h: number };
  };
  /** Which side the mockup sits on at desktop — the cards alternate. */
  media: "right" | "left";
  /** "center": the whole lockup (copy, meta data, CTA) centers on the
   * panel. "hold": the copy stays where the old centered lockup had it and
   * the meta data and CTA hang below (Headspace, on request 2026-12-03). */
  copyAlign: "center" | "hold";
  /** Project-specific production metadata, under the description. */
  skills: string[];
  /** Shorter name for its link under the company in Career history, when
   * the title is too long for that column. */
  careerLabel?: string;
};

export const projects: Project[] = [
  {
    company: "Yahoo",
    title: "Partner portal",
    description: [
      "Helping 8,700+ media partners understand",
      "how their content performs on Yahoo.",
    ],
    href: "/work/yahoo-partner-portal",
    mockup: {
      src: "/yahoo/home-mockup.webp",
      alt: "The Yahoo Partner Portal analytics overview dashboard on a tablet",
      width: 1680,
      height: 1074,
      box: { x: 77, y: 28, w: 559.64, h: 358 },
    },
    media: "right",
    copyAlign: "center",
    skills: [
      "Publisher tooling",
      "Data visualization",
      "User research",
      "AI prototyping",
    ],
  },
  {
    company: "Headspace",
    title: "Admin portal research & proposal",
    description: [
      "Reframing the enterprise admin experience",
      "after Headspace and Ginger merged.",
    ],
    href: "/work/headspace-admin-portal",
    careerLabel: "Admin portal research",
    mockup: {
      src: "/headspace/admin-portal/home-mockup.webp",
      alt: "Headspace Admin Portal research on a tablet: the admin journey map, survey stats, Kano priorities by company size and the redesigned portal home",
      width: 1680,
      height: 1076,
      box: { x: 77, y: 28, w: 558.11, h: 357.28 },
    },
    media: "left",
    copyAlign: "hold",
    skills: [
      "B2B platform",
      "Information architecture",
      "User research",
      "Roadmap prioritization",
    ],
  },
  {
    company: "Airbnb",
    title: "Account creation & onboarding",
    description: [
      "A better way for professional hotel partners",
      "to join Airbnb.",
    ],
    href: "/work/airbnb-hotels",
    careerLabel: "Account creation",
    mockup: {
      src: "/airbnb/home-mockup.webp",
      alt: "The Airbnb hotel partner signup welcome screen with a Get started button, on a tablet",
      width: 1680,
      height: 1075,
      box: { x: 78, y: 28, w: 557.67, h: 357 },
    },
    media: "right",
    copyAlign: "center",
    skills: [
      "Onboarding design",
      "Partner workflows",
      "User research",
      "B2B partnerships",
    ],
  },
];

export type SmallProject = {
  company: string;
  title: string;
  /** Desktop line breaks, as in the Figma; free wrapping below lg. */
  description: string[];
  href: string | null;
  /** Not viewable yet: the title reads "— Coming soon" instead of carrying
   * the arrow, and the entry isn't a link. */
  comingSoon?: boolean;
  /** The coming-soon page's breadcrumb for this project, when it differs
   * from "company | title". */
  crumb?: string;
  /** Shorter name for its link under the company in Career history, when
   * the title is too long for that column. */
  careerLabel?: string;
};

export const additionalWorkIntro = [
  "Projects that didn’t warrant a full case study,",
  "but that I had fun doing.",
];

/** How many Additional work rows show before the More fold (through "SOS
 * meditation guide"); the rest open from it (Figma 1183:101079). */
export const additionalWorkShown = 3;

export const additionalWork: SmallProject[] = [
  {
    company: "Headspace",
    title: "Unified main door",
    description: [
      "The cross-functional initiative that gave Headspace and Ginger's",
      "separately-built products one shared front door — eligibility",
      "and enrollment unified into a single flow for the first time.",
    ],
    href: "/work/headspace-umd",
    careerLabel: "Unified main door",
  },
  {
    company: "Headspace",
    title: "Retention squad experimentation",
    // From the case study's overview (Retention Squad draft PDF).
    description: [
      "Three bets on why members stay: catching people at the moment they",
      "cancel, moving monthly members onto annual plans, and exploring",
      "whether community could keep people practicing. Two shipped.",
    ],
    href: "/work/headspace-retention-squad",
    careerLabel: "Retention squad experimentation",
  },
  {
    company: "Yahoo",
    title: "Data visualization at scale",
    description: [
      // Rebroken 2026-12-03: the Figma's second line is wider than the
      // 475px measure and wrapped into a stray "shared CMS" line.
      "The charting and data visualization system built for the Partner Portal,",
      "along with the shared visualization framework it runs on — built on",
      "a shared CMS foundation used across the platform.",
    ],
    href: null,
    comingSoon: true,
  },
  // Added 2026-12-03 as coming soon. The descriptions are placeholder
  // lorem ipsum until the real copy is written.
  {
    company: "Headspace",
    title: "SOS meditation guide",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do",
      "eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    ],
    href: null,
    comingSoon: true,
  },
  {
    company: "Headspace",
    title: "Community stories",
    description: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      "nisi ut aliquip ex ea commodo consequat.",
    ],
    href: null,
    comingSoon: true,
  },
  {
    company: "HotelTonight",
    title: "App redesign",
    description: [
      "Duis aute irure dolor in reprehenderit in voluptate velit esse",
      "cillum dolore eu fugiat nulla pariatur.",
    ],
    href: null,
    comingSoon: true,
  },
  {
    company: "Stitch Fix",
    title: "Referral program",
    description: [
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui",
      "officia deserunt mollit anim id est laborum.",
    ],
    href: null,
    comingSoon: true,
  },
  {
    company: "Personal Project",
    title: "It’s time for Harrison’s meds",
    description: [
      "A post-op medication tracker I built for my dog, Harrison, because",
      "I kept forgetting when it was time to give his next dose.",
    ],
    // Real route, gated by src/proxy.ts — public visitors are redirected to
    // /coming-soon, so the homepage marks it coming soon rather than linking
    // there. Drop `comingSoon` once the gate comes off.
    href: "/work/harrisons-app",
    comingSoon: true,
    crumb: "Personal | Harrison's app",
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
};

export const roles: Role[] = [
  { company: "Yahoo", title: "Principal Product Designer", period: "2023 — 2026" },
  { company: "Headspace", title: "Senior Product Designer", period: "2020 — 2023" },
  { company: "Airbnb", title: "Experience Designer", period: "2019 — 2020" },
  { company: "HotelTonight", title: "Senior Product Designer", period: "2017 — 2019" },
  { company: "Stitch Fix", title: "User Experience Designer", period: "2015 — 2017" },
];

/** 01 About — the intro beside the list of companies (`roles`). */
export const about =
  "I like hard, messy problems, especially the ones inside big, antiquated systems. I’m happiest when I can sink my teeth into one, talk to the people living with it, and ship something that makes their day a little easier. Outside of work, I’m usually investigating a new corner of the city, walking my dog Harrison, or trying to track down the perfect chocolate chip cookie. Sometimes all three at once.";

/** Skills & Specializations — the desktop/tablet rows (phones flow them as
 * one run). Rebalanced into three fuller lines so no skill sits alone. */
export const skills = [
  ["AI Product Development", "Systems Design", "Platform B2B"],
  ["Visual / UI Design", "Data Visualization", "Product Strategy"],
  ["Information Architecture", "Accessibility", "User Research"],
];

export const contact = {
  email: "marcfavro@gmail.com",
  phone: "916-202-6702",
  // public/Marc-Favro-Resume.pdf, served at /resume — see next.config.ts.
  // To update, replace that file (keep the name).
  resume: "/resume",
  linkedin: "https://linkedin.com/in/marcfavro",
};
