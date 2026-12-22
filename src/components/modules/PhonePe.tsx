import { Store, QrCode, Wallet, ArrowDownLeft } from "lucide-react";
import type { ScreenProps } from "./AppScreen";

export function PhonePe({ id, hi, actions }: ScreenProps) {
  if (id === "scan-shop") return (
    <>
      <div className="grid justify-items-center gap-2 rounded-xl bg-ink p-4 text-white">
        <QrCode aria-hidden size={128} className="bg-white p-2 text-ink" />
        Sharma Kirana Store
        <p>{hi ? "नमूना कोड" : "Sample code"}</p>
      </div>
      {actions}
    </>
  );
  if (id === "scan-qr") return (
    <>
      <div className="flex items-center gap-4 rounded-xl bg-action p-4 text-on-action">
        <Wallet aria-hidden size={32} /> {hi ? "मेरा यूपीआई" : "My UPI"} · ••1234
      </div>
      <div className="grid grid-cols-2 gap-6">
        <QrCode aria-hidden size={40} className="mx-auto" />
        <Wallet aria-hidden size={40} className="mx-auto" />
        {actions}
      </div>
    </>
  );
  const scam = id === "decline";
  const Icon = scam ? ArrowDownLeft : Store;
  return (
    <>
      <div className="grid justify-items-center gap-2 border-b border-slate-300 pb-4">
        <Icon aria-hidden size={40} />
        {scam ? "Ramesh · " + (hi ? "अनजान" : "Unknown") : "Sharma Kirana Store"}
        <p className="text-3xl font-semibold">{scam ? "₹5,000" : "₹150"}</p>
        {hi ? "आपके खाते से" : "From your account"} ••1234
      </div>
      {actions}
    </>
  );
}
