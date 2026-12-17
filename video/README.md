# Explainer video

A ~3-minute explainer for YouTube in English, German, Spanish and Portuguese, built with
[Remotion](https://www.remotion.dev). Everything is generated: the narration from `script/*.json`,
the app screens from the seeded screenshot server, the subtitles from the script's timing. Rebuild
after a UI change instead of editing by hand.

Remotion is free for individuals and companies of up to three people; check its
[license](https://www.remotion.dev/license) before a larger organisation renders the video.

## Steps

```sh
cd video && bun install

# 1. App screens, in every language (the server seeds a throwaway database)
make screenshots ARGS=--serve                # from the repo root, in another terminal; prints the URL
SCREENSHOTS_URL=http://localhost:PORT bun x tsx tools/capture.ts

# 2. Narration (see "Voices")
GOOGLE_ACCESS_TOKEN=$(gcloud auth print-access-token) GOOGLE_CLOUD_PROJECT=my-project \
  bun tools/tts.ts google en

# 3. Props, timing, subtitles and the YouTube description (out/<locale>*)
bun tools/prepare.ts en            # add --silent for a draft without narration

# 4. Preview or render
bun x remotion studio
bun tools/render.ts en              # out/en.mp4, audio mastered to -14 LUFS for YouTube
# A silent draft with burned-in subtitles
ffmpeg -i out/draft-en.mp4 -vf subtitles=out/en.srt out/draft-en-subs.mp4
```

`tools/sign-in.ts` copies the E2E sign-in helpers, so this package needs nothing from the root
install. If the app's sign-in changes, update both.

## Script

`script/<locale>.json` holds one entry per narrated line. `text` is what the subtitles show; `say`,
when present, is what the voice reads (`demo dot schellingboard dot org`). Line ids tie the
languages together and to the scenes in `src/timeline.ts`; each scene places its animation at
fractions of its lines, so the video follows the narration in every language.

## Voices

`tools/tts.ts` caches each line by its text and voice, so changing one line re-records only that
line. Recordings go to `public/audio/<locale>/<provider>-<voice>/`. `prepare.ts` uses the first of
the script's `voices`; `--voice` picks another recording.

- **Google Cloud TTS**: set `GOOGLE_TTS_API_KEY`, or `GOOGLE_ACCESS_TOKEN` and
  `GOOGLE_CLOUD_PROJECT`. Or run `bun tools/tts-proxy.ts [project]` in your own terminal and set
  `GOOGLE_TTS_PROXY=http://127.0.0.1:8787`: the proxy adds your gcloud credentials, so whoever runs
  `tts.ts` (an agent, for example) never handles them. `bun tools/tts.ts voices google de-DE` lists
  the voices for a language.

  The project is the project ID (`gcloud projects list`) that Google bills; the proxy defaults to
  `gcloud config get-value project`. It needs billing and the API, once:
  `gcloud services enable texttospeech.googleapis.com --project <id>`. A 403 means the API is off or
  your account lacks `serviceusage.services.use` on the project.

- **Gemini TTS** (`gemini`): Gemini 3.8 Flash TTS on Vertex AI, with the same credentials or proxy
  as Google. It needs `gcloud services enable aiplatform.googleapis.com --project <id>` once. The
  delivery style is `GEMINI_STYLE` in `tools/tts.ts`; voices are the Gemini voice names (`Aoede`).

- **ElevenLabs**: set `ELEVENLABS_API_KEY`; voices are ids from your ElevenLabs voice library.

To compare voices, record the first lines only: `--only hook-1,hook-2 --voice <name>`.

## Music

The music is "Wholesome" by Kevin MacLeod (CC BY 4.0). `music.json` lists it first, then the tracks
that were shortlisted against it, each with its download link and the credit line for the
description; all are CC BY or CC0. `prepare.ts` tells you how to download a missing track;
`--music <file>` picks another one from the list, `--music none` leaves it out.

The music plays at one flat, low volume. Do not duck it under the narration: the voice barely
pauses, so ducking only makes the music pump, which was tried and rejected.

## Upload

Upload one video per language, each with its own `.srt` as a subtitle track in that language and
`out/<locale>-description.txt` as its description: the links, chapters from the timeline and the
music credit. Its text and chapter titles are `youtube` in the script; a chapter starts with the
scene it is keyed by. Put the end screen in the last 10 seconds, which hold the end card.

The English video also gets every other language as a subtitle track, timed to its narration:
`out/en.<language>.srt`, from the other scripts and from `script/subtitles/<language>.json`, which
hold subtitle-only languages keyed by YouTube's language code. Those name the English labels on
screen ("Need ideas?") as they appear. The other videos carry only their own language: their viewers
chose it.

The thumbnail is a still from the same screens:
`bun x remotion still Thumbnail-en out/en-thumbnail.png`.
