import { Img, staticFile } from "remotion";

import { BrowserFrame } from "./components/Frames";
import { Paper } from "./components/Paper";
import { Pip } from "./components/Pip";
import { LABELS } from "./labels";
import { colors } from "./theme";
import type { Locale } from "./timeline";

// The schedule from Main Hall to Garden Terrace, room photos and first sessions.
const CROP = { x: 300, y: 245, width: 1090, height: 835 };
const SHOT_SCALE = 0.7;

export function Thumbnail({ locale }: { locale: Locale }) {
  const labels = LABELS[locale];
  const longest = Math.max(...labels.phases.map((p) => p.length));
  // Montserrat ExtraBold averages ~0.62em a letter; the words end before the window.
  const fontSize = Math.min(84, Math.floor(440 / (0.62 * longest)));
  return (
    <Paper>
      <div
        style={{
          position: "absolute",
          left: 664,
          top: 150,
          transform: "rotate(2.5deg)",
        }}
      >
        <BrowserFrame
          style={{
            width: CROP.width * SHOT_SCALE,
            height: 40 + CROP.height * SHOT_SCALE,
          }}
        >
          <div
            style={{
              width: CROP.width * SHOT_SCALE,
              height: CROP.height * SHOT_SCALE,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Img
              src={staticFile(`shots/${locale}/schedule.png`)}
              style={{
                position: "absolute",
                width: 1920 * SHOT_SCALE,
                left: -CROP.x * SHOT_SCALE,
                top: -CROP.y * SHOT_SCALE,
              }}
            />
          </div>
        </BrowserFrame>
        <Pip
          size={124}
          look={[-1, 0.3]}
          style={{ position: "absolute", left: 330, top: -112 }}
        />
      </div>

      <Img
        src={staticFile("brand/logo.svg")}
        style={{ position: "absolute", left: 64, top: 56, height: 54 }}
      />

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 168,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {labels.phases.map((phase, i) => (
          <div
            key={phase}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontSize,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                flexShrink: 0,
                borderRadius: 18,
                background: colors.pip,
                color: "white",
                fontSize: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </div>
            {phase}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 56,
          padding: "12px 24px",
          borderRadius: 999,
          border: `4px solid ${colors.ink}`,
          background: "white",
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        {labels.openSource}
      </div>
    </Paper>
  );
}
