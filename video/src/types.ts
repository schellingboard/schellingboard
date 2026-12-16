import type { Locale, Timeline } from "./timeline";

export type Box = { x: number; y: number; width: number; height: number };

export type ShotMeta = {
  file: string;
  width: number;
  height: number;
  boxes: Record<string, Box>;
};

export type Labels = {
  phases: [string, string, string];
  phase: string;
  schellingPoint: string;
  openSource: string;
  live: string;
  optional: string;
};

export type ExplainerProps = {
  locale: Locale;
  timeline: Timeline;
  /** Folder under public/ with one mp3 per line; null renders a silent draft. */
  audio: string | null;
  music: string | null;
  shots: Record<string, ShotMeta>;
};
