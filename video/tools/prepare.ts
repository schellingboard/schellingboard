// Gathers what one language's video needs into public/props/<locale>.json, and
// writes its subtitles (out/<locale>.srt, .vtt) and YouTube description
// (out/<locale>-description.txt).
//
//   bun tools/prepare.ts en                          # the script's first voice
//   bun tools/prepare.ts de --voice elevenlabs-<id>  # another recording
//   bun tools/prepare.ts en --silent                 # timing estimated from text
//   bun tools/prepare.ts en --music simplicity.mp3   # a track from music.json, or none

import fs from "fs";
import path from "path";

import {
  buildTimeline,
  estimateDurations,
  FPS,
  SCENES,
  type Script,
  type Timeline,
} from "../src/timeline";
import type { ExplainerProps, ShotMeta } from "../src/types";
import { readDurations, readScript, repoRoot, videoRoot } from "./paths";

const MAX_CUE_CHARS = 84;
// YouTube ignores the chapter list when one is shorter than this.
const MIN_CHAPTER_SECONDS = 10;

type Track = { file: string; download: string; credit: string };
const TRACKS = JSON.parse(
  fs.readFileSync(path.join(videoRoot, "music.json"), "utf8")
) as Track[];

/** Splits a line into cues of at most two subtitle rows, at sentence or clause ends. */
function cues(text: string): string[] {
  const pieces = text.match(/[^.!?…;:]+[.!?…;:]*["”“»]?\s*/g) ?? [text];
  const out: string[] = [];
  for (const piece of pieces) {
    const last = out[out.length - 1];
    const fits =
      (last + piece).length <=
      (piece.length < 24 ? MAX_CUE_CHARS + 20 : MAX_CUE_CHARS);
    if (last && fits) out[out.length - 1] = `${last.trimEnd()} ${piece}`;
    else if (piece.length <= MAX_CUE_CHARS) out.push(piece);
    else {
      const words = piece.split(" ");
      let current = "";
      for (const word of words) {
        if ((current + " " + word).trim().length > MAX_CUE_CHARS) {
          out.push(current);
          current = word;
        } else current = (current + " " + word).trim();
      }
      out.push(current);
    }
  }
  return out.map((c) => c.trim()).filter(Boolean);
}

const stamp = (frame: number, sep: string) => {
  const ms = Math.round((frame / FPS) * 1000);
  const pad = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(
    Math.floor(ms / 1000) % 60
  )}${sep}${pad(ms % 1000, 3)}`;
};

/** Breaks a cue into two balanced rows. */
const rows = (cue: string) => {
  if (cue.length <= 42) return cue;
  const mid = cue.length / 2;
  let best = -1;
  for (let i = 0; i < cue.length; i++)
    if (
      cue[i] === " " &&
      (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))
    )
      best = i;
  return best < 0 ? cue : `${cue.slice(0, best)}\n${cue.slice(best + 1)}`;
};

function subtitles(script: Script, timeline: Timeline) {
  const entries: { start: number; end: number; text: string }[] = [];
  for (const line of timeline.lines) {
    const text = script.lines.find((l) => l.id === line.id)!.text;
    const parts = cues(text);
    const total = parts.reduce((n, p) => n + p.length, 0);
    let at = line.start;
    for (const part of parts) {
      const length = ((line.end - line.start) * part.length) / total;
      entries.push({
        start: Math.round(at),
        end: Math.round(at + length),
        text: rows(part),
      });
      at += length;
    }
  }
  const srt = entries
    .map(
      (e, i) =>
        `${i + 1}\n${stamp(e.start, ",")} --> ${stamp(e.end, ",")}\n${e.text}\n`
    )
    .join("\n");
  const vtt =
    "WEBVTT\n\n" +
    entries
      .map(
        (e) => `${stamp(e.start, ".")} --> ${stamp(e.end, ".")}\n${e.text}\n`
      )
      .join("\n");
  return { srt, vtt };
}

const clock = (frame: number) => {
  const s = Math.floor(frame / FPS);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

function description(
  script: Script,
  timeline: Timeline,
  track: Track | undefined
) {
  const youtube = script.youtube;
  if (!youtube) throw new Error(`script/${script.locale}.json has no youtube`);
  const starts = timeline.scenes.filter((s) => youtube.chapters[s.id]);
  if (starts[0]?.from !== 0)
    throw new Error(`The first chapter must start at ${SCENES[0].id}`);
  const chapters = starts.map((scene, i) => {
    const end = starts[i + 1]?.from ?? timeline.frames;
    if ((end - scene.from) / FPS < MIN_CHAPTER_SECONDS)
      throw new Error(`Chapter ${scene.id} is under ${MIN_CHAPTER_SECONDS}s`);
    return `${clock(scene.from)} ${youtube.chapters[scene.id]}`;
  });
  return youtube.description
    .flatMap((line) =>
      line === "{chapters}"
        ? chapters
        : line === "{music}"
          ? track
            ? [track.credit]
            : []
          : [line]
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function readShots(locale: string): Record<string, ShotMeta> {
  const dir = path.join(videoRoot, "public/shots", locale);
  if (!fs.existsSync(dir))
    throw new Error(`No shots for ${locale}: run tools/capture.ts.`);
  const shots: Record<string, ShotMeta> = {};
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const name = file.replace(/\.json$/, "");
    const meta = JSON.parse(
      fs.readFileSync(path.join(dir, file), "utf8")
    ) as Omit<ShotMeta, "file">;
    shots[`${locale}/${name}`] = {
      ...meta,
      file: `shots/${locale}/${name}.png`,
    };
  }
  return shots;
}

function main() {
  const args = process.argv.slice(2);
  const script = readScript(args[0]);
  const flag = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const [provider, name] = Object.entries(script.voices)[0];
  const voice = flag("--voice") ?? `${provider}-${name}`;
  const silent = args.includes("--silent");
  const recorded = silent ? undefined : readDurations(script, voice);
  if (!silent && !recorded)
    throw new Error(
      `No complete recording in public/audio/${script.locale}/${voice}; use --silent for a draft.`
    );
  const timeline = buildTimeline(recorded ?? estimateDurations(script));
  const musicFlag = flag("--music") ?? TRACKS[0].file;
  const track =
    musicFlag === "none" ? undefined : TRACKS.find((t) => t.file === musicFlag);
  if (musicFlag !== "none" && !track)
    throw new Error(`${musicFlag} is not in music.json`);
  if (track && !fs.existsSync(path.join(videoRoot, "public/music", track.file)))
    throw new Error(
      `Missing public/music/${track.file}. Download it:\n  curl -L -o public/music/${track.file} "${track.download}"`
    );

  const props: ExplainerProps = {
    locale: script.locale,
    timeline,
    audio: recorded ? `audio/${script.locale}/${voice}` : null,
    music: track ? `music/${track.file}` : null,
    shots: readShots(script.locale),
  };
  const brand = path.join(videoRoot, "public/brand");
  fs.mkdirSync(brand, { recursive: true });
  for (const logo of ["logo.svg", "wordmark.svg"])
    fs.copyFileSync(
      path.join(repoRoot, "docs/logo", logo),
      path.join(brand, logo)
    );
  fs.mkdirSync(path.join(videoRoot, "public/props"), { recursive: true });
  fs.writeFileSync(
    path.join(videoRoot, "public/props", `${script.locale}.json`),
    JSON.stringify(props)
  );
  const out = path.join(videoRoot, "out");
  fs.mkdirSync(out, { recursive: true });
  const { srt, vtt } = subtitles(script, timeline);
  fs.writeFileSync(path.join(out, `${script.locale}.srt`), srt);
  fs.writeFileSync(path.join(out, `${script.locale}.vtt`), vtt);
  fs.writeFileSync(
    path.join(out, `${script.locale}-description.txt`),
    description(script, timeline, track) + "\n"
  );
  console.log(
    `${script.locale}: ${(timeline.frames / FPS).toFixed(1)}s, ${
      recorded ? voice : "silent draft"
    }${props.music ? `, music ${props.music}` : ", no music"}`
  );
}

main();
