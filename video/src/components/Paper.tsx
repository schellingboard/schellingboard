import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";

import { colors, fontFamily } from "../theme";

/** Squared paper: the schedule grid the logo is drawn from. */
export function Paper({ children }: { children?: ReactNode }) {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.paper,
        backgroundImage: `linear-gradient(${colors.gridLine} 2px, transparent 2px), linear-gradient(90deg, ${colors.gridLine} 2px, transparent 2px)`,
        backgroundSize: "120px 120px",
        backgroundPosition: "-1px -1px",
        fontFamily,
        color: colors.ink,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
