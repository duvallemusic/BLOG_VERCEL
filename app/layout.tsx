import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Vercel",
  description: "Blog com artigos renderizados dinamicamente usando App Router."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
