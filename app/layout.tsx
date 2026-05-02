import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinTech Incident Intelligence Platform",
  description:
    "AI-powered incident triage, SLA/risk scoring and operational resilience dashboard for FinTech teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
