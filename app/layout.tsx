import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NSMQ Training Hub",
  description: "A local-first quiz training platform for Ghanaian SHS science and maths competitors."
};

const nav = [
  ["Dashboard", "/dashboard"],
  ["Self Practice", "/practice"],
  ["Full Contest", "/contest"],
  ["Speed Race", "/speed-race"],
  ["POTD", "/problem-of-the-day"],
  ["T/F", "/true-false"],
  ["Riddles", "/riddles"],
  ["Bank", "/question-bank"],
  ["Admin", "/admin"]
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="sticky top-0 z-30 border-b border-ink/10 bg-[#f7f8f3]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="flex items-center gap-3 font-black tracking-tight">
              <span className="grid h-9 w-9 place-items-center rounded bg-ink text-gold">NH</span>
              <span>NSMQ Training Hub</span>
            </Link>
            <nav className="hidden items-center gap-1 text-sm font-semibold lg:flex">
              {nav.map(([label, href]) => (
                <Link key={href} href={href} className="rounded px-3 py-2 text-ink/75 hover:bg-white hover:text-ink">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
