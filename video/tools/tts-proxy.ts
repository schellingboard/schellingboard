// Forwards Text-to-Speech requests to Google with your gcloud credentials, so that
// tools/tts.ts (and whoever runs it) never sees them. Start it in your own terminal:
//
//   bun tools/tts-proxy.ts [project]      # then: GOOGLE_TTS_PROXY=http://127.0.0.1:8787
//
// Only the synthesize, voices and Gemini TTS endpoints are forwarded.

import { execFileSync } from "child_process";
import { createServer } from "http";

const gcloud = (...args: string[]) =>
  execFileSync("gcloud", args, { encoding: "utf8" }).trim();

const project =
  process.argv[2] ??
  process.env.GOOGLE_CLOUD_PROJECT ??
  gcloud("config", "get-value", "project");
if (!project) throw new Error("Pass the Google Cloud project as an argument.");

let token = { value: "", expires: 0 };
function accessToken() {
  if (Date.now() > token.expires) {
    token = {
      value: gcloud("auth", "print-access-token"),
      expires: Date.now() + 40 * 60_000,
    };
  }
  return token.value;
}

const TTS = new Set(["/v1/text:synthesize", "/v1/voices"]);
const GEMINI =
  /^\/v1\/projects\/_\/locations\/global\/publishers\/google\/models\/gemini-[\w.-]+-tts:generateContent$/;

const upstreamUrl = (url: URL) =>
  TTS.has(url.pathname)
    ? `https://texttospeech.googleapis.com${url.pathname}${url.search}`
    : GEMINI.test(url.pathname)
      ? `https://aiplatform.googleapis.com${url.pathname.replace("/_/", `/${project}/`)}`
      : undefined;

const port = Number(process.env.PORT ?? 8787);

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const target = upstreamUrl(url);
  if (!target) {
    res.writeHead(404).end("Not forwarded");
    return;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const upstream = await fetch(target, {
    method: req.method,
    body: req.method === "POST" ? Buffer.concat(chunks) : undefined,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${accessToken()}`,
      "x-goog-user-project": project,
    },
  });
  console.log(req.method, url.pathname, upstream.status);
  res.writeHead(upstream.status, { "content-type": "application/json" });
  res.end(Buffer.from(await upstream.arrayBuffer()));
}).listen(port, "127.0.0.1", () =>
  console.log(`TTS proxy for ${project} on http://127.0.0.1:${port}`)
);
