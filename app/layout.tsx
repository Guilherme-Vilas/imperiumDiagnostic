import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ImperiumTheme } from "@/components/imperium-theme";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Imperium Diagnostic Engine | Auditoria de Oportunidade",
  description: "Descubra quanto dinheiro sua empresa está perdendo por falta de automação e IA.",
  icons: {
    icon: "/imperium/Icon.png",
    shortcut: "/imperium/Icon.png",
    apple: "/imperium/Icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}>
        <ImperiumTheme />
        {children}
      </body>
    </html>
  );
}
