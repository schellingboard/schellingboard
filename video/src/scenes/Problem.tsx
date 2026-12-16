import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";

import { Paper } from "../components/Paper";
import { hop, Pip } from "../components/Pip";
import { beat, type SceneProps } from "../components/scene";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const NOTES = Array.from({ length: 22 }, (_, i) => ({
  x: 260 + (i % 6) * 230 + random(`x${i}`) * 60,
  y: 140 + Math.floor(i / 6) * 190 + random(`y${i}`) * 40,
  rotate: (random(`r${i}`) - 0.5) * 16,
  color: colors.notes[i % colors.notes.length],
}));

function Note({
  x,
  y,
  rotate,
  color,
  scale,
}: {
  x: number;
  y: number;
  rotate: number;
  color: string;
  scale: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 170,
        height: 150,
        background: color,
        boxShadow: "0 8px 14px -6px rgba(0,0,0,0.3)",
        transform: `rotate(${rotate}deg) scale(${scale})`,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {[0.9, 0.7, 0.8].map((w, i) => (
        <div
          key={i}
          style={{
            height: 8,
            width: `${w * 100}%`,
            borderRadius: 4,
            background: "rgba(0,0,0,0.25)",
          }}
        />
      ))}
    </div>
  );
}

function Room({
  x,
  crowd,
  frame,
  show,
}: {
  x: number;
  crowd: number;
  frame: number;
  show: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 300,
        width: 620,
        height: 520,
        border: `8px solid ${colors.ink}`,
        borderRadius: 24,
        background: "white",
        overflow: "hidden",
        opacity: show,
        transform: `scale(${0.8 + 0.2 * show})`,
      }}
    >
      {Array.from({ length: crowd }, (_, i) => {
        const jitter = hop(frame % 30, (i * 7) % 30, 12, 14);
        return (
          <Pip
            key={i}
            size={86}
            mood={crowd > 1 ? "surprised" : "worried"}
            color={i % 3 ? colors.pip : colors.friend}
            style={{
              position: "absolute",
              left: crowd > 1 ? 10 + (i % 6) * 100 : 260,
              top: crowd > 1 ? 10 + Math.floor(i / 6) * 100 + jitter : 380,
            }}
          />
        );
      })}
    </div>
  );
}

export function Problem({ scene }: SceneProps) {
  const frame = useCurrentFrame();
  const start = beat(scene, "problem-1", 0.1);
  const clash = beat(scene, "problem-1", 0.5);
  const rooms = beat(scene, "problem-1", 0.66);
  const wallOut = interpolate(frame, [rooms - 10, rooms], [1, 0], clamp);
  const roomsIn = interpolate(frame, [rooms, rooms + 15], [0, 1], clamp);
  const per = Math.max(2, (clash - start) / NOTES.length);
  const collide = interpolate(frame, [clash, clash + 12], [0, 1], clamp);
  return (
    <Paper>
      <AbsoluteFill style={{ opacity: wallOut }}>
        {NOTES.map((n, i) => {
          const appear = interpolate(
            frame,
            [start + i * per, start + i * per + 6],
            [0, 1],
            clamp
          );
          const clashing = i === 7 || i === 8;
          const dx = clashing ? (i === 7 ? 1 : -1) * collide * 110 : 0;
          return (
            <Note
              key={i}
              {...n}
              x={n.x + dx}
              rotate={
                clashing ? n.rotate + collide * (i === 7 ? 12 : -12) : n.rotate
              }
              scale={appear}
            />
          );
        })}
        {frame > clash + 10 && (
          <div
            style={{
              position: "absolute",
              left: 860,
              top: 310,
              fontSize: 160,
              transform: `scale(${interpolate(frame, [clash + 10, clash + 18], [0, 1], clamp)})`,
            }}
          >
            ⚡
          </div>
        )}
      </AbsoluteFill>
      {frame >= rooms && (
        <>
          <Room x={230} crowd={30} frame={frame} show={roomsIn} />
          <Room x={1070} crowd={1} frame={frame} show={roomsIn} />
        </>
      )}
    </Paper>
  );
}
