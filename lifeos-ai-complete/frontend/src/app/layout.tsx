import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeOS AI — Unified Command & Knowledge Workspace",
  description: "AI focus dashboard, RAG document assistant, knowledge graph, conflict resolver, and task hub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090c14] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
