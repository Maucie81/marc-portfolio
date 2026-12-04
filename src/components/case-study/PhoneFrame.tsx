import type { CSSProperties, ReactNode } from "react";
import type { Reveal } from "@/components/case-study/ReadingMotion";

/**
 * A current-generation iPhone (Dynamic Island, 393 × 852pt screen) around
 * screens designed at the older 375 × 812 (iPhone X/11 Pro) size.
 *
 * `PhoneFrame` is the device: body, side buttons, the screen's glass and a
 * Dynamic Island status bar (time, signal, wifi, battery), drawn as vector
 * so it's sharp at any size. What's on the screen is its children: a
 * recording of the screen (see PhonePrototype, which is what gets filmed),
 * or the screens themselves.
 *
 * The geometry below also places those designs (PhonePrototype uses it):
 * each is scaled proportionally to the new screen's width (×1.048) and
 * never redrawn. Only its notch-era status bar — the top 44pt — is
 * replaced, by a band of
 * the screen's own background color under the device's status bar. That
 * bar is 54pt tall, as on the real device, so the design below its old
 * 44pt line sits under it exactly as designed — the way an app's content
 * moves down to the newer phone's safe area — rather than running into the
 * island (these designs put nav titles right at the 44pt line). The ~7pt
 * that pushes past the bottom of the screen is the design's empty bottom
 * margin.
 *
 * Every measurement is in points and resolves through container units
 * (cqw) against the frame's own width, so the frame can be sized from
 * either side — a fixed height on the sideways case-study track (same
 * 609px × --cs-media-scale row as every other media box) or the column
 * width on phones — and the whole device scales as one.
 */

/** Source design size (points). */
export const DESIGN_W = 375;
export const DESIGN_H = 812;
/** The notch-era status bar the device's own replaces. */
const OLD_STATUS_BAR_H = 44;

/** Device geometry (points): 393 × 852 screen, 13pt of bezel (a 2.5pt
 * metal rim plus the black border) on every side. */
const SCREEN_W = 393;
const SCREEN_H = 852;
/** Design points → device points. */
const SCALE = SCREEN_W / DESIGN_W;
/** The Dynamic Island status bar's height. */
export const STATUS_BAR_H = 54;
/** How far the design moves down so its old 44pt line meets the new bar. */
export const DESIGN_TOP = STATUS_BAR_H - OLD_STATUS_BAR_H * SCALE;
/** How much of a design (in its own points) fits on the screen below that. */
export const VISIBLE_H = (SCREEN_H - DESIGN_TOP) / SCALE;
const BEZEL = 13;
const RIM = 2.5;
const FRAME_W = SCREEN_W + 2 * BEZEL;
const FRAME_H = SCREEN_H + 2 * BEZEL;
const SCREEN_RADIUS = 55;

/** Width ÷ height, for sizing the frame from a fixed height. */
export const PHONE_ASPECT = FRAME_W / FRAME_H;

/** A length in device points, relative to the frame's own width. */
export const pt = (v: number) => `${((v / FRAME_W) * 100).toFixed(4)}cqw`;
/** A length in design points (the 375-wide source), in the same units. */
export const dp = (v: number) => pt(v * SCALE);

/** x, y, width, height in design points. */
export type Rect = [x: number, y: number, w: number, h: number];

/** Positions a layer at a rectangle given in design points. */
export const rectStyle = ([x, y, w, h]: Rect): CSSProperties => ({
  left: dp(x),
  top: dp(y),
  width: dp(w),
  height: dp(h),
});

/** Side buttons — action button and volume on the left, side button on the
 * right — tucked behind the body so only their outer edge shows. */
const BUTTONS: { side: "left" | "right"; top: number; h: number }[] = [
  { side: "left", top: 128, h: 28 },
  { side: "left", top: 190, h: 56 },
  { side: "left", top: 258, h: 56 },
  { side: "right", top: 214, h: 90 },
];

const METAL = "linear-gradient(145deg, #77777c 0%, #3a3a3d 35%, #58585c 65%, #2a2a2c 100%)";

/** Dynamic Island status bar, drawn in the device's own 393 × 54pt status
 * bar space: the island at 11pt from the top, the time centered in the
 * left "ear" and signal, wifi and battery centered in the right one.
 * Either part can be left out: a filmed prototype draws its own glyphs,
 * in each screen's color (PhonePrototype), and the frame around the video
 * adds only the island. */
export function StatusBar({ tone = "#000", island = true, glyphs = true }: { tone?: string; island?: boolean; glyphs?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${SCREEN_W} 54`}
      className="pointer-events-none absolute inset-x-0 top-0 w-full"
      fill={tone}
    >
      {island ? <rect x={133.5} y={11} width={126} height={37} rx={18.5} fill="#000" /> : null}
      {glyphs ? <StatusGlyphs tone={tone} /> : null}
    </svg>
  );
}

function StatusGlyphs({ tone }: { tone: string }) {
  return (
    <>
      <text
        x={66.5}
        y={36.45}
        textAnchor="middle"
        fontSize={17}
        fontWeight={600}
        letterSpacing={-0.4}
        fontFamily={'-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", "Helvetica Neue", Arial, sans-serif'}
      >
        9:41
      </text>
      {/* Signal */}
      {[4, 6.5, 9, 11.5].map((h, i) => (
        <rect key={h} x={291.4 + i * 4.8} y={36.25 - h} width={3} height={h} rx={0.9} />
      ))}
      {/* Wifi */}
      <g fill="none" stroke={tone} strokeWidth={2.2} strokeLinecap="round">
        <path d="M314.712 29.112 A9.6 9.6 0 0 1 328.288 29.112" />
        <path d="M317.328 31.728 A5.9 5.9 0 0 1 325.672 31.728" />
      </g>
      <path
        d="M321.5 35.9 L319.237 33.637 A3.2 3.2 0 0 1 323.763 33.637 Z"
        stroke={tone}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
      {/* Battery */}
      <rect x={334.9} y={25.35} width={23.6} height={10.3} rx={3.3} fill="none" stroke={tone} strokeOpacity={0.35} />
      <rect x={336.4} y={26.85} width={20.6} height={7.3} rx={1.9} />
      <rect x={360} y={28.6} width={1.6} height={3.8} rx={0.8} fillOpacity={0.4} />
    </>
  );
}

export default function PhoneFrame({
  children,
  statusBar = true,
  statusBarTone = "#000",
  className = "",
  reveal,
}: {
  /** What's on the screen, filling it. */
  children: ReactNode;
  /** Draw the status bar (time, signal, island…) over the screen, or just
   * the island, over a recording that carries its own glyphs. */
  statusBar?: boolean | "island";
  /** Status bar glyph color. */
  statusBarTone?: string;
  className?: string;
  /** Case-study motion, on the device itself (see READING). */
  reveal?: Reveal;
}) {
  const style: CSSProperties = {
    aspectRatio: `${FRAME_W} / ${FRAME_H}`,
    containerType: "inline-size",
    ...reveal?.style,
  };
  const radius = pt(SCREEN_RADIUS);
  return (
    <div
      data-reveal={reveal?.["data-reveal"]}
      className={`product-media relative ${className} ${reveal?.className ?? ""}`}
      style={style}
    >
      {BUTTONS.map((b) => (
        <span
          key={`${b.side}-${b.top}`}
          aria-hidden
          className="absolute"
          style={{
            [b.side]: pt(-2.2),
            top: pt(b.top),
            width: pt(4),
            height: pt(b.h),
            borderRadius: pt(1.5),
            background: METAL,
          }}
        />
      ))}

      {/* Body: the metal rim, then the black border inside it. */}
      <div
        className="absolute inset-0 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
        style={{ borderRadius: pt(SCREEN_RADIUS + BEZEL), background: METAL }}
      >
        <div
          className="absolute bg-[#060606]"
          style={{ inset: pt(RIM), borderRadius: pt(SCREEN_RADIUS + BEZEL - RIM) }}
        />
      </div>

      {/* Screen. clip-path as well as overflow + radius: Safari doesn't
          always clip a moving (transformed) layer to a rounded overflow. */}
      <div
        className="absolute isolate overflow-hidden bg-white"
        style={{ inset: pt(BEZEL), borderRadius: radius, clipPath: `inset(0 round ${radius})` }}
      >
        {children}
        {statusBar ? <StatusBar tone={statusBarTone} glyphs={statusBar !== "island"} /> : null}
      </div>
    </div>
  );
}
