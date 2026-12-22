import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FirstTry | Practice everyday apps",
  description: "Learn to use everyday apps safely, at your own pace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="flex items-center justify-center gap-2 bg-ink px-4 py-4 text-center font-semibold text-surface">
          PRACTICE SIMULATOR — NO REAL MONEY
        </header>
        {children}
      </body>
    </html>
  );
}
