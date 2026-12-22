"use client";

import { useRef, useState } from "react";
import { Languages } from "lucide-react";
import { usePreferences } from "@/hooks/usePreferences";
import { modeSchema, type Lesson, type Mode } from "@/lib/lessonSchema";
import { MobileShell } from "../ui/MobileShell";
import { PrimaryButton } from "../ui/PrimaryButton";
import { Session } from "./Session";

const labels = {
  guided: { en: "Guided", hi: "मार्गदर्शन के साथ" },
  practice: { en: "Practice", hi: "खुद अभ्यास करें" },
  safety: { en: "Safety challenge", hi: "सुरक्षा की चुनौती" },
};
const details = {
  guided: { en: "Follow the highlighted button.", hi: "घेरे वाले बटन को दबाएँ।" },
  practice: { en: "Try it yourself. Hints appear if needed.", hi: "खुद कोशिश करें। ज़रूरत पर संकेत मिलेंगे।" },
  safety: { en: "Spot a scam and choose a safe response.", hi: "धोखा पहचानें और सुरक्षित जवाब चुनें।" },
};

export function Simulator({ intro, challenge }: { intro: Lesson; challenge: Lesson }) {
  const { language, toggleLanguage } = usePreferences();
  const [mode, select] = useState<Mode>("guided");
  const [started, start] = useState(false);
  const modeHeading = useRef<HTMLHeadingElement>(null);
  const hi = language === "hi";
  if (started) {
    return <Session lesson={mode === "safety" ? challenge : intro} mode={mode}
      label={labels[mode][language]} onExit={() => {
        start(false);
        requestAnimationFrame(() => modeHeading.current?.focus());
      }} />;
  }
  return (
    <MobileShell module={intro.module} language={language} controls={
      <button className="w-full justify-center gap-2 py-4" onClick={toggleLanguage} lang={hi ? "en" : "hi"}>
        <Languages aria-hidden />{hi ? "English" : "हिन्दी"}
      </button>
    }>
      <h2 ref={modeHeading} tabIndex={-1} className="mb-6 text-2xl font-semibold">{intro.title[language]}</h2>
      <fieldset>
        <legend>{hi ? "कैसे सीखना चाहेंगे?" : "How would you like to learn?"}</legend>
        {modeSchema.options.map(value => (
          <label htmlFor={value} key={value} className="flex min-h-12 cursor-pointer items-center gap-4 border-b border-slate-200 py-4">
            <input id={value} type="radio" name="mode" checked={value === mode} onChange={() => select(value)}
              className="size-12 shrink-0 appearance-none rounded-full border-2 border-ink checked:bg-ink checked:shadow-[inset_0_0_0_8px_white]" />
            <span className="text-xl font-semibold">
              {labels[value][language]}
              <span className="block text-lg font-normal text-secondary">{details[value][language]}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="mt-6">
        <PrimaryButton onClick={() => start(true)}>{hi ? "शुरू करें" : "Start"}</PrimaryButton>
      </div>
    </MobileShell>
  );
}
