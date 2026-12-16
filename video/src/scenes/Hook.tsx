import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

import { Paper } from "../components/Paper";
import { hop, hopSquash, Pip } from "../components/Pip";
import { beat, type SceneProps, useSpring } from "../components/scene";
import { LABELS } from "../labels";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Skyline() {
  const buildings = [
    [0, 260],
    [150, 380],
    [270, 300],
    [400, 460],
    [560, 340],
    [1300, 360],
    [1420, 470],
    [1560, 300],
    [1680, 410],
    [1800, 280],
  ];
  return (
    <>
      {buildings.map(([x, h]) => (
        <div
          key={x}
          style={{
            position: "absolute",
            left: x,
            bottom: 160,
            width: 120,
            height: h,
            background: "#e7dccb",
            borderRadius: "10px 10px 0 0",
            backgroundImage: "radial-gradient(#f6efe3 30%, transparent 32%)",
            backgroundSize: "40px 48px",
            backgroundPosition: "10px 14px",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 160,
          background: "#efe6d6",
        }}
      />
    </>
  );
}

function Clock({ hours }: { hours: number }) {
  const minuteAngle = hours * 360;
  const hourAngle = hours * 30;
  return (
    <svg width="300" height="300" viewBox="-150 -150 300 300">
      <circle r="140" fill="white" stroke={colors.ink} strokeWidth="10" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="0"
          y1="-118"
          x2="0"
          y2={i % 3 ? -108 : -98}
          stroke={colors.ink}
          strokeWidth={i % 3 ? 5 : 9}
          strokeLinecap="round"
          transform={`rotate(${i * 30})`}
        />
      ))}
      <line
        y2="-70"
        stroke={colors.ink}
        strokeWidth="12"
        strokeLinecap="round"
        transform={`rotate(${hourAngle})`}
      />
      <line
        y2="-104"
        stroke={colors.pip}
        strokeWidth="7"
        strokeLinecap="round"
        transform={`rotate(${minuteAngle})`}
      />
      <circle r="10" fill={colors.ink} />
    </svg>
  );
}

function DeadPhone({ x, y, show }: { x: number; y: number; show: number }) {
  return (
    <svg
      width="70"
      height="110"
      viewBox="0 0 70 110"
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${show})`,
        opacity: show,
      }}
    >
      <rect
        x="4"
        y="4"
        width="62"
        height="102"
        rx="12"
        fill="white"
        stroke={colors.ink}
        strokeWidth="6"
      />
      <rect
        x="20"
        y="40"
        width="30"
        height="16"
        rx="3"
        fill="none"
        stroke={colors.ink}
        strokeWidth="4"
      />
      <rect x="50" y="44" width="4" height="8" fill={colors.ink} />
      <rect x="23" y="43" width="5" height="10" fill={colors.pip} />
      <path
        d="M16 74 L54 74"
        stroke={colors.pip}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Heart({ x, y, t }: { x: number; y: number; t: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - t * 120,
        fontSize: 70,
        opacity: interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
        transform: `scale(${0.5 + t})`,
      }}
    >
      ❤️
    </div>
  );
}

export function Hook({ scene, locale }: SceneProps) {
  const frame = useCurrentFrame();
  const h2 = beat(scene, "hook-2");
  const meet = beat(scene, "hook-2", 0.45);
  const works = beat(scene, "hook-2", 0.8);
  const h3 = beat(scene, "hook-3");
  const worried = beat(scene, "hook-3", 0.72);

  const walk = interpolate(frame, [h2, meet], [0, 1], clamp);
  const hopStart = Math.floor((frame - h2) / 16) * 16 + h2;
  const walking = frame >= h2 && frame < meet;
  const y = walking ? hop(frame, hopStart, 16, 40) : 0;
  const squash = walking ? hopSquash(frame, hopStart, 16) : 0;
  const phones = interpolate(frame, [20, 32, h2 - 6, h2], [0, 1, 1, 0], clamp);
  const hours = interpolate(frame, [h2, meet], [9.3, 12], clamp);
  const cityOut = interpolate(frame, [h3, h3 + 12], [1, 0], clamp);

  const leftX = interpolate(walk, [0, 1], [180, 770]);
  const rightX = interpolate(walk, [0, 1], [1620, 1030]);
  const look: [number, number] = frame < h2 ? [0, -0.6] : [0, 0];

  const grid = useSpring(h3 + 14, 200);
  const drop = useSpring(h3 + 32, 9);
  const label = useSpring(h3 + 50);

  return (
    <Paper>
      <AbsoluteFill style={{ opacity: cityOut }}>
        <Skyline />
        <div
          style={{
            position: "absolute",
            left: 760,
            bottom: 160,
            width: 400,
            height: 560,
            background: "#d9c9ae",
            borderRadius: "200px 200px 0 0",
          }}
        />
        <div style={{ position: "absolute", left: 810, top: 360 }}>
          <Clock hours={hours} />
        </div>
        <Pip
          size={150}
          mood={frame > works ? "happy" : frame > 20 ? "worried" : "happy"}
          look={look}
          squash={squash}
          style={{ position: "absolute", left: leftX, bottom: 160 - y }}
        />
        <Pip
          size={150}
          color={colors.friend}
          mood={frame > works ? "happy" : frame > 20 ? "worried" : "happy"}
          look={look}
          squash={squash}
          style={{ position: "absolute", left: rightX, bottom: 160 - y }}
        />
        <DeadPhone x={220} y={600} show={phones} />
        <DeadPhone x={1660} y={600} show={phones} />
        {frame >= works && (
          <>
            <Heart x={830} y={700} t={Math.min(1, (frame - works) / 40)} />
            <Heart x={990} y={680} t={Math.min(1, (frame - works - 8) / 40)} />
          </>
        )}
      </AbsoluteFill>
      {frame >= h3 + 12 && (
        <AbsoluteFill
          style={{ alignItems: "center", justifyContent: "center" }}
        >
          <svg
            width="640"
            height="640"
            viewBox="0 0 64 64"
            style={{ position: "absolute", transform: `scale(${grid})` }}
          >
            <g stroke={colors.ink} strokeWidth="2.2" strokeLinecap="round">
              <path d="M22 4 L22 60" />
              <path d="M42 4 L42 60" />
              <path d="M4 22 L60 22" />
              <path d="M4 42 L60 42" />
            </g>
          </svg>
          <Pip
            size={150}
            mood={frame > worried ? "worried" : "happy"}
            style={{
              position: "absolute",
              transform: `translateY(${(1 - drop) * -700}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 140,
              fontSize: 72,
              fontWeight: 800,
              opacity: label,
              transform: `translateY(${(1 - label) * 30}px)`,
            }}
          >
            {LABELS[locale].schellingPoint}
          </div>
        </AbsoluteFill>
      )}
    </Paper>
  );
}
