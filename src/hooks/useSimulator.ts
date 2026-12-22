"use client";

import { useEffect, useMemo } from "react";
import { useStore } from "zustand";
import { createSimulator } from "@/lib/simulator";
import type { Lesson, Mode } from "@/lib/lessonSchema";

export function useSimulator(lesson: Lesson, mode: Mode = lesson.mode) {
  const store = useMemo(() => createSimulator(lesson, mode), [lesson, mode]);
  const state = useStore(store);
  const { stepIndex, completed, wrongTaps, showHint, revealHint } = state;
  const step = lesson.steps[stepIndex];

  useEffect(() => {
    if (mode !== "practice" || showHint || completed) return;
    const timer = window.setTimeout(revealHint, 12_000);
    return () => window.clearTimeout(timer);
  }, [stepIndex, wrongTaps, mode, showHint, completed, revealHint]);

  const warning = wrongTaps > 0 && step.scamAlert?.warning;
  const prompt = completed ? step.scamAlert?.success ?? lesson.completion
    : warning || (showHint ? step.hint : step.voice ?? step.instruction);

  return {
    ...state,
    step,
    prompt,
    spotlight: !completed && (mode === "guided" || showHint),
  };
}
