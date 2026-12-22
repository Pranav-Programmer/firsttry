import { useState } from "react";

export function useKeypad(expected: string, miss: () => void) {
  const [count, setCount] = useState(0);
  const [retry, setRetry] = useState(false);
  function press(digit: string) {
    if (count === expected.length) return;
    if (digit !== expected[count]) {
      setRetry(true);
      miss();
      return;
    }
    setRetry(false);
    setCount(count + 1);
  }
  function erase() {
    setRetry(false);
    setCount(Math.max(0, count - 1));
  }
  return { press, erase, count, retry, ready: count === expected.length };
}
