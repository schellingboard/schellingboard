import type { CSSProperties } from "react";
import { interpolate, useCurrentFrame } from "remotion";

import { colors } from "../theme";

export type Mood = "happy" | "worried" | "surprised";

/** The red slot from the logo, with a face. `look` shifts the pupils (-1..1). */
export function Pip({
  size = 120,
  color = colors.pip,
  mood = "happy",
  look = [0, 0],
  squash = 0,
  style,
}: {
  size?: number;
  color?: string;
  mood?: Mood;
  look?: [number, number];
  squash?: number;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  // A blink every ~3.5s, offset by size so two Pips don't blink in unison.
  const cycle = (frame + size * 7) % 105;
  const blink = interpolate(cycle, [0, 3, 6], [1, 0.1, 1], {
    extrapolateRight: "clamp",
  });
  const [lx, ly] = look;
  const eye = (cx: number) => (
    <g transform={`translate(${cx} 44) scale(1 ${blink})`}>
      <ellipse rx="11" ry="13" fill="white" />
      <circle cx={lx * 4} cy={ly * 5} r="6" fill={colors.ink} />
      <circle cx={lx * 4 + 2} cy={ly * 5 - 2.5} r="2" fill="white" />
    </g>
  );
  const mouth = {
    happy: <path d="M38 70 Q50 82 62 70" />,
    worried: <path d="M38 76 Q50 68 62 76" />,
    surprised: <ellipse cx="50" cy="74" rx="6" ry="7" fill={colors.ink} />,
  }[mood];
  return (
    <svg
      width={size}
      height={size}
      viewBox="-5 -5 110 110"
      style={{
        overflow: "visible",
        transform: `scale(${1 + squash * 0.25}, ${1 - squash * 0.25})`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      <rect width="100" height="100" rx="14" fill={color} />
      <rect
        x="0"
        y="80"
        width="100"
        height="20"
        rx="10"
        fill="black"
        opacity="0.08"
      />
      {eye(33)}
      {eye(67)}
      <circle cx="20" cy="64" r="7" fill="white" opacity="0.25" />
      <circle cx="80" cy="64" r="7" fill="white" opacity="0.25" />
      <g stroke={colors.ink} strokeWidth="5" strokeLinecap="round" fill="none">
        {mouth}
      </g>
    </svg>
  );
}

/** Height of a hop at `frame`, for a hop that starts at `start` and lasts `length` frames. */
export function hop(frame: number, start: number, length = 14, height = 60) {
  const t = (frame - start) / length;
  if (t < 0 || t > 1) return 0;
  return -4 * height * t * (1 - t);
}

/** Squash on landing and take-off, for `Pip`'s `squash` prop. */
export function hopSquash(frame: number, start: number, length = 14) {
  const before = interpolate(
    frame,
    [start - 4, start, start + 3],
    [0, 0.6, -0.3],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const after = interpolate(
    frame,
    [start + length - 1, start + length + 2, start + length + 7],
    [0, 0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return frame < start + length - 1
    ? frame < start + 3
      ? before
      : -0.2
    : after;
}
