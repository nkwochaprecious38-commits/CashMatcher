import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "CashMatcher | Cash application & receivables automation", template: "%s | CashMatcher" },
  description: "Match bank payments to open invoices automatically, review exceptions with AI help, and keep receivables moving.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={inter.variable}><body style={{ fontFamily: "var(--font-inter), ui-sans-serif, system-ui" }}>{children}</body></html>);
}
