import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pilot Logbook Analyzer — Flight Data Analytics for Airline Pilots",
  description: "Analyze your pilot logbook data for career optimization, route preferences, and scheduling insights. Built for commercial airline pilots and aviation professionals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9e24fec7-2357-4753-b50a-5c42d58c27ec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
