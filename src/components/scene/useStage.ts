import { useEffect, useRef, useState } from "react";

export type Phase = "home" | "access" | "extras" | "drive" | "deliver" | "done";

export interface Stage {
  truck: "a" | "b" | "gone";
  doorClosed: boolean;
  cargo: "house" | "truck" | "dest";
}

type Step = [delay: number, change: Partial<Stage>];

/** Zerlegt einen Schritt in die Reihenfolge, in der er passieren soll: laden, Tor zu, fahren, Tor auf. */
const plan = (phase: Phase, now: Stage, junk: boolean): Step[] => {
  // Wer schon am Ziel war, lädt nicht noch einmal von vorne.
  const driveOver: Step[] =
    now.truck !== "a"
      ? [[0, { truck: "b", doorClosed: false }]]
      : [
          [0, { truck: "a", cargo: "truck", doorClosed: false }],
          [900, { doorClosed: true }],
          [1350, { truck: "b" }],
          [2400, { doorClosed: false }],
        ];

  switch (phase) {
    case "home":
    case "access":
      return [[0, { truck: "a", doorClosed: false, cargo: junk ? "truck" : "house" }]];
    case "extras":
      return [[0, { truck: "a", doorClosed: false, cargo: "truck" }]];
    case "drive":
      return [...driveOver, [now.truck === "a" ? 2400 : 0, { cargo: "truck" }]];
    case "deliver":
      return [...driveOver, [now.truck === "a" ? 3100 : 300, { cargo: "dest" }]];
    case "done":
      return [
        [0, { truck: "b", cargo: "dest", doorClosed: true }],
        [900, { truck: "gone" }],
      ];
  }
};

export function useStage(phase: Phase, junk: boolean, still: boolean) {
  const [stage, setStage] = useState<Stage>({ truck: "a", doorClosed: false, cargo: junk ? "truck" : "house" });
  const latest = useRef(stage);
  latest.current = stage;

  useEffect(() => {
    const steps = plan(phase, latest.current, junk);
    if (still) {
      setStage(steps.reduce((s, [, change]) => ({ ...s, ...change }), latest.current));
      return;
    }
    const timers = steps.map(([delay, change]) => window.setTimeout(() => setStage((s) => ({ ...s, ...change })), delay));
    return () => timers.forEach(clearTimeout);
  }, [phase, junk, still]);

  return stage;
}
