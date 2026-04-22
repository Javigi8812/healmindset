import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NewCo · Prototipo MVP",
  description:
    "Prototipo navegable del MVP de NewCo — plataforma SaaS FUNDAE de salud mental laboral.",
  icons: {
    icon: "/logo-newco.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
