import type { Metadata } from "next";
import { Bree_Serif } from "next/font/google";
import "./globals.css";

const breeSerif = Bree_Serif({
  subsets: ["latin"],
  variable: "--font-bree",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Retentive - Master Any Subject with Spaced Repetition",
  description:
    "Transform your learning with scientific spaced repetition. Study smarter, remember longer. Available on Mac, Windows, and mobile.",
  keywords: "spaced repetition, learning app, study app, memory, education",
  authors: [{ name: "Retentive Team" }],
  openGraph: {
    title: "Retentive - Master Any Subject with Spaced Repetition",
    description:
      "Transform your learning with scientific spaced repetition. Study smarter, remember longer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={breeSerif.variable}>
      <body>{children}</body>
    </html>
  );
}
