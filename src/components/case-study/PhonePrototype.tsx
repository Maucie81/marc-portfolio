"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DESIGN_H, DESIGN_TOP, STATUS_BAR_H, VISIBLE_H, dp, pt, rectStyle, type Rect } from "./PhoneFrame";
import styles from "./PhonePrototype.module.css";

/**
 * A Figma prototype, rebuilt screen for screen inside `PhoneFrame`: the
 * same hotspots, the same transitions (type, direction, duration and
 * easing as set on each link in Figma), scrolling where a frame is taller
 * than the phone. It isn't shown on the site as is — visitors wouldn't know
 * where to tap. The walkthrough recorder (scripts/walkthrough-recorder,
 * project headspace-retention-flow) taps through it on the dev-only
 * /record page and films the screen, and the case study plays that video
 * in the frame. To change the video, change the prototype or the script
 * and record again.
 */

/** One designed screen, as exported from Figma (2× or more). */
export type ScreenDesign = {
  src: string;
  alt: string;
  /** The design's height in points, when it's taller than the 812pt
   * screen: the part below the fixed layers then scrolls, as in Figma. */
  height?: number;
  /** The design's color behind its old status bar. */
  statusBarBg?: string;
  /** Layers that stay put while the rest scrolls (crops of the same
   * export), at their place in the design. */
  fixed?: { src: string; rect: Rect }[];
  /** An animated image (a Lottie export) over the rectangle it fills in
   * the design, cropped the way Figma's "fill" crops it. The static screen
   * underneath carries its first frame. */
  animation?: { src: string; rect: Rect };
  /** Three slides of one screen that differ only within `band`
   * ([top, bottom]); that band slides between them on a loop, and the page
   * dots (`dots`) cross-fade instead of travelling with the slide. */
  carousel?: {
    slides: [string, string, string];
    band: [top: number, bottom: number];
    dots?: [top: number, bottom: number];
  };
};

type Easing = "ease-in" | "ease-out" | "linear";

/** Figma's link transitions. "left" / "right" is the way the new screen
 * travels: a "left" slide arrives from the right edge. */
export type Transition =
  | { type: "instant" }
  | { type: "dissolve"; duration: number; easing: Easing }
  | { type: "slide-in" | "push"; direction: "left" | "right"; duration: number; easing: Easing };

export type Hotspot = {
  rect: Rect;
  to: string;
  transition: Transition;
  /** What the hotspot is ("Back", "Unlock offer"): the recorder's target. */
  label: string;
};

export type PrototypeScreen = ScreenDesign & {
  name: string;
  hotspots: Hotspot[];
};

export type Prototype = {
  start: string;
  screens: Record<string, PrototypeScreen>;
};

/** Figma's easing curves. */
const EASE: Record<Easing, string> = {
  "ease-in": "cubic-bezier(0.42, 0, 1, 1)",
  "ease-out": "cubic-bezier(0, 0, 0.58, 1)",
  linear: "linear",
};

/* ---------- Animated images ---------- */

/** Decoded frames of each animated image, shared by every mount. */
const decoded = new Map<string, Promise<{ frames: VideoFrame[]; durations: number[] } | null>>();

function decode(src: string) {
  if (!decoded.has(src)) {
    decoded.set(
      src,
      (async () => {
        if (typeof ImageDecoder === "undefined") return null;
        const res = await fetch(src);
        const decoder = new ImageDecoder({ data: await res.arrayBuffer(), type: res.headers.get("content-type") ?? "image/webp" });
        await decoder.tracks.ready;
        const count = decoder.tracks.selectedTrack?.frameCount ?? 1;
        const frames: VideoFrame[] = [];
        for (let i = 0; i < count; i++) frames.push((await decoder.decode({ frameIndex: i })).image);
        return { frames, durations: frames.map((f) => (f.duration ?? 80_000) / 1000) };
      })().catch(() => null),
    );
  }
  return decoded.get(src)!;
}

/**
 * An animated image drawn frame by frame on the page's own clock
 * (requestAnimationFrame + performance.now), from the moment it mounts. An
 * <img> animates on the browser's internal clock instead, which the
 * recorder can't slow down to its frame rate, so it would play too fast on
 * film. Falls back to the <img> where ImageDecoder is missing.
 */
function AnimatedImage({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    let live = true;
    let raf = 0;
    const t0 = performance.now();
    decode(src).then((d) => {
      const canvas = ref.current;
      if (!live || !canvas) return;
      if (!d) return setFallback(true);
      const ctx = canvas.getContext("2d");
      canvas.width = d.frames[0].displayWidth;
      canvas.height = d.frames[0].displayHeight;
      const total = d.durations.reduce((a, b) => a + b, 0);
      const draw = () => {
        let t = (performance.now() - t0) % total;
        let i = 0;
        while (i < d.frames.length - 1 && t >= d.durations[i]) t -= d.durations[i++];
        ctx?.drawImage(d.frames[i], 0, 0);
        raf = requestAnimationFrame(draw);
      };
      draw();
    });
    return () => {
      live = false;
      cancelAnimationFrame(raf);
    };
  }, [src]);
  if (fallback) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" aria-hidden className={className} style={style} />;
  }
  return <canvas ref={ref} aria-hidden className={className} style={style} />;
}

/* ---------- One screen ---------- */

/** One horizontal slice of a design export, starting at design point `top`. */
function Slice({ src, top }: { src: string; top: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" decoding="async" className="absolute left-0 w-full max-w-none" style={{ top: dp(-top) }} />
  );
}

/**
 * One design on the phone's screen, filling it. `children` sit over the
 * design in its own points (see `rectStyle`) and stay put when it scrolls.
 */
export function PhoneScreen({ screen, children }: { screen: ScreenDesign; children?: ReactNode }) {
  const height = screen.height ?? DESIGN_H;
  const scrolls = height > VISIBLE_H;
  const { animation, carousel } = screen;
  return (
    <div className="absolute inset-0 bg-white">
      <div
        className={`absolute inset-x-0 bottom-0 ${scrolls ? `overflow-y-auto ${styles.scroller}` : "overflow-hidden"}`}
        style={{ top: pt(DESIGN_TOP) }}
      >
        <div className="relative" style={{ height: dp(height) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={screen.src} alt={screen.alt} decoding="async" className="absolute inset-0 size-full" />

          {animation ? (
            <AnimatedImage
              src={animation.src}
              className="absolute object-cover motion-reduce:hidden"
              style={rectStyle(animation.rect)}
            />
          ) : null}

          {carousel ? (
            <>
              <div
                aria-hidden
                className="absolute inset-x-0 overflow-hidden"
                style={{ top: dp(carousel.band[0]), height: dp(carousel.band[1] - carousel.band[0]) }}
              >
                <div className={`flex h-full w-[400%] ${styles.track}`}>
                  {[...carousel.slides, carousel.slides[0]].map((slide, i) => (
                    <div key={i} className="relative h-full w-1/4 overflow-hidden">
                      <Slice src={slide} top={carousel.band[0]} />
                    </div>
                  ))}
                </div>
              </div>
              {carousel.dots ? (
                <div
                  aria-hidden
                  className="absolute inset-x-0 overflow-hidden"
                  style={{ top: dp(carousel.dots[0]), height: dp(carousel.dots[1] - carousel.dots[0]) }}
                >
                  {carousel.slides.slice(1).map((slide, i) => (
                    <div key={slide} className={`absolute inset-0 overflow-hidden ${i === 0 ? styles.dots1 : styles.dots2}`}>
                      <Slice src={slide} top={carousel.dots![0]} />
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      {/* What stays put: fixed layers, then the caller's overlays. Clicks
          pass through to the scrolling design except on the overlays. */}
      <div className="pointer-events-none absolute inset-x-0" style={{ top: pt(DESIGN_TOP), height: dp(DESIGN_H) }}>
        {screen.fixed?.map((layer) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={layer.src}
            src={layer.src}
            alt=""
            aria-hidden
            decoding="async"
            className="absolute max-w-none"
            style={rectStyle(layer.rect)}
          />
        ))}
        {children}
      </div>

      {/* The new status bar's backdrop, over the old one, in the screen's
          own color; the bar itself is the frame's. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0"
        style={{ height: pt(STATUS_BAR_H), background: screen.statusBarBg ?? "#fff" }}
      />
    </div>
  );
}

/* ---------- The prototype ---------- */

type View = {
  current: string;
  /** The screen being left, while a transition plays. */
  prev: string | null;
  transition: Transition | null;
  /** Increments on every navigation: keys each screen's layer. */
  n: number;
};

/** The prototype's screens, stacked to fill a `PhoneFrame`'s screen. */
export default function PhonePrototype({ prototype }: { prototype: Prototype }) {
  const { screens, start } = prototype;
  const [view, setView] = useState<View>({ current: start, prev: null, transition: null, n: 0 });
  const currentRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLDivElement>(null);

  // A tap during a transition doesn't wait for it: the one playing jumps to
  // its end (its layer becomes the one being left) and the new one starts.
  const go = (to: string, transition: Transition) =>
    setView((v) =>
      v.current === to
        ? v
        : transition.type === "instant"
          ? { current: to, prev: null, transition: null, n: v.n + 1 }
          : { current: to, prev: v.current, transition, n: v.n + 1 },
    );

  // Play the transition between the screen being left and the new one.
  useLayoutEffect(() => {
    const t = view.transition;
    const incoming = currentRef.current;
    const outgoing = prevRef.current;
    if (!view.prev || !t || t.type === "instant" || !incoming || !outgoing) return;
    const timing: KeyframeAnimationOptions = { duration: t.duration * 1000, easing: EASE[t.easing], fill: "both" };
    const anims: Animation[] = [];
    if (t.type === "dissolve") {
      anims.push(incoming.animate([{ opacity: 0 }, { opacity: 1 }], timing));
    } else {
      const from = t.direction === "left" ? 100 : -100;
      anims.push(incoming.animate([{ transform: `translateX(${from}%)` }, { transform: "none" }], timing));
      if (t.type === "push") {
        anims.push(outgoing.animate([{ transform: "none" }, { transform: `translateX(${-from}%)` }], timing));
      }
    }
    let live = true;
    const n = view.n;
    Promise.all(anims.map((a) => a.finished))
      .then(() => {
        if (live) setView((v) => (v.n === n ? { ...v, prev: null, transition: null } : v));
      })
      .catch(() => {});
    return () => {
      live = false;
      anims.forEach((a) => a.cancel());
    };
  }, [view.n, view.prev, view.transition]);

  // Fetch every screen up front so no transition waits on an image.
  useEffect(() => {
    for (const s of Object.values(screens)) {
      for (const src of [s.src, ...(s.fixed?.map((f) => f.src) ?? []), ...(s.carousel?.slides ?? [])]) new Image().src = src;
      if (s.animation) decode(s.animation.src);
    }
  }, [screens]);

  const layers = [
    ...(view.prev ? [{ id: view.prev, key: view.n - 1, current: false }] : []),
    { id: view.current, key: view.n, current: true },
  ];

  return layers.map(({ id, key, current }) => {
    const screen = screens[id];
    return (
      <div
        key={key}
        ref={current ? currentRef : prevRef}
        role="group"
        aria-label={screen.name}
        inert={!current}
        className="absolute inset-0"
      >
        <PhoneScreen screen={screen}>
          {current
            ? screen.hotspots.map((h) => (
                <button
                  key={`${h.label}-${h.rect.join()}`}
                  type="button"
                  aria-label={h.label}
                  className="pointer-events-auto absolute cursor-pointer"
                  style={rectStyle(h.rect)}
                  onClick={() => go(h.to, h.transition)}
                />
              ))
            : null}
        </PhoneScreen>
      </div>
    );
  });
}
