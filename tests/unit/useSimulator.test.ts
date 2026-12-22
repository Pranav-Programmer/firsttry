// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useSimulator } from "../../src/hooks/useSimulator";
import { lessons } from "../../src/lib/lessons";

const { intro, challenge } = lessons.phonepe;
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("guides the learner, keeps misses on the current step and restarts after completion", () => {
  const { result } = renderHook(() => useSimulator(intro));
  expect(result.current.spotlight).toBe(true);
  expect(result.current.prompt).toEqual(intro.steps[0].voice);
  act(() => result.current.tap("other"));
  expect(result.current.stepIndex).toBe(0);
  expect(result.current.prompt).toEqual(intro.steps[0].hint);
  for (const step of intro.steps) {
    expect(result.current.step).toEqual(step);
    act(() => result.current.tap(step.targetElementId));
    expect(result.current.wrongTaps).toBe(0);
  }
  expect(result.current).toMatchObject({ completed: true, spotlight: false, prompt: intro.completion });
  act(() => result.current.restart());
  expect(result.current).toMatchObject({ completed: false, stepIndex: 0, spotlight: true });
});

it("reveals the practice hint on exactly two misses and clears it on advance", () => {
  const { result } = renderHook(() => useSimulator(intro, "practice"));
  act(() => result.current.tap("other"));
  expect(result.current).toMatchObject({ wrongTaps: 1, spotlight: false, showHint: false });
  act(() => result.current.tap("other"));
  expect(result.current).toMatchObject({ wrongTaps: 2, spotlight: true, prompt: intro.steps[0].hint });
  act(() => result.current.tap(intro.steps[0].targetElementId));
  expect(result.current).toMatchObject({ stepIndex: 1, wrongTaps: 0, spotlight: false, showHint: false });
});

it("resets the idle clock after a tap and disposes timers on unmount", () => {
  vi.useFakeTimers();
  const { result, unmount } = renderHook(() => useSimulator(intro, "practice"));
  act(() => vi.advanceTimersByTime(10_000));
  act(() => result.current.tap("other"));
  act(() => vi.advanceTimersByTime(11_999));
  expect(result.current.showHint).toBe(false);
  act(() => vi.advanceTimersByTime(1));
  expect(result.current.showHint).toBe(true);
  act(() => result.current.tap(intro.steps[0].targetElementId));
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it("warns on unsafe choices without revealing the answer or advancing", () => {
  const { result } = renderHook(() => useSimulator(challenge));
  const step = challenge.steps[0];
  act(() => result.current.tap("other-" + step.targetElementId));
  expect(result.current).toMatchObject({
    spotlight: false, completed: false, stepIndex: 0, prompt: step.scamAlert!.warning,
  });
  act(() => result.current.tap(step.targetElementId));
  expect(result.current).toMatchObject({ completed: true, prompt: step.scamAlert!.success });
});
