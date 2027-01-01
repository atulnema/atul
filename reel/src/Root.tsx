import React from "react";
import { Composition, Folder } from "remotion";
import "./lib";
import { REEL_DURATION, Reel, SCENES } from "./Reel";

const size = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={REEL_DURATION} {...size} />
    <Folder name="Scenes">
      {SCENES.map((s) => (
        <Composition key={s.id} id={s.id} component={s.component} durationInFrames={s.duration} {...size} />
      ))}
    </Folder>
  </>
);
