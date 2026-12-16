import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { LABELS } from "../labels";
import type { Locale, SceneTiming } from "../timeline";
import { colors } from "../theme";
import type { ShotMeta } from "../types";
import { BrowserFrame } from "./Frames";
import { type CameraKey, type CursorKey, ShotView } from "./ShotView";

export type SceneProps = {
  scene: SceneTiming;
  locale: Locale;
  shots: Record<string, ShotMeta>;
};

/** The frame at `fraction` of the way through line `id`, in scene-local frames. */
export function beat(scene: SceneTiming, id: string, fraction = 0) {
  const line = scene.lines[id];
  if (!line) throw new Error(`Scene ${scene.id} has no line ${id}`);
  return Math.round(line.start + (line.end - line.start) * fraction);
}

export function useSpring(from: number, damping = 12) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - from, fps, config: { damping } });
}

export function Fade({
  duration,
  children,
}: {
  duration: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 8, duration - 8, duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
}

export function PhaseTag({ locale, n }: { locale: Locale; n: 1 | 2 | 3 }) {
  const enter = useSpring(4);
  const labels = LABELS[locale];
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 34,
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontSize: 34,
        fontWeight: 800,
        transform: `translateX(${(1 - enter) * -400}px)`,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 12,
          background: colors.pip,
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {n}
      </div>
      <span>
        {labels.phase} {n} · {labels.phases[n - 1]}
      </span>
    </div>
  );
}

/** Camera and cursor keys count in scene frames, like `from`. */
export type Clip = {
  shot: string;
  from: number;
  camera?: CameraKey[];
  cursor?: CursorKey[];
};

const CROSSFADE = 10;

/** Screenshots in one browser window, each fading in over the one before. */
export function Browser({
  shots,
  locale,
  clips,
  width = 1560,
  style,
}: {
  shots: Record<string, ShotMeta>;
  locale: Locale;
  clips: Clip[];
  width?: number;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const first = shots[`${locale}/${clips[0].shot}`];
  if (!first) throw new Error(`No shot ${locale}/${clips[0].shot}`);
  const height = (first.height * width) / first.width;
  return (
    <BrowserFrame style={style}>
      <div style={{ position: "relative", width, height }}>
        {clips.map((clip, i) => {
          const meta = shots[`${locale}/${clip.shot}`];
          if (!meta) throw new Error(`No shot ${locale}/${clip.shot}`);
          const next = clips[i + 1]?.from ?? Infinity;
          if (frame < clip.from || frame >= next + CROSSFADE) return null;
          const opacity = interpolate(
            frame,
            [clip.from, clip.from + CROSSFADE],
            [i === 0 ? 1 : 0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <AbsoluteFill key={i} style={{ opacity }}>
              <ShotView
                meta={meta}
                width={width}
                camera={clip.camera}
                cursor={clip.cursor}
              />
            </AbsoluteFill>
          );
        })}
      </div>
    </BrowserFrame>
  );
}

export function Centered({ children }: { children: ReactNode }) {
  return (
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "center", paddingTop: 70 }}
    >
      {children}
    </AbsoluteFill>
  );
}
