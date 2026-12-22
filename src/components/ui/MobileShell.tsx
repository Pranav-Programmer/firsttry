import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import type { Language, ModuleId } from "@/lib/lessonSchema";
import { modules } from "@/lib/modules";

type Props = {
  module: ModuleId;
  language: Language;
  children: ReactNode;
  controls: ReactNode;
};

export function MobileShell({ module, language, children, controls }: Props) {
  return (
    <div className="grid h-dvh place-items-center bg-slate-200 sm:p-4">
      <main lang={language} data-simulator={module}
        className="flex h-dvh w-full flex-col overflow-hidden bg-white sm:h-[calc(100dvh-2rem)] sm:max-h-[880px] sm:max-w-[448px] sm:rounded-[40px] sm:border-8 sm:border-ink sm:shadow-xl">
        <header className="shrink-0">
          <div lang="en" className="bg-ink px-2 py-2 text-center text-balance font-semibold text-white">
            PRACTICE SIMULATOR — NO REAL MONEY
          </div>
          <div className="flex items-center justify-between gap-2 bg-action px-4 py-2 text-on-action">
            <Link href="/" className="gap-2"><ArrowLeft aria-hidden />{language === "hi" ? "होम" : "Home"}</Link>
            <h1 className="text-2xl font-semibold">{modules[module].name}</h1>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">{children}</div>
        <footer className="shrink-0 border-t border-slate-300 pb-[env(safe-area-inset-bottom)]">
          {controls}
        </footer>
      </main>
    </div>
  );
}
