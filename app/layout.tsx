import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lever | Sites e sistemas para o seu negócio",
  description: "A Lever cria sites e sistemas de agendamento para negócios locais. Você conversa direto com quem constrói.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
