import type { ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";

import { PhoneFrame, TvFrame } from "../components/Frames";
import { Paper } from "../components/Paper";
import { Pip } from "../components/Pip";
import {
  beat,
  Browser,
  Centered,
  PhaseTag,
  type SceneProps,
  useSpring,
} from "../components/scene";
import { ShotView } from "../components/ShotView";
import { LABELS } from "../labels";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Pip peeking up from the bottom right corner, ducking away again at `until`. */
function Peek({
  from,
  until,
  mood = "happy",
}: {
  from: number;
  until: number;
  mood?: "happy" | "surprised" | "worried";
}) {
  const frame = useCurrentFrame();
  const up = interpolate(
    frame,
    [from, from + 10, until - 10, until],
    [0, 1, 1, 0],
    clamp
  );
  return (
    <Pip
      size={170}
      mood={mood}
      look={[-0.8, -0.5]}
      style={{
        position: "absolute",
        right: 40,
        bottom: -60 + up * -10 - (1 - up) * 160,
        transform: `rotate(${-12 * up}deg)`,
      }}
    />
  );
}

function Badge({ at, children }: { at: number; children: ReactNode }) {
  const pop = useSpring(at, 9);
  return (
    <div
      style={{
        position: "absolute",
        right: 120,
        top: 150,
        padding: "22px 34px",
        background: "white",
        border: `6px solid ${colors.ink}`,
        borderRadius: 28,
        fontSize: 70,
        boxShadow: "0 20px 40px -20px rgba(0,0,0,0.4)",
        transform: `scale(${pop}) rotate(4deg)`,
        display: "flex",
        gap: 22,
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
}

export function Propose({ scene, locale, shots }: SceneProps) {
  const click = beat(scene, "propose-1", 0.25);
  const form = click + 22;
  const ideas = beat(scene, "propose-1", 0.7);
  const ideasClick = ideas - 24;
  const host = beat(scene, "propose-2");
  const comments = beat(scene, "propose-3");
  return (
    <Paper>
      <PhaseTag locale={locale} n={1} />
      <Centered>
        <Browser
          shots={shots}
          locale={locale}
          clips={[
            {
              shot: "proposals",
              from: 0,
              cursor: [
                { at: 10, on: "ideas" },
                { at: click - 18, on: "add", click: true },
              ],
            },
            {
              shot: "proposal-form",
              from: form,
              camera: [
                { at: form },
                { at: form + 12, on: "title", zoom: 1.5 },
                { at: ideasClick - 8, on: "ideas", zoom: 1.3 },
              ],
              cursor: [
                { at: form + 12, on: "title" },
                { at: ideasClick, on: "ideas", click: true },
              ],
            },
            {
              shot: "proposal-ideas",
              from: ideas,
              camera: [{ at: ideas, on: "dialog", zoom: 1.3 }],
            },
            {
              shot: "proposals",
              from: host,
              cursor: [{ at: host, on: "hostWanted", click: true }],
            },
            {
              shot: "host-wanted",
              from: host + 24,
              camera: [
                { at: host + 24 },
                { at: host + 50, on: "firstRow", zoom: 1.25 },
              ],
              cursor: [{ at: host + 24, on: "hostWanted" }],
            },
            {
              shot: "proposal-comments",
              from: comments,
              camera: [
                { at: comments },
                { at: comments + 20, on: "comments", zoom: 1.4 },
              ],
            },
          ]}
        />
      </Centered>
      <Peek from={host + 54} until={comments} mood="surprised" />
    </Paper>
  );
}

export function Vote({ scene, locale, shots }: SceneProps) {
  const choices = beat(scene, "vote-1", 0.5);
  const pick = beat(scene, "vote-1", 0.85);
  const hidden = beat(scene, "vote-2");
  const privacy = beat(scene, "vote-2", 0.62);
  const frame = useCurrentFrame();
  return (
    <Paper>
      <PhaseTag locale={locale} n={2} />
      <Centered>
        <Browser
          shots={shots}
          locale={locale}
          clips={[
            {
              shot: "quick-voting",
              from: 0,
              camera: [{ at: 0 }, { at: 40, on: "maybe", zoom: 1.7 }],
              cursor: [
                { at: 30, on: "comments" },
                { at: choices - 18, on: "interested" },
                { at: choices + 4, on: "maybe" },
                { at: choices + 26, on: "skip" },
                { at: pick - 18, on: "interested", click: true },
              ],
            },
            {
              shot: "quick-voting-next",
              from: pick + 4,
              camera: [
                { at: pick + 4, on: "maybe", zoom: 1.7 },
                { at: pick + 14 },
              ],
              cursor: [{ at: pick + 4, on: "interested" }],
            },
            {
              shot: "proposals-vote",
              from: hidden,
              camera: [
                { at: hidden },
                { at: hidden + 20, on: "vote", zoom: 1.4 },
              ],
            },
          ]}
        />
      </Centered>
      <Badge at={hidden + 20}>
        <span>❤️ ?</span>
        <span>⭐ ?</span>
        <span>👋 ?</span>
        <span>🔒</span>
      </Badge>
      {frame >= privacy && <Peek from={privacy} until={scene.duration + 20} />}
    </Paper>
  );
}

export function Schedule({ scene, locale, shots }: SceneProps) {
  const rsvp = beat(scene, "schedule-2");
  const mine = beat(scene, "schedule-3");
  const clash = beat(scene, "schedule-3", 0.35);
  const lunch = beat(scene, "schedule-3", 0.65);
  return (
    <Paper>
      <PhaseTag locale={locale} n={3} />
      <Centered>
        <Browser
          shots={shots}
          locale={locale}
          clips={[
            {
              shot: "schedule",
              from: 0,
              camera: [
                { at: 0 },
                {
                  at: beat(scene, "schedule-1", 0.5),
                  on: "session",
                  zoom: 1.4,
                },
              ],
              cursor: [{ at: rsvp - 40, on: "session", click: true }],
            },
            {
              shot: "session",
              from: rsvp,
              camera: [{ at: rsvp }, { at: rsvp + 10, on: "title", zoom: 1.6 }],
              cursor: [{ at: rsvp + 10, on: "rsvp", click: true }],
            },
            {
              shot: "session-rsvp",
              from: rsvp + 32,
              camera: [{ at: rsvp + 32, on: "title", zoom: 1.6 }],
              cursor: [{ at: rsvp + 32, on: "rsvp" }],
            },
            {
              shot: "schedule-top",
              from: mine - 24,
              cursor: [{ at: mine - 24, on: "mySchedule", click: true }],
            },
            {
              shot: "my-schedule",
              from: mine,
              camera: [
                { at: mine + 10 },
                { at: mine + 30, on: "session", zoom: 1.3 },
              ],
              cursor: [{ at: mine, on: "mySchedule" }],
            },
            {
              shot: "my-schedule-later",
              from: clash,
              camera: [
                { at: clash, on: "clash", zoom: 1.5 },
                { at: lunch, on: "lunch", zoom: 1.15 },
              ],
            },
          ]}
        />
      </Centered>
      <Badge at={rsvp + 40}>
        <span style={{ color: "#16a34a", fontSize: 50, fontWeight: 800 }}>
          ● {LABELS[locale].live}
        </span>
      </Badge>
    </Paper>
  );
}

export function Meet({ scene, locale, shots }: SceneProps) {
  const grid = beat(scene, "meet-1", 0.5);
  const book = grid + 30;
  return (
    <Paper>
      <Centered>
        <Browser
          shots={shots}
          locale={locale}
          clips={[
            {
              shot: "availability",
              from: 0,
              camera: [
                { at: 0, on: "heading", zoom: 1.4 },
                { at: 30, zoom: 1.2, on: "heading" },
              ],
            },
            {
              shot: "book-grid",
              from: grid,
              camera: [{ at: grid, on: "slot", zoom: 1.3 }],
              cursor: [
                { at: grid, on: "slot" },
                { at: grid + 6, on: "slot", click: true },
              ],
            },
            {
              shot: "book-from-grid",
              from: book,
              camera: [{ at: book }, { at: book + 20, zoom: 1.25 }],
            },
          ]}
        />
      </Centered>
      <Peek from={book + 20} until={scene.duration + 20} />
    </Paper>
  );
}

function NoWifi({ at }: { at: number }) {
  const pop = useSpring(at, 9);
  return (
    <svg
      width="160"
      height="160"
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        left: 600,
        top: 170,
        transform: `scale(${pop})`,
      }}
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="white"
        stroke={colors.ink}
        strokeWidth="5"
      />
      <g fill="none" stroke={colors.ink} strokeWidth="6" strokeLinecap="round">
        <path d="M24 46 Q50 24 76 46" />
        <path d="M33 56 Q50 42 67 56" />
      </g>
      <circle cx="50" cy="67" r="5" fill={colors.ink} />
      <path
        d="M22 78 L78 22"
        stroke={colors.pip}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Venue({ scene, locale, shots }: SceneProps) {
  const phone = shots[`${locale}/mobile-schedule`];
  const kiosk = shots[`${locale}/kiosk`];
  const phoneIn = useSpring(4);
  const wifi = beat(scene, "venue-1", 0.3);
  const tvAt = beat(scene, "venue-1", 0.5);
  const tvIn = useSpring(tvAt);
  return (
    <Paper>
      <PhoneFrame
        style={{
          position: "absolute",
          left: 220,
          top: 120,
          transform: `translateY(${(1 - phoneIn) * 900}px) rotate(-4deg)`,
        }}
      >
        <ShotView meta={phone} width={380} />
      </PhoneFrame>
      <NoWifi at={wifi} />
      <TvFrame
        style={{
          position: "absolute",
          left: 780,
          top: 200,
          transform: `scale(${tvIn})`,
        }}
      >
        <ShotView
          meta={kiosk}
          width={1000}
          camera={[{ at: tvAt }, { at: tvAt + 30, zoom: 1.3 }]}
        />
      </TvFrame>
    </Paper>
  );
}

export function Org({ scene, locale, shots }: SceneProps) {
  const stats = beat(scene, "org-1", 0.45);
  const events = beat(scene, "org-1", 0.72);
  return (
    <Paper>
      <Centered>
        <Browser
          shots={shots}
          locale={locale}
          clips={[
            { shot: "admin-event", from: 0 },
            { shot: "admin-statistics", from: stats },
            { shot: "home", from: events },
          ]}
        />
      </Centered>
      <Peek from={events} until={scene.duration + 20} />
    </Paper>
  );
}
