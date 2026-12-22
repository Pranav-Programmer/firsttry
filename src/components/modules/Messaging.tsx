import { CheckCheck, ShieldAlert, UserRound } from "lucide-react";
import type { ScreenProps } from "./AppScreen";

function FamilyPhoto({ hi, decorative = false }: { hi: boolean; decorative?: boolean }) {
  return (
    <svg aria-hidden={decorative} role="img" aria-label={hi ? "परिवार का चित्र" : "Sample family portrait"}
      viewBox="0 0 240 144" className="mx-auto w-full max-w-60 rounded-xl bg-sky-100">
      <circle cx="200" cy="32" r="20" fill="#ffd067" />
      <path d="M0 90 65 30 170 97 240 60V144H0Z" fill="#80af94" />
      <path d="M0 110Q100 80 240 120V144H0Z" fill="#47745b" />
      {([["#a63546", 65, 57], ["#19538b", 175, 54], ["#f3b950", 120, 88]] as const).map(([color, x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-38 100V60a38 38 0 0 1 76 0v40Z" fill={color} />
          <circle r="29" fill="#332524" />
          <circle cy="5" r="24" fill="#da9565" />
          <path d="M-24 0Q-2-8 3-18L25 0Q18-36-9-24Z" fill="#332524" />
          <path d="M-9 4v2m18-2v2m-16 8q7 7 14 0" stroke="#332524" fill="none" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Messaging({ id, hi, actions }: ScreenProps) {
  const spam = ["spam", "block"].includes(id);
  const chat = ["inbox", "attach"].includes(id);
  return (
    <>
      {(chat || spam) && (
        <div className="grid gap-4 bg-[#efeae2] p-4">
          <p className="rounded-xl rounded-tl-none bg-white p-2">
            {spam ? (hi ? "आपने ₹10 लाख जीते! लिंक दबाएँ।" : "You won ₹10 lakh! Tap to claim.")
              : (hi ? "आज की फ़ोटो भेजेंगे?" : "Can you send today’s photo?")}
            <span className="block text-right text-secondary">10:32</span>
          </p>
          {id === "inbox" && (
            <div className="ml-8 rounded-xl rounded-tr-none bg-[#d9fdd3] p-2">
              <FamilyPhoto hi={hi} />
              <p className="flex justify-end gap-2"><CheckCheck aria-hidden />{hi ? "भेजा गया" : "Sent"}</p>
            </div>
          )}
        </div>
      )}
      {id === "unknown" && (
        <p className="flex items-center gap-2"><UserRound aria-hidden />
          +91 ••••• ••123 · {hi ? "नया संदेश" : "1 unread"}
        </p>
      )}
      {id === "send" && <FamilyPhoto hi={hi} />}
      {id === "report" && (
        <p className="border-y py-4">
          <ShieldAlert aria-hidden /> +91 ••••• ••123
          <br />{hi ? "इस नंबर के संदेश बंद हो जाएँगे।" : "Messages from this number will stop."}
        </p>
      )}
      {actions}
    </>
  );
}

export { FamilyPhoto };
