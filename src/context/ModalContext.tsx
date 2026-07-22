"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ModalType = "ticket" | "register" | null;

interface ModalContextValue {
  modal: ModalType;
  openTicket: () => void;
  openRegister: () => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalType>(null);

  const openTicket = useCallback(() => setModal("ticket"), []);
  const openRegister = useCallback(() => setModal("register"), []);
  const closeModal = useCallback(() => setModal(null), []);

  const value = useMemo(
    () => ({ modal, openTicket, openRegister, closeModal }),
    [modal, openTicket, openRegister, closeModal],
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return ctx;
}
