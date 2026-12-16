import type { ReactNode } from "react";
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

import { colors } from "../theme";
import type { Box, ShotMeta } from "../types";

export type CameraKey = { at: number; on?: string; zoom?: number };
export type CursorKey = { at: number; on: string; click?: boolean };

const MOVE = 18;

const center = (meta: ShotMeta, on?: string): [number, number] => {
  const box: Box | undefined = on ? meta.boxes[on] : undefined;
  if (on && !box) throw new Error(`Shot ${meta.file} has no box "${on}"`);
  return box
    ? [box.x + box.width / 2, box.y + box.height / 2]
    : [meta.width / 2, meta.height / 2];
};

/** Eases from each key to the next over `MOVE` frames, starting at the key's `at`. */
function track<K extends { at: number }, V extends number[]>(
  frame: number,
  keys: K[],
  value: (k: K) => V
): V {
  let current = value(keys[0]);
  for (let i = 1; i < keys.length; i++) {
    const next = value(keys[i]);
    const progress = interpolate(
      frame,
      [keys[i].at, keys[i].at + MOVE],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );
    current = current.map((c, j) => c + (next[j] - c) * progress) as V;
  }
  return current;
}

/** A screenshot shown `width` px wide, with a camera that pans and zooms to its boxes. */
export function ShotView({
  meta,
  width,
  camera = [{ at: 0 }],
  cursor,
  children,
}: {
  meta: ShotMeta;
  width: number;
  camera?: CameraKey[];
  cursor?: CursorKey[];
  children?: ReactNode;
}) {
  const frame = useCurrentFrame();
  const scale = width / meta.width;
  const height = meta.height * scale;
  const [cx, cy, zoom] = track(frame, camera, (k) => [
    ...center(meta, k.on),
    k.zoom ?? 1,
  ]);
  const halfW = meta.width / (2 * zoom);
  const halfH = meta.height / (2 * zoom);
  const x = Math.min(Math.max(cx, halfW), meta.width - halfW);
  const y = Math.min(Math.max(cy, halfH), meta.height - halfH);
  return (
    <div style={{ width, height, overflow: "hidden", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          width: meta.width,
          height: meta.height,
          transformOrigin: "0 0",
          transform: `scale(${scale * zoom}) translate(${halfW - x}px, ${halfH - y}px)`,
        }}
      >
        <Img src={staticFile(meta.file)} style={{ width: meta.width }} />
        {children}
        {cursor && <Cursor meta={meta} keys={cursor} zoom={zoom * scale} />}
      </div>
    </div>
  );
}

function Cursor({
  meta,
  keys,
  zoom,
}: {
  meta: ShotMeta;
  keys: CursorKey[];
  zoom: number;
}) {
  const frame = useCurrentFrame();
  const [x, y] = track(frame, keys, (k) => center(meta, k.on));
  const appear = interpolate(frame, [keys[0].at, keys[0].at + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const click = keys.find(
    (k) => k.click && frame >= k.at + MOVE && frame < k.at + MOVE + 16
  );
  const t = click ? (frame - click.at - MOVE) / 16 : 1;
  const size = 1 / zoom;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: appear,
        transform: `scale(${size * 1.6})`,
        transformOrigin: "0 0",
      }}
    >
      {click && (
        <div
          style={{
            position: "absolute",
            left: -30 * t - 4,
            top: -30 * t - 4,
            width: 60 * t + 8,
            height: 60 * t + 8,
            borderRadius: "50%",
            border: `4px solid ${colors.pip}`,
            opacity: 1 - t,
          }}
        />
      )}
      <svg
        width="28"
        height="34"
        viewBox="0 0 28 34"
        style={{
          transform: `scale(${click ? 0.85 + 0.15 * t : 1})`,
          transformOrigin: "0 0",
        }}
      >
        <path
          d="M2 2 L2 28 L9 21 L14 32 L19 30 L14 19 L24 19 Z"
          fill="white"
          stroke={colors.ink}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
