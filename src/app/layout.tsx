import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MultiMo | World's Best AI Models & Tools in One Subscription",
  description:
    "Access GPT, Claude, Gemini, and specialized AI workflows in one unified workspace and subscription.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-neutral-950 text-neutral-100 antialiased selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
