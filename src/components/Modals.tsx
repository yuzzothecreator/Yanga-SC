"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { upcomingMatches } from "@/data/matches";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-yanga-black/80 backdrop-blur-sm"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto border border-yanga-gold/30 bg-white shadow-2xl sm:rounded-lg"
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-yanga-green/10 bg-yanga-black px-5 py-4 text-white">
          <div>
            <h2 id={titleId} className="font-display text-2xl text-yanga-gold">
              {title}
            </h2>
            <p className="mt-1 text-sm text-white/60">{subtitle}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-md border border-white/15 p-2 hover:border-yanga-gold hover:text-yanga-gold"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="mb-4 block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-yanga-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-md border border-yanga-green/20 bg-yanga-surface px-3 py-2.5 text-sm outline-none transition focus:border-yanga-green focus:ring-2 focus:ring-yanga-green/20";

export function TicketModal() {
  const { t } = useLanguage();
  const { closeModal } = useModal();
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <ModalShell
      title={t.modals.ticketTitle}
      subtitle={t.modals.ticketSub}
      onClose={closeModal}
    >
      {done ? (
        <div className="py-6 text-center">
          <p className="font-display text-3xl text-yanga-green">Asante!</p>
          <p className="mt-3 text-sm text-yanga-muted">{t.modals.successTicket}</p>
          <button
            type="button"
            onClick={closeModal}
            className="btn-press mt-6 rounded-md bg-yanga-green px-5 py-2.5 text-xs font-bold uppercase text-white"
          >
            {t.modals.close}
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <Field label={t.modals.match}>
            <select className={inputClass} required defaultValue={upcomingMatches[0]?.id}>
              {upcomingMatches.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.home} vs {m.away} · {m.date}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t.modals.name}>
            <input className={inputClass} required name="name" autoComplete="name" />
          </Field>
          <Field label={t.modals.email}>
            <input
              className={inputClass}
              required
              type="email"
              name="email"
              autoComplete="email"
            />
          </Field>
          <Field label={t.modals.phone}>
            <input
              className={inputClass}
              required
              type="tel"
              name="phone"
              autoComplete="tel"
            />
          </Field>
          <Field label={t.modals.tickets}>
            <input
              className={inputClass}
              required
              type="number"
              min={1}
              max={10}
              defaultValue={2}
              name="tickets"
            />
          </Field>
          <button
            type="submit"
            className="btn-press w-full rounded-md bg-yanga-gold py-3 text-sm font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep"
          >
            {t.modals.submitTicket}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function RegisterModal() {
  const { t } = useLanguage();
  const { closeModal } = useModal();
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <ModalShell
      title={t.modals.registerTitle}
      subtitle={t.modals.registerSub}
      onClose={closeModal}
    >
      {done ? (
        <div className="py-6 text-center">
          <p className="font-display text-3xl text-yanga-green">Karibu!</p>
          <p className="mt-3 text-sm text-yanga-muted">{t.modals.successRegister}</p>
          <button
            type="button"
            onClick={closeModal}
            className="btn-press mt-6 rounded-md bg-yanga-green px-5 py-2.5 text-xs font-bold uppercase text-white"
          >
            {t.modals.close}
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <Field label={t.modals.teamName}>
            <input className={inputClass} required name="team" />
          </Field>
          <Field label={t.modals.name}>
            <input className={inputClass} required name="contact" autoComplete="name" />
          </Field>
          <Field label={t.modals.email}>
            <input
              className={inputClass}
              required
              type="email"
              name="email"
              autoComplete="email"
            />
          </Field>
          <Field label={t.modals.phone}>
            <input
              className={inputClass}
              required
              type="tel"
              name="phone"
              autoComplete="tel"
            />
          </Field>
          <Field label={t.modals.category}>
            <select className={inputClass} required defaultValue="U-17">
              <option>U-13</option>
              <option>U-15</option>
              <option>U-17</option>
              <option>U-19</option>
              <option>Grassroots Open</option>
            </select>
          </Field>
          <Field label={t.modals.message}>
            <textarea className={inputClass} rows={3} name="message" />
          </Field>
          <button
            type="submit"
            className="btn-press w-full rounded-md bg-yanga-green py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light"
          >
            {t.modals.submitRegister}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function Modals() {
  const { modal } = useModal();
  if (modal === "ticket") return <TicketModal />;
  if (modal === "register") return <RegisterModal />;
  return null;
}
