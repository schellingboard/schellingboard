import type { CSSProperties, ReactNode } from "react";

import { colors } from "../theme";

const shadow = "0 30px 60px -20px rgba(40, 30, 20, 0.35)";

export function BrowserFrame({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        borderRadius: 18,
        overflow: "hidden",
        background: "white",
        border: `3px solid ${colors.ink}`,
        boxShadow: shadow,
        ...style,
      }}
    >
      <div
        style={{
          height: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          paddingLeft: 18,
          borderBottom: `3px solid ${colors.ink}`,
          background: colors.paper,
        }}
      >
        {[colors.pip, "#f4c542", "#5cb85c"].map((c) => (
          <div
            key={c}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: c,
              border: `2px solid ${colors.ink}`,
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        padding: "26px 12px",
        borderRadius: 46,
        background: colors.ink,
        boxShadow: shadow,
        ...style,
      }}
    >
      <div style={{ borderRadius: 18, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

export function TvFrame({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      <div
        style={{
          padding: 16,
          borderRadius: 14,
          background: colors.ink,
          boxShadow: shadow,
        }}
      >
        {children}
      </div>
      <div style={{ width: 30, height: 50, background: colors.ink }} />
      <div
        style={{
          width: 220,
          height: 14,
          borderRadius: 7,
          background: colors.ink,
        }}
      />
    </div>
  );
}
