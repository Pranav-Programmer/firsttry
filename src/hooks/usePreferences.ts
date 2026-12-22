"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { z } from "zod";
import { moduleSchema, type ModuleId } from "@/lib/lessonSchema";

const saved = z.strictObject({
  language: z.enum(["en", "hi"]),
  muted: z.boolean(),
  completed: z.array(moduleSchema),
});

type Preferences = z.infer<typeof saved> & {
  toggleLanguage: () => void;
  toggleMute: () => void;
  finish: (id: ModuleId) => void;
};

const useSettings = create<Preferences>(set => ({
  language: "en",
  muted: false,
  completed: [],
  toggleLanguage: () => set(s => ({ language: s.language === "en" ? "hi" : "en" })),
  toggleMute: () => set(s => ({ muted: !s.muted })),
  finish: id => set(s => s.completed.includes(id) ? s : { completed: [...s.completed, id] }),
}));

const key = "firsttry.preferences";
let loaded = false;

export function usePreferences() {
  const state = useSettings();
  useEffect(() => {
    if (loaded) return;
    loaded = true;
    try {
      const value = saved.safeParse(JSON.parse(localStorage.getItem(key) ?? "null"));
      if (value.success) useSettings.setState(value.data);
    } catch { /* Storage may be disabled. Keep the in-memory defaults. */ }
    useSettings.subscribe(({ language, muted, completed }) => {
      try {
        localStorage.setItem(key, JSON.stringify({ language, muted, completed }));
      } catch { /* The current session still works without persistence. */ }
    });
  }, []);
  return state;
}
