"use client";

import { ArrowUpRight, CircleCheck, LoaderCircle, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ProfessionalLinks } from "./ProfessionalLinks";

const configuredFormId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim();
const formId = configuredFormId && /^[a-z0-9]{6,32}$/i.test(configuredFormId) ? configuredFormId : "mljnrvwv";
const endpoint = `https://formspree.io/f/${formId}`;

const ContactContext = createContext<(opener: HTMLElement | null) => void>(() => {});
export const useContactDialog = () => useContext(ContactContext);

export function ContactDialogProvider({ children, resume }: { children: ReactNode; resume: string | null }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  const pending = useRef(false);
  const retryAfter = useRef(0);
  const [feedback, setFeedback] = useState({ state: "idle", text: "" });

  function open(opener: HTMLElement | null) {
    if (!dialog.current || dialog.current.open) return;
    previous.current = opener;
    dialog.current.showModal();
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const subject = String(fields.get("subject") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (pending.current || fields.get("_gotcha")) return;
    if (name.length < 2 || subject.length < 3 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback({ state: "error", text: "Enter a valid email, a subject, and a message of at least 10 characters." });
      return;
    }
    if (Date.now() < retryAfter.current) {
      setFeedback({ state: "error", text: "Too many attempts. Please wait a moment before trying again." });
      return;
    }
    pending.current = true;
    setFeedback({ state: "sending", text: "Sending your message…" });
    const payload = new FormData();
    for (const [key, value] of Object.entries({ name, email, subject, message, _gotcha: "" })) payload.set(key, value);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
        redirect: "error",
        signal: AbortSignal.timeout(12000),
      });
      if (response.status === 429) {
        const delay = Number(response.headers.get("Retry-After")) || 30;
        retryAfter.current = Date.now() + delay * 1000;
        setFeedback({ state: "error", text: "Too many attempts. Please wait a moment before trying again." });
        return;
      }
      const result: { ok?: boolean } = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Message not accepted");
      form.reset();
      setFeedback({ state: "success", text: "Message received. Thank you for getting in touch." });
    } catch {
      setFeedback({ state: "error", text: "Sending couldn’t be confirmed. Your message is still here. Please try again." });
    } finally {
      pending.current = false;
    }
  }

  return <ContactContext.Provider value={open}>
    {children}
    <dialog ref={dialog} id="contact-dialog" className="contact-dialog" aria-labelledby="contact-dialog-title"
      aria-describedby="contact-dialog-description" data-lenis-prevent
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={() => previous.current?.focus({ preventScroll: true })}>
      <div className="contact-dialog-body">
        <button type="button" className="icon-button dialog-close" aria-label="Close contact form" onClick={() => dialog.current?.close()}>
          <X size={20} aria-hidden="true" />
        </button>
        <h2 id="contact-dialog-title">Let’s build something together.</h2>
        <p id="contact-dialog-description">Have a project, an opportunity, or just want to connect? I’d love to hear from you.</p>
        <form onSubmit={send}>
          <fieldset disabled={feedback.state === "sending"}>
            <div className="contact-fields">
              <label>Full name<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
              <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
            </div>
            <label>Subject<input name="subject" required minLength={3} maxLength={140} /></label>
            <label>Message<textarea name="message" rows={3} required minLength={10} maxLength={2000} /></label>
          </fieldset>
          <input name="_gotcha" tabIndex={-1} autoComplete="off" hidden />
          <div className="contact-form-actions">
            <button type="submit" className="light-button" disabled={feedback.state === "sending"}>
              Send message
              {feedback.state === "sending"
                ? <LoaderCircle size={16} className="contact-spinner" aria-hidden="true" />
                : <ArrowUpRight size={16} aria-hidden="true" />}
            </button>
          </div>
          <p className="contact-feedback" role="status" data-state={feedback.state}>
            {feedback.state === "success" && <CircleCheck size={17} aria-hidden="true" />}
            {feedback.text}
          </p>
        </form>
        <ProfessionalLinks resume={resume} />
      </div>
    </dialog>
  </ContactContext.Provider>;
}
