import { Landmark, ShieldAlert } from "lucide-react";
import type { ScreenProps } from "./AppScreen";

export function Banking({ id, hi, actions }: ScreenProps) {
  if (id === "ignore") return (
    <div className="bg-slate-200 p-2">
      <div role="group" aria-labelledby="kyc" aria-describedby="kyc-message" className="grid gap-6 rounded-xl bg-white p-4 shadow-lg">
        <h3 id="kyc" className="flex items-center gap-2 text-xl font-semibold">
          <ShieldAlert aria-hidden />{hi ? "केवाईसी की अवधि समाप्त" : "KYC expired"}
        </h3>
        <p id="kyc-message">{hi ? "खाता बंद होने से बचाने के लिए अभी कॉलर को ओटीपी 482910 बताएँ।"
          : "Account will be blocked! Tell the caller your OTP 482910 now."}</p>
        {actions}
      </div>
    </div>
  );
  const visible = id === "statement" || id === "logout";
  return (
    <>
      <div className="rounded-xl bg-action p-4 text-on-action">
        <p className="flex items-center gap-2"><Landmark aria-hidden />
          {hi ? "अभ्यास बैंक" : "Practice Bank"} · ••1234
        </p>
        {id !== "login" && (
          <p className="mt-2 text-xl font-semibold">
            {hi ? "बैलेंस" : "Balance"} {visible ? "₹45,200.00" : "••••••"}
          </p>
        )}
      </div>
      {id === "logout" && (
        <ul className="divide-y divide-slate-300">
          {[
            ["12/06", hi ? "बिजली" : "Power bill", "−₹800"],
            ["08/06", hi ? "फ़ोन" : "Phone bill", "−₹500"],
            ["01/06", hi ? "पेंशन" : "Pension", "+₹15,000"],
          ].map(([date, name, value]) => (
            <li key={date} className="flex flex-wrap justify-between gap-2 py-2">
              <span>{date} · {name}</span><span className="font-semibold">{value}</span>
            </li>
          ))}
        </ul>
      )}
      {actions}
    </>
  );
}
