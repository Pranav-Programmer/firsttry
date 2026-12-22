import { Paperclip, Images, Send, UserRound, Users, Sunset, Ban, Camera } from "lucide-react";
import { Messaging, FamilyPhoto } from "./Messaging";
import { Groceries } from "./Groceries";
import { Banking } from "./Banking";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Lesson, ModuleId } from "@/lib/lessonSchema";
import { useKeypad } from "@/hooks/useKeypad";
import { PhonePe } from "./PhonePe";

const icons: Partial<Record<string, typeof Paperclip>> = {
  attach: Paperclip, gallery: Images, send: Send, "family-chat": UserRound,
  "other-family-chat": Users, "other-photo": Sunset, spam: Ban, "other-gallery": Camera,
};

type Props = {
  module: ModuleId;
  step: Lesson["steps"][number];
  hi: boolean;
  tap: (id: string) => void;
  buttonProps: (id: string) => ButtonHTMLAttributes<HTMLButtonElement>;
};

export type ScreenProps = {
  id: string;
  hi: boolean;
  actions: ReactNode;
};

export function AppScreen({ module, step, hi, tap, buttonProps }: Props) {
  const expected = step.keypad ?? "";
  const pad = useKeypad(expected, () => tap(""));
  const actions = step.choices.map(({ id, label }) => {
    const props = buttonProps(id);
    const Icon = icons[id];
    return (
      <button key={id} {...props} className={props.className + " w-full gap-2" + (id === "photo" ? " flex-col" : "")}
        onClick={() => tap(!expected || pad.ready ? id : "")}>
        {Icon && <Icon aria-hidden className="shrink-0" />}
        {id === "photo" && <FamilyPhoto hi={hi} decorative />}
        {label[hi ? "hi" : "en"]}
      </button>
    );
  });

  if (expected) {
    const amount = step.stepId === "amount";
    return (
      <>
        <div className="text-center">
          <p className="text-3xl font-semibold" aria-live="polite">
            {amount ? "₹" + (expected.slice(0, pad.count) || "0")
              : <>
                <span aria-hidden>{"● ".repeat(pad.count) + "○ ".repeat(expected.length - pad.count)}</span>
                <span className="sr-only">
                  {hi ? `${expected.length} में से ${pad.count} अंक भरे`
                    : `${pad.count} of ${expected.length} digits entered`}
                </span>
              </>}
          </p>
          {pad.retry && <p role="alert">{hi ? "अगला अंक" : "Next digit"} {expected[pad.count]}</p>}
        </div>
        <div role="group" aria-label={hi ? "अंक पैड" : "Number pad"} className="grid grid-cols-3 gap-2 text-2xl">
          {Array.from("1234567890", digit => (
            <button key={digit} onClick={() => pad.press(digit)}
              className="justify-center rounded-xl bg-slate-100">
              {digit}
            </button>
          ))}
          <button className="col-span-2 justify-center text-lg" onClick={pad.erase}>
            {hi ? "मिटाएँ" : "Delete"}
          </button>
        </div>
        {actions}
      </>
    );
  }
  const props = { id: step.stepId, hi, actions };
  if (module === "phonepe") return <PhonePe {...props} />;
  if (module === "sbi") return <Banking {...props} />;
  if (module === "blinkit") return <Groceries {...props} />;
  if (module === "whatsapp") return <Messaging {...props} />;
  return actions;
}
