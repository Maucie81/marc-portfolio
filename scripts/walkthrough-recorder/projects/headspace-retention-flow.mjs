// Headspace retention flow: the Figma prototype ("Prototype 2"), rebuilt in
// src/components/case-study/PhonePrototype.tsx and served bare at
// /record/headspace-retention-flow on the DEV server (the page 404s in
// production; it hides Next's dev badge itself). The window is the phone's
// screen, 393 × 852pt at 2x; the case study draws the device and its status
// bar over the video.
//
//   npm run record -- headspace-retention-flow walkthrough --preview
//   npm run record -- headspace-retention-flow walkthrough
//
// One loop through the whole experience, ending on the screen it starts
// on so the video loops without a seam: Today → Settings → cancel →
// "It costs too much" → 10% offer → "Are you sure?" (one turn of its
// carousel) → "We'll miss you" (scrolled) → back → keep subscription →
// unlock the offer → "You're in" → back to Today.

export const baseUrl = "http://localhost:3000";
export const outputDir = "public/headspace/retention-flow";
export const viewport = { width: 393, height: 852, dpr: 2 };
export const pointer = "touch";

/** Tap a hotspot on the screen that's showing, by its label. */
async function tap(r, label) {
  await r.moveClick({ sel: `[role=group]:not([inert]) button[aria-label="${label}"]` }, { pause: 0.05 });
}

export const clips = {
  async walkthrough(r) {
    await r.open("/record/headspace-retention-flow", { warm: 1 });
    r.place({ x: 196, y: 500 });
    r.start(r.outDir);
    await r.wait(1.6); // Today
    await tap(r, "Profile and settings");
    await r.wait(1.3);
    await tap(r, "Account & Subscription");
    await r.wait(1.1);
    await tap(r, "Subscription details");
    await r.wait(1.3);
    await tap(r, "Cancel my subscription");
    await r.wait(1.7); // But why?
    await tap(r, "It costs too much");
    await r.wait(0.8);
    await tap(r, "Continue with cancellation");
    await r.wait(2.6); // Would 10% off help?
    await tap(r, "Continue with cancellation");
    await r.wait(7.5); // Are you sure? — the carousel goes all the way round
    await tap(r, "Continue with cancellation");
    await r.wait(1.4); // We'll miss you
    r.place({ x: 200, y: 640 });
    await r.drag(210, { dur: 1.2 });
    await r.wait(1.6);
    await tap(r, "Back");
    await r.wait(1.4);
    await tap(r, "Keep current subscription");
    await r.wait(1.3);
    await tap(r, "Unlock offer");
    await r.wait(3.6); // You're in
    await tap(r, "Jump back in");
    await r.wait(0.45); // lands on Today, where the video starts
  },
};
