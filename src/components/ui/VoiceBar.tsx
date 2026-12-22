import { Languages, RotateCcw, Volume2, VolumeX } from "lucide-react";
import type { useVoiceGuide } from "@/hooks/useVoiceGuide";

export function VoiceBar({ language, toggleLanguage, muted, toggleMute, repeat }: ReturnType<typeof useVoiceGuide>) {
  const hi = language === "hi";
  const AudioIcon = muted ? VolumeX : Volume2;
  return (
    <div role="group" aria-label={hi ? "आवाज़ और भाषा" : "Voice and language"}
      className="grid grid-cols-3 gap-2 p-2">
      <button onClick={repeat} disabled={muted} className="flex-col justify-center disabled:line-through">
        <RotateCcw aria-hidden />{hi ? "फिर से सुनें" : "Repeat"}
      </button>
      <button onClick={toggleMute} className="flex-col justify-center">
        <AudioIcon aria-hidden />
        {muted ? (hi ? "आवाज़ खोलें" : "Unmute") : (hi ? "चुप करें" : "Mute")}
      </button>
      <button lang={hi ? "en" : "hi"} onClick={toggleLanguage} className="flex-col justify-center">
        <Languages aria-hidden />{hi ? "English" : "हिन्दी"}
      </button>
    </div>
  );
}
