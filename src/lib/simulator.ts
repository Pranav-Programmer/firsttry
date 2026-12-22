import { createStore } from "zustand/vanilla";
import type { Lesson, Mode } from "./lessonSchema";

type Session = {
  stepIndex: number;
  wrongTaps: number;
  showHint: boolean;
  completed: boolean;
  tap: (id: string) => void;
  revealHint: () => void;
  restart: () => void;
};

const initial = { stepIndex: 0, wrongTaps: 0, showHint: false, completed: false };

export function createSimulator(lesson: Lesson, mode: Mode = lesson.mode) {
  return createStore<Session>((set) => ({
    ...initial,
    restart: () => set(initial),
    revealHint: () => set(state =>
      mode === "practice" && !state.completed ? { showHint: true } : state),
    tap: id => set(state => {
      if (state.completed) return state;
      const step = lesson.steps[state.stepIndex];
      if (id !== step.targetElementId) {
        const wrongTaps = state.wrongTaps + 1;
        return {
          wrongTaps,
          showHint: state.showHint || mode === "guided" ||
            (mode === "practice" && wrongTaps >= 2),
        };
      }
      const next = state.stepIndex + 1;
      return next === lesson.steps.length
        ? { ...initial, stepIndex: state.stepIndex, completed: true }
        : { ...initial, stepIndex: next };
    }),
  }));
}
