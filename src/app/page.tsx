"use client";

import Link from "next/link";
import {
  BookOpenCheck, ChevronRight, CircleCheck, Landmark, Languages, MessageCircle,
  ScanQrCode, ShieldCheck, ShoppingBasket,
} from "lucide-react";
import { usePreferences } from "@/hooks/usePreferences";
import { modules } from "@/lib/modules";
import { moduleSchema } from "@/lib/lessonSchema";
import { PracticeIllustration } from "@/components/ui/PracticeIllustration";

const icons = { phonepe: ScanQrCode, sbi: Landmark, blinkit: ShoppingBasket, whatsapp: MessageCircle };

export default function Home() {
  const { language, toggleLanguage, completed } = usePreferences();
  const hindi = language === "hi";
  return (
    <div lang={language}>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <span className="rounded-xl bg-ink p-2 text-white">
              <BookOpenCheck aria-hidden size={32} />
            </span>
            FirstTry
          </div>
          <button onClick={toggleLanguage} lang={hindi ? "en" : "hi"}
            className="gap-2 rounded-xl border border-slate-400 px-4 font-semibold">
            <Languages aria-hidden /> {hindi ? "English" : "हिन्दी"}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-8 sm:px-8">
        <div className="flex items-center justify-between gap-8 py-6 md:py-8">
          <div>
            <h1 className="text-[28px] leading-tight font-semibold tracking-tight sm:text-[40px]">
              {hindi ? "अपने समय पर अभ्यास करें" : "Practice at your own pace"}
            </h1>
            <p className="mt-2 max-w-lg text-secondary sm:mt-4 sm:text-xl">
              {hindi ? "रोज़मर्रा के ऐप चलाना सीखें। हर कदम पर आप निर्देश सुन सकते हैं।"
                : "Learn everyday apps with step-by-step voice guidance. Repeat instructions whenever you like."}
            </p>
          </div>
          <PracticeIllustration />
        </div>
        <aside className="mb-6 flex items-start gap-2 rounded-xl bg-[#f8efde] p-4 md:hidden">
          <ShieldCheck aria-hidden className="shrink-0" />
          <p>{hindi ? "केवल अभ्यास। पैसे नहीं कटेंगे, कोई ऑर्डर या संदेश नहीं जाएगा।"
            : "Practice only. No real payments, orders or messages."}</p>
        </aside>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-semibold">{hindi ? "ऐप चुनें" : "Choose an app"}</h2>
          <span className="flex items-center gap-2 text-secondary">
            <CircleCheck size={20} aria-hidden />
            {hindi ? `4 में से ${completed.length} पूरे` : `${completed.length} of 4 practiced`}
          </span>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {moduleSchema.options.map(id => {
            const Icon = icons[id];
            const item = modules[id];
            return (
              <li key={id}>
                <Link href={`/practice/${id}`}
                  className="flex h-full w-full gap-4 rounded-2xl border border-slate-300 bg-white p-4 shadow-xs hover:border-ink active:bg-slate-100 sm:p-6">
                  <span className="rounded-xl bg-slate-100 p-2 sm:p-4">
                    <Icon size={32} strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block text-2xl font-semibold">{item.name}</span>
                    <span className="text-secondary">{item[language]}</span>
                    {completed.includes(id) && (
                      <span className="block font-semibold">{hindi ? "अभ्यास पूरा" : "Practiced"}</span>
                    )}
                  </span>
                  <ChevronRight aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
        <aside className="mt-6 hidden md:flex items-start gap-4 rounded-2xl bg-[#f8efde] p-4 sm:p-6">
          <ShieldCheck size={32} className="shrink-0" aria-hidden />
          <div>
            <h2 className="text-xl font-semibold">{hindi ? "केवल सीखने के लिए" : "For practice only"}</h2>
            <p>{hindi ? "ये नकली ऐप हैं। पैसे नहीं कटेंगे, कोई ऑर्डर या संदेश नहीं जाएगा।"
              : "These are simulations. No real money, orders or messages are sent."}</p>
          </div>
        </aside>
      </main>
    </div>
  );
}
