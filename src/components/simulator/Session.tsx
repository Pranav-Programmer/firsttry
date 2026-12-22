import { AppScreen } from "../modules/AppScreen";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { usePreferences } from "@/hooks/usePreferences";
import { useSimulator } from "@/hooks/useSimulator";
import { useVoiceGuide } from "@/hooks/useVoiceGuide";
import type { Lesson, Mode } from "@/lib/lessonSchema";
import { MobileShell } from "../ui/MobileShell";
import { PrimaryButton } from "../ui/PrimaryButton";
import { VoiceBar } from "../ui/VoiceBar";
import { SpotlightOverlay } from "../ui/SpotlightOverlay";

type Props = { lesson: Lesson; mode: Mode; label: string; onExit: () => void };

export function Session({ lesson, mode, label, onExit }: Props) {
  const { finish } = usePreferences();
  const { step, stepIndex, prompt, wrongTaps, completed, tap, spotlight, restart } =
    useSimulator(lesson, mode);
  const voice = useVoiceGuide(prompt);
  const lang = voice.language;
  const hi = lang === "hi";
  const heading = useRef<HTMLHeadingElement>(null);
  const alert = Boolean(step.scamAlert && wrongTaps);
  const target = spotlight ? step.targetElementId : undefined;

  useEffect(() => {
    heading.current?.parentElement?.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    if (completed) finish(lesson.module);
  }, [stepIndex, completed, finish, lesson.module]);

  return (
    <MobileShell language={lang} module={lesson.module} controls={<VoiceBar {...voice} />}>
      <p className="mb-4 text-secondary">
        {label} · {hi ? `${lesson.steps.length} में से ${stepIndex + 1}`
          : `Step ${stepIndex + 1} of ${lesson.steps.length}`}
      </p>
      {completed && <CheckCircle2 size={48} aria-hidden className="mb-4" />}
      <h2 ref={heading} tabIndex={-1} className="mb-4 text-2xl font-semibold focus:outline-none">
        {completed ? (hi ? "अभ्यास पूरा हुआ" : "Practice complete") : step.screen[lang]}
      </h2>
      {completed ? (
        <div className="grid gap-6">
          {lesson.module === "phonepe" && mode !== "safety" && (
            <div className="border-y border-dashed py-4 text-center">
              <p className="text-3xl font-semibold">₹150</p>
              Sharma Kirana Store · UPI<br />{hi ? "अभ्यास रसीद" : "Practice receipt"} #FT150
            </div>
          )}
          <p role="status">{voice.caption}</p>
          <PrimaryButton onClick={restart}>{hi ? "दोबारा करें" : "Try again"}</PrimaryButton>
        </div>
      ) : (
        <SpotlightOverlay caption={voice.caption} alert={alert} targetId={target}>
          {buttonProps => (
            <AppScreen key={step.stepId} module={lesson.module} step={step}
              hi={hi} tap={tap} buttonProps={buttonProps} />
          )}
        </SpotlightOverlay>
      )}
      <button onClick={onExit} className="mt-6 w-full justify-center underline underline-offset-4">
        {hi ? "तरीका बदलें" : "Change mode"}
      </button>
    </MobileShell>
  );
}
