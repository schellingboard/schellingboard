import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { type Durations, LOCALES, type Script } from "../src/timeline";

export const videoRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);
export const repoRoot = path.join(videoRoot, "..");

export const audioDir = (locale: string, voice: string) =>
  path.join(videoRoot, "public/audio", locale, voice);

export function readScript(locale: string | undefined): Script {
  if (!LOCALES.includes(locale as never))
    throw new Error(`Locale must be one of ${LOCALES.join(", ")}.`);
  return JSON.parse(
    fs.readFileSync(path.join(videoRoot, "script", `${locale}.json`), "utf8")
  ) as Script;
}

/** Recorded line lengths, or undefined while a voice has no complete recording. */
export function readDurations(
  script: Script,
  voice: string
): Durations | undefined {
  const file = path.join(audioDir(script.locale, voice), "manifest.json");
  if (!fs.existsSync(file)) return undefined;
  const manifest = JSON.parse(fs.readFileSync(file, "utf8")) as Record<
    string,
    { seconds: number }
  >;
  if (script.lines.some((l) => !manifest[l.id])) return undefined;
  return Object.fromEntries(
    Object.entries(manifest).map(([id, { seconds }]) => [id, seconds])
  );
}
