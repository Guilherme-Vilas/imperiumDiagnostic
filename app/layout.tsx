import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ImperiumTheme } from "@/components/imperium-theme";
import { ClerkProvider } from "@clerk/nextjs";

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
  // Only wrap with ClerkProvider if we have valid Clerk keys
  const hasValidClerkKey = 
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && 
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY !== "pk_test_demo" &&
    !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.includes("your_");

  return (
    <ClerkProvider publishableKey={hasValidClerkKey ? process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY : undefined}>
      <html lang="pt-BR" className="dark">
        <body className={inter.className}>
          <ImperiumTheme />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
