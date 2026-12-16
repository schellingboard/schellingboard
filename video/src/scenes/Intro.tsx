import { Img, staticFile, useCurrentFrame } from "remotion";

import { Paper } from "../components/Paper";
import { hop, hopSquash, Pip } from "../components/Pip";
import { beat, type SceneProps, useSpring } from "../components/scene";
import { LABELS } from "../labels";
import { colors } from "../theme";

const CHIP_X = [420, 860, 1300];

export function Intro({ scene, locale }: SceneProps) {
  const frame = useCurrentFrame();
  const logo = useSpring(4, 10);
  const chipsAt = beat(scene, "intro-1", 0.55);
  const chips = [
    useSpring(chipsAt),
    useSpring(chipsAt + 8),
    useSpring(chipsAt + 16),
  ];
  const hops = [chipsAt + 30, chipsAt + 50];
  const landed = hops.filter((h) => frame >= h + 14).length;
  const hopping = hops.find((h) => frame >= h && frame < h + 14);
  const progress = hopping !== undefined ? (frame - hopping) / 14 : 0;
  const pipX =
    CHIP_X[landed] +
    (hopping !== undefined
      ? (CHIP_X[landed + 1] - CHIP_X[landed]) * progress
      : 0);
  const pipIn = useSpring(chipsAt + 20);
  const optionalAt = beat(scene, "intro-2", 0.1);
  const optional = useSpring(optionalAt, 10);
  const skipped = useSpring(optionalAt + 12, 20);
  const lastHop = hops[Math.max(0, landed - (hopping !== undefined ? 0 : 1))];
  return (
    <Paper>
      <div
        style={{
          position: "absolute",
          top: 250,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          transform: `scale(${logo})`,
        }}
      >
        <Img src={staticFile("brand/logo.svg")} style={{ width: 1100 }} />
      </div>
      {LABELS[locale].phases.map((name, i) => (
        <div
          key={name}
          style={{
            position: "absolute",
            left: CHIP_X[i] - 100,
            top: 640,
            width: 400,
            padding: "24px 0",
            whiteSpace: "nowrap",
            textAlign: "center",
            fontSize: 44,
            fontWeight: 700,
            background: "white",
            border: `5px solid ${colors.ink}`,
            borderRadius: 20,
            borderStyle: i < 2 && frame >= optionalAt + 12 ? "dashed" : "solid",
            borderColor: i < 2 && skipped > 0.5 ? colors.muted : colors.ink,
            transform: `scale(${chips[i]})`,
          }}
        >
          <span style={{ opacity: i < 2 ? 1 - 0.45 * skipped : 1 }}>
            <span style={{ color: colors.pip }}>{i + 1}</span> {name}
          </span>
          {i < 2 && (
            <div
              style={{
                position: "absolute",
                left: 190,
                top: -46,
                padding: "6px 18px",
                fontSize: 30,
                background: colors.notes[0],
                borderRadius: 8,
                boxShadow: "0 8px 16px -8px rgba(0,0,0,0.4)",
                transform: `scale(${optional}) rotate(${i ? 5 : -4}deg)`,
              }}
            >
              {LABELS[locale].optional}
            </div>
          )}
        </div>
      ))}
      <Pip
        size={110}
        squash={hopping !== undefined ? -0.2 : hopSquash(frame, lastHop)}
        style={{
          position: "absolute",
          left: pipX + 45,
          top: 520 + (hopping !== undefined ? hop(frame, hopping, 14, 80) : 0),
          opacity: pipIn,
        }}
      />
    </Paper>
  );
}
