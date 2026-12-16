export const FPS = 30;
export const LOCALES = ["en", "de", "es-ES", "pt-PT"] as const;
export type Locale = (typeof LOCALES)[number];

export type ScriptLine = { id: string; text: string; say?: string };
export type Script = {
  youtube?: {
    description: string[];
    chapters: Partial<Record<SceneId, string>>;
  };
  locale: Locale;
  voices: Record<string, string>;
  lines: ScriptLine[];
};

export const SCENES = [
  { id: "hook", lines: ["hook-1", "hook-2", "hook-3"] },
  { id: "problem", lines: ["problem-1"] },
  { id: "intro", lines: ["intro-1", "intro-2"] },
  { id: "propose", lines: ["propose-1", "propose-2", "propose-3"] },
  { id: "vote", lines: ["vote-1", "vote-2"] },
  { id: "schedule", lines: ["schedule-1", "schedule-2", "schedule-3"] },
  { id: "meet", lines: ["meet-1"] },
  { id: "venue", lines: ["venue-1"] },
  { id: "org", lines: ["org-1"] },
  { id: "outro", lines: ["outro-more", "outro-1", "outro-2"] },
] as const;
export type SceneId = (typeof SCENES)[number]["id"];

const SCENE_LEAD = 0.5;
const LINE_GAP = 0.4;
const SCENE_TAIL = 0.6;
// Room for YouTube's end screen, which needs the last 5–20 seconds.
const OUTRO_HOLD = 10;

// Without recorded audio, a draft still gets plausible timing from text length.
const CHARS_PER_SECOND = 15;

export type Durations = Record<string, number>;

export type LineTiming = { id: string; start: number; end: number };
export type SceneTiming = {
  id: SceneId;
  from: number;
  duration: number;
  lines: Record<string, { start: number; end: number }>;
};
export type Timeline = {
  frames: number;
  scenes: SceneTiming[];
  lines: LineTiming[];
};

export const estimateDurations = (script: Script): Durations =>
  Object.fromEntries(
    script.lines.map((l) => [l.id, (l.say ?? l.text).length / CHARS_PER_SECOND])
  );

const toFrames = (seconds: number) => Math.round(seconds * FPS);

export function buildTimeline(durations: Durations): Timeline {
  const scenes: SceneTiming[] = [];
  const lines: LineTiming[] = [];
  let cursor = 0;
  for (const scene of SCENES) {
    const from = cursor;
    const local: SceneTiming["lines"] = {};
    let t = toFrames(SCENE_LEAD);
    scene.lines.forEach((id, i) => {
      const d = durations[id];
      if (d === undefined) throw new Error(`No duration for line ${id}`);
      if (i > 0) t += toFrames(LINE_GAP);
      local[id] = { start: t, end: t + toFrames(d) };
      lines.push({ id, start: from + t, end: from + t + toFrames(d) });
      t += toFrames(d);
    });
    t += toFrames(scene.id === "outro" ? OUTRO_HOLD : SCENE_TAIL);
    scenes.push({ id: scene.id, from, duration: t, lines: local });
    cursor += t;
  }
  return { frames: cursor, scenes, lines };
}
