// Gathers what one language's video needs into public/props/<locale>.json, and
// writes its subtitles (out/<locale>.srt, .vtt) and YouTube description
// (out/<locale>-description.txt). The English video also gets subtitles in
// every other language (out/en.<language>.srt), timed to its narration.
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
  LOCALES,
  SCENES,
  type Script,
  type Timeline,
} from "../src/timeline";
import type { ExplainerProps, ShotMeta } from "../src/types";
import { readDurations, readScript, repoRoot, videoRoot } from "./paths";

const MAX_CUE_CHARS = 84;
const MAX_ROW_CHARS = 42;
// Viewers of the other languages have their own video; only this one, which
// everyone else finds, carries subtitles in every language.
const SUBTITLE_HUB = "en";
// YouTube ignores the chapter list when one is shorter than this.
const MIN_CHAPTER_SECONDS = 10;

type Track = { file: string; download: string; credit: string };
const TRACKS = JSON.parse(
  fs.readFileSync(path.join(videoRoot, "music.json"), "utf8")
) as Track[];

// Han, kana and CJK punctuation: a row may break between any two of them, as
// such text has no spaces. Hangul has spaces, so it only counts as wide.
const CJ = "⺀-〿ぁ-㏿㐀-䶿一-鿿豈-﫿︰-﹏＀-｠";
const WIDE = new RegExp(`[${CJ}ᄀ-ᅟ가-힣￠-￦]`);
const CJ_COMMA = /[、，。！？；：]\s*$/;
const UNITS = new RegExp(
  `[「『（“]*[${CJ}][」』）”、，。！？；：…]*\\s*|[^\\s${CJ}]+\\s*|\\s+`,
  "g"
);

/** Display width: a CJK or Hangul character takes two columns. */
const width = (s: string) =>
  [...s].reduce((n, c) => n + (WIDE.test(c) ? 2 : 1), 0);

/** Splits a piece too long for one cue into parts of about equal width, after a comma where one is near. */
function balanced(piece: string): string[] {
  const units = piece.match(UNITS) ?? [piece];
  const parts = Math.ceil(width(piece) / MAX_CUE_CHARS);
  const target = width(piece) / parts;
  const out: string[] = [];
  let start = 0;
  while (out.length < parts - 1) {
    let best = -1;
    let bestScore = Infinity;
    let current = "";
    for (let i = start; i < units.length - 1; i++) {
      current += units[i];
      const w = width(current.trim());
      if (w > MAX_CUE_CHARS) break;
      const score =
        Math.abs(w - target) - (/[,、，]\s*$/.test(current) ? target / 3 : 0);
      if (score < bestScore) {
        best = i + 1;
        bestScore = score;
      }
    }
    if (best < 0) break;
    out.push(units.slice(start, best).join(""));
    start = best;
  }
  out.push(units.slice(start).join(""));
  return out;
}

/** Splits a line into cues of at most two subtitle rows, at sentence or clause ends. */
function cues(text: string): string[] {
  const pieces: string[] = [];
  for (const piece of text.match(
    /[^.!?…;:。！？；：]+[.!?…;:。！？；：]*["”“»」』]?\s*/g
  ) ?? [text]) {
    // demo.schellingboard.org or 1:1: no space after the stop, so no sentence end
    if (/[.:]$/.test(pieces[pieces.length - 1] ?? ""))
      pieces[pieces.length - 1] += piece;
    else pieces.push(piece);
  }
  const out: string[] = [];
  for (const piece of pieces) {
    const last = out[out.length - 1];
    const fits =
      width(last + piece) <=
      (width(piece) < 24 ? MAX_CUE_CHARS + 20 : MAX_CUE_CHARS);
    if (last && fits) out[out.length - 1] = last + piece;
    else if (width(piece) <= MAX_CUE_CHARS) out.push(piece);
    else out.push(...balanced(piece));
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

/**
 * Breaks a cue into two balanced rows. CJK text has no spaces, so it breaks
 * after punctuation, or stays on one slightly wider row rather than split a word.
 */
const rows = (cue: string) => {
  const total = width(cue);
  if (total <= MAX_ROW_CHARS) return cue;
  const units = cue.match(UNITS) ?? [cue];
  let best = -1;
  let bestGap = Infinity;
  let comma = -1;
  let commaWidest = Infinity;
  let before = "";
  for (let i = 1; i < units.length; i++) {
    before += units[i - 1];
    const left = width(before.trimEnd());
    const right = width(units.slice(i).join("").trim());
    if (Math.abs(left - total / 2) < bestGap) {
      best = i;
      bestGap = Math.abs(left - total / 2);
    }
    const widest = Math.max(left, right);
    if (
      CJ_COMMA.test(before) &&
      widest <= MAX_ROW_CHARS + 14 &&
      Math.min(left, right) >= total / 4 &&
      widest < commaWidest
    ) {
      comma = i;
      commaWidest = widest;
    }
  }
  const midWord = best > 0 && !/\s$/.test(units[best - 1]);
  if (comma < 0 && midWord && total <= MAX_ROW_CHARS + 14) return cue;
  const at = comma > 0 ? comma : best;
  if (at < 0) return cue;
  return `${units.slice(0, at).join("").trimEnd()}\n${units.slice(at).join("").trimStart()}`;
};

function subtitles(texts: Record<string, string>, timeline: Timeline) {
  const entries: { start: number; end: number; text: string }[] = [];
  for (const line of timeline.lines) {
    const parts = cues(texts[line.id]);
    const total = parts.reduce((n, p) => n + width(p), 0);
    let at = line.start;
    for (const part of parts) {
      const length = ((line.end - line.start) * width(part)) / total;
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

/**
 * Every other language's text for the hub video's lines: the narrated scripts,
 * then the subtitle-only ones in script/subtitles/<YouTube language code>.json.
 */
function translations(hub: Script): Record<string, Record<string, string>> {
  const all: Record<string, Record<string, string>> = {};
  for (const locale of LOCALES.filter((l) => l !== hub.locale))
    all[locale] = Object.fromEntries(
      readScript(locale).lines.map((l) => [l.id, l.text])
    );
  const dir = path.join(videoRoot, "script/subtitles");
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")))
    all[path.basename(file, ".json")] = (
      JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as {
        lines: Record<string, string>;
      }
    ).lines;
  for (const [language, texts] of Object.entries(all)) {
    const missing = hub.lines.filter((l) => !texts[l.id]).map((l) => l.id);
    if (missing.length)
      throw new Error(`${language} subtitles lack ${missing.join(", ")}`);
  }
  return all;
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
  const { srt, vtt } = subtitles(
    Object.fromEntries(script.lines.map((l) => [l.id, l.text])),
    timeline
  );
  fs.writeFileSync(path.join(out, `${script.locale}.srt`), srt);
  fs.writeFileSync(path.join(out, `${script.locale}.vtt`), vtt);
  if (script.locale === SUBTITLE_HUB)
    for (const [language, texts] of Object.entries(translations(script)))
      fs.writeFileSync(
        path.join(out, `${script.locale}.${language}.srt`),
        subtitles(texts, timeline).srt
      );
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
