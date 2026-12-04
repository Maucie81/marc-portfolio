import type { Hotspot, Prototype, Transition } from "@/components/case-study/PhonePrototype";

/**
 * Headspace retention flow — the prototype behind the walkthrough video in
 * chapter 01 of the Retention Squad case study (headspace-retention-squad.ts
 * holds the page's copy). Screens are from the Figma file "Moonshot Team
 * Butter: Retention Flow", Prototype page — the final iOS experiment
 * prototype, exported at 2×.
 */

const DIR = "/headspace/retention-flow";
const YELLOW = "#ffce00";

/* Figma's link transitions, as set on each hotspot in the prototype. */
const DISSOLVE_IN = (duration: number): Transition => ({ type: "dissolve", duration, easing: "ease-in" });
const DISSOLVE_OUT = (duration: number): Transition => ({ type: "dissolve", duration, easing: "ease-out" });
const SLIDE_IN: Transition = { type: "slide-in", direction: "left", duration: 0.3, easing: "ease-in" };
const INSTANT: Transition = { type: "instant" };

/** A back arrow: the caret in a top nav bar (60pt down) or in the taller
 * header these flow screens use (36pt down). */
const back = (to: string, transition: Transition, y = 60): Hotspot => ({
  rect: [24, y, 24, 24],
  to,
  transition,
  label: "Back",
});

/** A full-width button in the design's 24pt margins. */
const button = (y: number, label: string, to: string, transition: Transition): Hotspot => ({
  rect: [24, y, 327, 48],
  to,
  transition,
  label,
});

/**
 * The final iOS experiment prototype ("Prototype 2" on the Figma file's
 * Prototype page), screen for screen and link for link: from Today,
 * through Settings to cancelling, then either the 10% offer and "You're
 * in" or "Are you sure?" and the goodbye. The one change is the "Are you
 * sure?" carousel: Figma loops three whole frames on a 2s delay; here only
 * the part that differs slides, on the same timing (see PhoneScreen).
 * Today is its first screenful: Figma won't export the clipped rest of the
 * feed. The case study doesn't show this directly: the walkthrough
 * recorder taps through it (on /record/headspace-retention-flow) and the
 * page plays the video.
 */
export const prototype: Prototype = {
  start: "today",
  screens: {
    today: {
      name: "Today",
      src: `${DIR}/today.webp`,
      alt: "Headspace Today tab: Good morning, Marc, with Favorites and Recent, and the day's sessions on a timeline",
      hotspots: [
        { rect: [24, 60, 24, 24], to: "settings", transition: DISSOLVE_OUT(0.5), label: "Profile and settings" },
      ],
    },
    settings: {
      name: "Settings",
      src: `${DIR}/settings.webp`,
      alt: "Headspace Settings: Account & Subscription, Invite friends, Siri Shortcuts, Notifications, Language, Downloads and Apple Health",
      hotspots: [
        back("today", DISSOLVE_IN(0.3)),
        { rect: [0, 100, 375, 88], to: "account", transition: SLIDE_IN, label: "Account & Subscription" },
      ],
    },
    account: {
      name: "Account & Subscription",
      src: `${DIR}/account.webp`,
      alt: "Account & Subscription: name, email address, password and subscription details, each with an Edit link",
      hotspots: [
        back("settings", DISSOLVE_IN(0.3)),
        { rect: [24, 381, 327, 69], to: "subscription", transition: SLIDE_IN, label: "Subscription details" },
      ],
    },
    subscription: {
      name: "Subscription Details",
      src: `${DIR}/subscription.webp`,
      alt: "Subscription Details: an annual subscription through the Apple App Store, with a Cancel my subscription button",
      hotspots: [
        back("account", DISSOLVE_IN(0.3)),
        { rect: [25, 722, 327, 48], to: "reason", transition: INSTANT, label: "Cancel my subscription" },
      ],
    },
    reason: {
      name: "But why?",
      src: `${DIR}/reason-picker.webp`,
      alt: "Cancellation screen titled But why?, with three reasons to choose from: I don't use Headspace enough, It costs too much, and Other",
      hotspots: [
        back("subscription", INSTANT, 36),
        button(388, "It costs too much", "reason-price", DISSOLVE_OUT(0.3)),
        button(735, "Continue with cancellation", "reason-price", DISSOLVE_IN(0.4)),
      ],
    },
    "reason-price": {
      name: "But why? It costs too much",
      src: `${DIR}/reason-picker-price.webp`,
      alt: "The same screen with It costs too much selected and Continue with cancellation enabled",
      hotspots: [
        back("subscription", INSTANT, 36),
        button(735, "Continue with cancellation", "offer", DISSOLVE_IN(0.4)),
      ],
    },
    offer: {
      name: "Would 10% off help?",
      src: `${DIR}/ten-percent-offer.webp`,
      alt: "Offer screen titled Would 10% off help?, showing the original $69.99 a year price struck through and a new price of $62.99 a year, with Unlock offer and Continue with cancellation buttons",
      statusBarBg: YELLOW,
      hotspots: [
        button(668, "Unlock offer", "welcome-back", DISSOLVE_IN(0.3)),
        button(732, "Continue with cancellation", "are-you-sure", DISSOLVE_OUT(0.33)),
      ],
    },
    "welcome-back": {
      name: "You're in",
      src: `${DIR}/welcome-back.webp`,
      alt: "Confirmation screen titled You're in, under an animated sunrise, confirming the new $62.99 membership price, with a Jump back in button",
      statusBarBg: YELLOW,
      // The sunrise Lottie, in the rectangle it fills in the design.
      animation: { src: `${DIR}/lottie-welcome.webp`, rect: [0, 0, 375, 236] },
      hotspots: [button(732, "Jump back in", "today", DISSOLVE_IN(0.3))],
    },
    "are-you-sure": {
      name: "Are you sure?",
      src: `${DIR}/value-sleep.webp`,
      alt: "Are you sure? screen with a carousel of reasons to stay: a sleepcast, a focus playlist and a daily guided meditation, above Keep current subscription and Continue with cancellation buttons",
      // The three slides differ only from the artwork down to the page dots.
      carousel: {
        slides: [`${DIR}/value-sleep.webp`, `${DIR}/value-focus.webp`, `${DIR}/value-guide.webp`],
        band: [78, 476],
        dots: [476, 492],
      },
      hotspots: [
        button(676, "Keep current subscription", "offer", DISSOLVE_OUT(0.3)),
        button(740, "Continue with cancellation", "goodbye", DISSOLVE_OUT(0.3)),
      ],
    },
    goodbye: {
      name: "We'll miss you",
      src: `${DIR}/well-miss-you.webp`,
      alt: "Cancel membership screen titled We'll miss you, reminding people they can still access free meditations, followed by step-by-step instructions for cancelling through the App Store",
      height: 1014,
      fixed: [{ src: `${DIR}/well-miss-you-header.webp`, rect: [0, 0, 375, 78] }],
      hotspots: [back("are-you-sure", DISSOLVE_OUT(0.3), 36)],
    },
  },
};
