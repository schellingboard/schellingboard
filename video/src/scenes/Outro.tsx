import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

import { Paper } from "../components/Paper";
import { hop, hopSquash, Pip } from "../components/Pip";
import { beat, type SceneProps, useSpring } from "../components/scene";
import { LABELS } from "../labels";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The logo's grid at 8x: its centre cell is 18.5 units wide with 2.75 to the lines.
const SCALE = 8;
const CELL = 18.5 * SCALE;

export function Outro({ scene, locale }: SceneProps) {
  const frame = useCurrentFrame();
  const grid = useSpring(0, 200);
  const jump = beat(scene, "outro-more", 0.1);
  const landed = frame >= jump + 24;
  const x = interpolate(
    frame,
    [jump, jump + 24],
    [-200, 960 - CELL / 2],
    clamp
  );
  const y = landed ? 0 : hop(frame, jump, 24, 260);
  const text = useSpring(beat(scene, "outro-1"));
  const bye = beat(scene, "outro-2", 0.85);
  const wave = frame > bye ? Math.sin((frame - bye) / 3) * 10 : 0;
  return (
    <Paper>
      <svg
        width={64 * SCALE}
        height={64 * SCALE}
        viewBox="0 0 64 64"
        style={{
          position: "absolute",
          left: 960 - 32 * SCALE,
          top: 330 - 32 * SCALE,
          transform: `scale(${grid})`,
        }}
      >
        <g stroke={colors.ink} strokeWidth="5.5" strokeLinecap="round">
          <path d="M22 4 L22 60" />
          <path d="M42 4 L42 60" />
          <path d="M4 22 L60 22" />
          <path d="M4 42 L60 42" />
        </g>
      </svg>
      <Pip
        size={CELL}
        squash={landed ? hopSquash(frame, jump, 24) : -0.1}
        style={{
          position: "absolute",
          left: x,
          top: 330 - CELL / 2 + y,
          transform: `rotate(${wave}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 640,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          opacity: text,
          transform: `translateY(${(1 - text) * 40}px)`,
        }}
      >
        <Img src={staticFile("brand/wordmark.svg")} style={{ width: 640 }} />
        <div style={{ fontSize: 44, fontWeight: 700, color: colors.muted }}>
          {LABELS[locale].openSource}
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, color: colors.brand }}>
          demo.schellingboard.org
        </div>
        <div style={{ fontSize: 34, fontWeight: 500, color: colors.muted }}>
          github.com/schellingboard/schellingboard
        </div>
      </div>
    </Paper>
  );
}
