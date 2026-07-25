"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { ToastProvider } from "@/context/ToastContext";
import { Modals } from "@/components/Modals";
import { Toast } from "@/components/Toast";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ToastProvider>
        <ModalProvider>
          {children}
          <Modals />
          <Toast />
        </ModalProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
