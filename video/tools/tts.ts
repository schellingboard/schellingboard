// Speaks the script with a cloud TTS voice into public/audio/<locale>/<provider>-<voice>/.
//
//   bun tools/tts.ts google en                    # the voice named in script/en.json
//   bun tools/tts.ts google de --voice de-DE-Chirp3-HD-Kore --only hook-1,hook-2
//   bun tools/tts.ts gemini de                    # Gemini TTS on Vertex AI
//   bun tools/tts.ts elevenlabs en
//   bun tools/tts.ts voices google de-DE          # list the voices for a language
//
// Google and Gemini: GOOGLE_TTS_PROXY (a running tools/tts-proxy.ts), or
// GOOGLE_ACCESS_TOKEN with GOOGLE_CLOUD_PROJECT; Google also takes
// GOOGLE_TTS_API_KEY. ElevenLabs: ELEVENLABS_API_KEY.

import { execFileSync } from "child_process";
import { createHash } from "crypto";
import fs from "fs";
import path from "path";

import type { Script } from "../src/timeline";
import { audioDir, readScript, videoRoot } from "./paths";

type Provider = "google" | "gemini" | "elevenlabs";

const GEMINI_MODEL = "gemini-3.8-flash-tts";
const GEMINI_STYLE =
  "A warm, upbeat narrator of a short product explainer video: friendly and clear, at a lively but unhurried pace.";
// Without these, Gemini defaults to Latin American Spanish and Brazilian Portuguese.
const GEMINI_ACCENTS: Record<string, string> = {
  "es-ES": " Speak Castilian Spanish with a standard accent from Spain.",
  "pt-PT": " Speak European Portuguese with a standard accent from Portugal.",
};
const geminiStyle = (locale: string) =>
  GEMINI_STYLE + (GEMINI_ACCENTS[locale] ?? "");

const env = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}.`);
  return value;
};

function googleRequest(url: string, init: RequestInit = {}) {
  const proxy = process.env.GOOGLE_TTS_PROXY;
  if (proxy) {
    const u = new URL(url);
    return fetch(new URL(u.pathname + u.search, proxy), {
      ...init,
      headers: { "content-type": "application/json" },
    });
  }
  const key = process.env.GOOGLE_TTS_API_KEY;
  const headers: Record<string, string> = {
    "content-type": "application/json",
  };
  if (!key) {
    headers.authorization = `Bearer ${env("GOOGLE_ACCESS_TOKEN")}`;
    headers["x-goog-user-project"] = env("GOOGLE_CLOUD_PROJECT");
  }
  const u = new URL(url);
  if (key) u.searchParams.set("key", key);
  return fetch(u, { ...init, headers });
}

async function checked(res: Response) {
  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
  return res;
}

const synthesize: Record<
  Provider,
  (text: string, voice: string, locale: string) => Promise<Buffer>
> = {
  async google(text, voice) {
    const languageCode = voice.split("-").slice(0, 2).join("-");
    const res = await checked(
      await googleRequest(
        "https://texttospeech.googleapis.com/v1/text:synthesize",
        {
          method: "POST",
          body: JSON.stringify({
            input: { text },
            voice: { languageCode, name: voice },
            audioConfig: { audioEncoding: "MP3", sampleRateHertz: 48000 },
          }),
        }
      )
    );
    const { audioContent } = (await res.json()) as { audioContent: string };
    return Buffer.from(audioContent, "base64");
  },
  async gemini(text, voice, locale) {
    // The proxy fills in its own project for "_".
    const project = process.env.GOOGLE_TTS_PROXY
      ? "_"
      : env("GOOGLE_CLOUD_PROJECT");
    const res = await checked(
      await googleRequest(
        `https://aiplatform.googleapis.com/v1/projects/${project}/locations/global/publishers/google/models/${GEMINI_MODEL}:generateContent`,
        {
          method: "POST",
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  { text, speechMetadata: { style: geminiStyle(locale) } },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: { voice },
                ...(locale in GEMINI_ACCENTS && { languageCode: locale }),
              },
            },
          }),
        }
      )
    );
    const body = (await res.json()) as {
      candidates: { content: { parts: { inlineData?: { data: string } }[] } }[];
    };
    const wav = body.candidates[0].content.parts.find((p) => p.inlineData)
      ?.inlineData?.data;
    if (!wav) throw new Error(`No audio in ${JSON.stringify(body)}`);
    return execFileSync(
      "ffmpeg",
      ["-v", "error", "-i", "pipe:0", "-b:a", "192k", "-f", "mp3", "pipe:1"],
      { input: Buffer.from(wav, "base64"), maxBuffer: 1 << 28 }
    );
  },
  async elevenlabs(text, voice) {
    const res = await checked(
      await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "xi-api-key": env("ELEVENLABS_API_KEY"),
          },
          body: JSON.stringify({ text, model_id: "eleven_multilingual_v2" }),
        }
      )
    );
    return Buffer.from(await res.arrayBuffer());
  },
};

async function listVoices(provider: Provider, language: string) {
  if (provider !== "google") throw new Error("Only Google voices are listed.");
  const res = await checked(
    await googleRequest(
      `https://texttospeech.googleapis.com/v1/voices?languageCode=${language}`
    )
  );
  const { voices } = (await res.json()) as {
    voices: { name: string; ssmlGender: string }[];
  };
  for (const v of voices.sort((a, b) => a.name.localeCompare(b.name)))
    console.log(`${v.name}\t${v.ssmlGender}`);
}

const seconds = (file: string) =>
  Number(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "csv=p=0",
      file,
    ])
      .toString()
      .trim()
  );

type Manifest = Record<string, { seconds: number; hash: string }>;

async function speak(
  provider: Provider,
  script: Script,
  voice: string,
  only: string[] | undefined
) {
  const dir = audioDir(script.locale, `${provider}-${voice}`);
  fs.mkdirSync(dir, { recursive: true });
  const manifestFile = path.join(dir, "manifest.json");
  const manifest: Manifest = fs.existsSync(manifestFile)
    ? (JSON.parse(fs.readFileSync(manifestFile, "utf8")) as Manifest)
    : {};
  for (const line of script.lines) {
    if (only && !only.includes(line.id)) continue;
    const text = line.say ?? line.text;
    const hash = createHash("sha256")
      .update(
        `${provider}\n${provider === "gemini" ? `${GEMINI_MODEL}\n${geminiStyle(script.locale)}\n` : ""}${voice}\n${text}`
      )
      .digest("hex")
      .slice(0, 16);
    const file = path.join(dir, `${line.id}.mp3`);
    if (manifest[line.id]?.hash === hash && fs.existsSync(file)) continue;
    process.stdout.write(`${line.id} … `);
    fs.writeFileSync(
      file,
      await synthesize[provider](text, voice, script.locale)
    );
    manifest[line.id] = { seconds: seconds(file), hash };
    fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + "\n");
    console.log(`${manifest[line.id].seconds.toFixed(1)}s`);
  }
  console.log(`Written to ${path.relative(videoRoot, dir)}`);
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const flag = (name: string) => {
    const i = rest.indexOf(name);
    return i >= 0 ? rest[i + 1] : undefined;
  };
  if (command === "voices") {
    await listVoices(rest[0] as Provider, rest[1] ?? "en-US");
    return;
  }
  const provider = command as Provider;
  if (!(provider in synthesize))
    throw new Error(
      "Usage: bun tools/tts.ts google|gemini|elevenlabs <locale> …"
    );
  const script = readScript(rest[0]);
  const voice = flag("--voice") ?? script.voices[provider];
  await speak(provider, script, voice, flag("--only")?.split(","));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
