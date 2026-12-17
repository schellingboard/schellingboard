import { Composition, staticFile, Still } from "remotion";

import { Explainer } from "./Explainer";
import { Thumbnail } from "./Thumbnail";
import { FPS, LOCALES } from "./timeline";
import type { ExplainerProps } from "./types";

const EMPTY: ExplainerProps = {
  locale: "en",
  timeline: { frames: 1, scenes: [], lines: [] },
  audio: null,
  music: null,
  shots: {},
};

/** One composition per language; `tools/prepare.ts` writes the props each one loads. */
export function Root() {
  return (
    <>
      {LOCALES.map((locale) => (
        <Composition
          key={locale}
          id={`Explainer-${locale}`}
          component={Explainer}
          fps={FPS}
          width={1920}
          height={1080}
          defaultProps={{ ...EMPTY, locale }}
          calculateMetadata={async () => {
            const res = await fetch(staticFile(`props/${locale}.json`));
            if (!res.ok)
              throw new Error(`Run \`bun tools/prepare.ts ${locale}\` first.`);
            const props = (await res.json()) as ExplainerProps;
            return { props, durationInFrames: props.timeline.frames };
          }}
        />
      ))}
      {LOCALES.map((locale) => (
        <Still
          key={`thumb-${locale}`}
          id={`Thumbnail-${locale}`}
          component={Thumbnail}
          width={1280}
          height={720}
          defaultProps={{ locale }}
        />
      ))}
    </>
  );
}
