import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";
import { lessons } from "../../src/lib/lessons";
import { lessonSchema } from "../../src/lib/schemas/lesson";
import { createSimulator } from "../../src/lib/simulator";

const { intro, challenge } = lessons.phonepe;
const first = intro.steps[0];

describe("lesson validation", () => {
  it("loads every JSON file through the registry", () => {
    expect(readdirSync("src/data/lessons").filter(f => f.endsWith(".json")).sort())
      .toEqual(Object.keys(lessons).map(id => id + ".json").sort());
  });
  it.each([
    { extra: true }, { mode: "other" }, { steps: [] }, { steps: [first, first] },
    { steps: [{ ...first, targetElementId: "missing" }] },
    { steps: [{ ...first, stepId: undefined }] },
    { steps: [{ ...first, stepId: "  " }] },
    { steps: [{ ...first, voice: undefined }] },
    { steps: [{ ...first, voice: { en: " ", hi: "नमस्ते" } }] },
    { steps: [{ ...first, voice: { en: "Hello" } }] },
    { steps: [{ ...first, choices: [first.choices[0], first.choices[0]] }] },
    { mode: "safety" },
  ])("rejects inconsistent data %#", patch => {
    expect(lessonSchema.safeParse({ ...intro, ...patch }).success).toBe(false);
  });
});

it("reveals practice hints on two misses and resets on advancement", () => {
  const state = createSimulator(intro, "practice").getState;
  state().tap("other");
  expect(state().showHint).toBe(false);
  state().tap("other");
  expect(state()).toMatchObject({ showHint: true, wrongTaps: 2, stepIndex: 0 });
  state().tap(first.targetElementId);
  expect(state()).toMatchObject({ showHint: false, wrongTaps: 0, stepIndex: 1 });
  state().revealHint();
  expect(state().showHint).toBe(true);
});

it("keeps unsafe actions local and makes completion final until restart", () => {
  const state = createSimulator(challenge).getState;
  state().tap("unsafe");
  expect(state().completed).toBe(false);
  state().tap(challenge.steps[0].targetElementId);
  state().tap("other");
  expect(state()).toMatchObject({ completed: true, wrongTaps: 0 });
  state().restart();
  expect(state().completed).toBe(false);
});
