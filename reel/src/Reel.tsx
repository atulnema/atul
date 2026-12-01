import React from "react";
import { Series } from "remotion";
import { Campaigns, campaignsDuration } from "./scenes/Campaigns";
import { Counter, counterDuration } from "./scenes/Counter";
import { Hook } from "./scenes/Hook";
import { Identities, identitiesDuration } from "./scenes/Identities";
import { Ideas, ideasDuration } from "./scenes/Ideas";
import { Intro } from "./scenes/Intro";
import { Outro, outroDuration } from "./scenes/Outro";
import { Websites, websitesDuration } from "./scenes/Websites";

export const SCENES = [
  { id: "Hook", component: Hook, duration: 105 },
  { id: "Intro", component: Intro, duration: 76 },
  { id: "Identities", component: Identities, duration: identitiesDuration },
  { id: "Websites", component: Websites, duration: websitesDuration },
  { id: "Campaigns", component: Campaigns, duration: campaignsDuration },
  { id: "Ideas", component: Ideas, duration: ideasDuration },
  { id: "Counter", component: Counter, duration: counterDuration },
  { id: "Outro", component: Outro, duration: outroDuration },
];

export const REEL_DURATION = SCENES.reduce((a, s) => a + s.duration, 0);

export const Reel: React.FC = () => (
  <Series>
    {SCENES.map(({ id, component: Scene, duration }) => (
      <Series.Sequence key={id} name={id} durationInFrames={duration}>
        <Scene />
      </Series.Sequence>
    ))}
  </Series>
);
