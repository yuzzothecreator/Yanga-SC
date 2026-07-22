import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yanga SC | Young Africans Sports Club & Young Africa Sports Cup",
  description:
    "Official portal of Young Africans Sports Club (Yanga SC) and the Young Africa Sports Cup in Dar es Salaam, Tanzania. Fixtures, squad, fan zone, and Youth Cup registration.",
  keywords: [
    "Yanga SC",
    "Young Africans",
    "Tanzanian Premier League",
    "Young Africa Sports Cup",
    "Benjamin Mkapa Stadium",
    "Dar es Salaam",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${jakarta.variable} h-full`}>
      <body className="min-h-full bg-yanga-surface font-body text-yanga-black antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
