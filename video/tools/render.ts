// Renders one language's video and masters its audio to YouTube's loudness.
// Run prepare.ts first.
//
//   bun tools/render.ts en                  # out/en.mp4
//   bun tools/render.ts en out/en-v6.mp4    # another file

import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

import { LOCALES } from "../src/timeline";
import { videoRoot } from "./paths";

// YouTube turns louder videos down to about -14 LUFS but never turns quieter
// ones up. -1 dBTP leaves room for the overshoot of its lossy re-encode.
const LOUDNORM = "I=-14:TP=-1:LRA=11";

function measure(file: string) {
  const { stderr } = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-nostats",
      "-i",
      file,
      "-af",
      `loudnorm=${LOUDNORM}:print_format=json`,
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" }
  );
  const json = stderr.slice(
    stderr.lastIndexOf("{"),
    stderr.lastIndexOf("}") + 1
  );
  return JSON.parse(json) as Record<string, string>;
}

function main() {
  const [locale, target] = process.argv.slice(2);
  if (!LOCALES.includes(locale as never))
    throw new Error(`Locale must be one of ${LOCALES.join(", ")}.`);
  const output = path.resolve(
    target ?? path.join(videoRoot, "out", `${locale}.mp4`)
  );
  const raw = output.replace(/\.mp4$/, "") + "-unmastered.mp4";

  execFileSync("bun", ["x", "remotion", "render", `Explainer-${locale}`, raw], {
    cwd: videoRoot,
    stdio: "inherit",
  });

  const m = measure(raw);
  // Second pass with the measured values: loudnorm then applies one linear gain
  // instead of compressing the voice dynamically.
  const filter =
    `loudnorm=${LOUDNORM}:linear=true` +
    `:measured_I=${m.input_i}:measured_TP=${m.input_tp}` +
    `:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}` +
    `:offset=${m.target_offset}`;
  execFileSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-i",
      raw,
      "-c:v",
      "copy",
      "-af",
      filter,
      "-ar",
      "48000",
      "-c:a",
      "aac",
      "-b:a",
      "320k",
      output,
    ],
    { stdio: "inherit" }
  );
  fs.rmSync(raw);

  const after = measure(output);
  console.log(
    `${path.relative(process.cwd(), output)}: ${m.input_i} → ${after.input_i} LUFS, true peak ${after.input_tp} dBTP`
  );
}

main();
