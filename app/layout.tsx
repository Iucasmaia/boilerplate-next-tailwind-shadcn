import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maia Front",
  description: "Boilerplate Next.js com TypeScript, Tailwind CSS e Shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

