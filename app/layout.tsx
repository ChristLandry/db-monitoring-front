import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Monitoring Platform",
  description: "Interface Next.js pour consommer l'API de monitoring",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
