"use client";

import { useCallback, useEffect } from "react";
import type { Language } from "@/lib/lessonSchema";
import { usePreferences } from "./usePreferences";

function stop() {
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

export function useVoiceGuide(script: Record<Language, string>) {
  const { language, toggleLanguage, muted, toggleMute } = usePreferences();
  const caption = script[language];

  const repeat = useCallback(() => {
    if (muted || typeof window === "undefined" || !window.speechSynthesis ||
        !window.SpeechSynthesisUtterance) return;
    const synth = window.speechSynthesis;
    stop();
    const locale = language === "hi" ? "hi-IN" : "en-IN";
    const voices = synth.getVoices().filter(v => v.localService);
    const voice = voices.find(v => v.lang === locale) ??
      voices.find(v => v.lang.split(/[-_]/)[0] === language);
    if (!voice) return; // Captions stay available without a matching local voice.
    const speech = new SpeechSynthesisUtterance(caption);
    speech.voice = voice;
    speech.lang = locale;
    speech.rate = 0.85;
    synth.speak(speech);
  }, [caption, language, muted]);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth || muted) return;
    if (synth.getVoices().length) repeat();
    else synth.addEventListener("voiceschanged", repeat, { once: true });
    return () => {
      synth.removeEventListener("voiceschanged", repeat);
      stop();
    };
  }, [muted, repeat]);

  return { caption, language, toggleLanguage, muted, toggleMute, repeat };
}
