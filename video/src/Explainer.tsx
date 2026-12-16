import type { ComponentType } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";

import { Fade, type SceneProps } from "./components/scene";
import { Meet, Org, Propose, Schedule, Venue, Vote } from "./scenes/AppScenes";
import { Hook } from "./scenes/Hook";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { Problem } from "./scenes/Problem";
import type { SceneId } from "./timeline";
import type { ExplainerProps } from "./types";

const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  hook: Hook,
  problem: Problem,
  intro: Intro,
  propose: Propose,
  vote: Vote,
  schedule: Schedule,
  meet: Meet,
  venue: Venue,
  org: Org,
  outro: Outro,
};

// Flat on purpose: the narration barely pauses, so ducking made the music pump
// audibly. See "Music" in README.md before changing this.
const MUSIC_VOLUME = 0.12;

export function Explainer({
  locale,
  timeline,
  audio,
  music,
  shots,
}: ExplainerProps) {
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {timeline.scenes.map((scene) => {
        const Scene = SCENES[scene.id];
        return (
          <Sequence
            key={scene.id}
            from={scene.from}
            durationInFrames={scene.duration}
          >
            <Fade duration={scene.duration}>
              <Scene scene={scene} locale={locale} shots={shots} />
            </Fade>
          </Sequence>
        );
      })}
      {audio &&
        timeline.lines.map((line) => (
          <Sequence key={line.id} from={line.start}>
            <Audio src={staticFile(`${audio}/${line.id}.mp3`)} />
          </Sequence>
        ))}
      {music && (
        <Audio
          src={staticFile(music)}
          loop
          volume={(f) =>
            MUSIC_VOLUME * Math.min(1, f / 30, (timeline.frames - f) / 60)
          }
        />
      )}
    </AbsoluteFill>
  );
}
