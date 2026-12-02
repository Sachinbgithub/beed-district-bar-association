"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContactAction, type ActionState } from "@/app/actions/admin";
import { fieldClass, primaryButtonClass } from "@/components/admin/admin-ui";

const initial: ActionState = {};

export type ContactFormLabels = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  selectSubject: string;
  send: string;
  sending: string;
  subjects: {
    membership: string;
    idCard: string;
    welfare: string;
    event: string;
    general: string;
  };
};

export function ContactForm({ labels }: { labels: ContactFormLabels }) {
  const [state, action, pending] = useActionState(submitContactAction, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <form ref={formRef} action={action} className="mt-6 grid gap-4">
      <label className="grid gap-1.5 text-sm text-navy">
        {labels.fullName}
        <input name="name" required className={fieldClass} autoComplete="name" />
      </label>
      <label className="grid gap-1.5 text-sm text-navy">
        {labels.email}
        <input name="email" type="email" required className={fieldClass} autoComplete="email" />
      </label>
      <label className="grid gap-1.5 text-sm text-navy">
        {labels.phone}
        <input name="phone" type="tel" className={fieldClass} autoComplete="tel" />
      </label>
      <label className="grid gap-1.5 text-sm text-navy">
        {labels.subject}
        <select name="subject" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            {labels.selectSubject}
          </option>
          <option value={labels.subjects.membership}>{labels.subjects.membership}</option>
          <option value={labels.subjects.idCard}>{labels.subjects.idCard}</option>
          <option value={labels.subjects.welfare}>{labels.subjects.welfare}</option>
          <option value={labels.subjects.event}>{labels.subjects.event}</option>
          <option value={labels.subjects.general}>{labels.subjects.general}</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm text-navy">
        {labels.message}
        <textarea name="message" required className={`${fieldClass} min-h-28`} />
      </label>
      {state.error ? <p className="text-sm text-[#6b2d22]">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-[#1c4532]">{state.success}</p> : null}
      <button type="submit" disabled={pending} className={primaryButtonClass}>
        {pending ? labels.sending : labels.send}
      </button>
    </form>
  );
}
