import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FirstTry | Practice everyday apps",
  description: "Learn to use everyday apps safely, at your own pace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
