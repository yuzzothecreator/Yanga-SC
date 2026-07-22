"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { Modals } from "@/components/Modals";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ModalProvider>
        {children}
        <Modals />
      </ModalProvider>
    </LanguageProvider>
  );
}
