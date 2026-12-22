import { Lightbulb, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  caption: string;
  alert: boolean;
  targetId?: string;
  children: (buttonProps: (id: string) => {
    "data-target-id": string;
    "data-testid": string;
    "aria-describedby": string;
    className: string;
  }) => ReactNode;
};

export function SpotlightOverlay({ caption, alert, targetId, children }: Props) {
  const buttonProps = (id: string) => ({
    "data-target-id": id,
    "data-testid": id,
    "aria-describedby": "instruction",
    className: `min-h-16 justify-center rounded-xl border-2 px-4 py-2 text-xl font-semibold ${
      id === targetId
        ? "border-transparent bg-action text-on-action ring-4 ring-ink ring-offset-4 focus-visible:outline-ink focus-visible:outline-offset-[12px]"
        : "border-slate-500 bg-white"
    }`,
  });
  const Icon = alert ? ShieldAlert : Lightbulb;
  return (
    <div>
      <div role="status" aria-atomic="true" id="instruction"
        className="mb-6 flex items-start gap-2 rounded-xl bg-[#f8efde] p-4">
        <Icon aria-hidden className="shrink-0" />
        <p>{caption}</p>
      </div>
      <div data-spotlight={targetId} className="grid gap-6">{children(buttonProps)}</div>
    </div>
  );
}
