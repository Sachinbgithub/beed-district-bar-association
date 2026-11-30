"use client";

import { useActionState } from "react";
import {
  createOfficeBearerAction,
  updateOfficeBearerAction,
  type ActionState,
} from "@/app/actions/admin";
import {
  FieldLabel,
  adminCheckClass,
  adminFormActionsClass,
  adminFormClass,
  adminFormGridClass,
  adminFormSpanFull,
  adminFormSpanTwo,
  fieldClass,
  primaryButtonClass,
} from "@/components/admin/admin-ui";

const initial: ActionState = {};

export type BearerFormDefaults = {
  id: string;
  fullName: string;
  designation: string;
  initials: string;
  accent: string;
  chamberNo?: string | null;
  phone?: string | null;
  email?: string | null;
  enrollmentNo?: string | null;
  inOfficeSince: string;
  term: string;
  message?: string | null;
  sortOrder: number;
  isPublished: boolean;
};

export function BearerForm({ defaults }: { defaults?: BearerFormDefaults }) {
  const actionFn = defaults?.id ? updateOfficeBearerAction : createOfficeBearerAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="bearer-name">Full name</FieldLabel>
          <input
            id="bearer-name"
            name="fullName"
            required
            defaultValue={defaults?.fullName}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-designation">Designation</FieldLabel>
          <input
            id="bearer-designation"
            name="designation"
            required
            defaultValue={defaults?.designation}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-initials">Initials</FieldLabel>
          <input
            id="bearer-initials"
            name="initials"
            required
            defaultValue={defaults?.initials}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-since">In office since</FieldLabel>
          <input
            id="bearer-since"
            name="inOfficeSince"
            required
            defaultValue={defaults?.inOfficeSince}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-term">Term</FieldLabel>
          <input
            id="bearer-term"
            name="term"
            required
            defaultValue={defaults?.term}
            className={fieldClass}
            placeholder="2024–2026"
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-chamber">Chamber no.</FieldLabel>
          <input
            id="bearer-chamber"
            name="chamberNo"
            defaultValue={defaults?.chamberNo ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-phone">Phone</FieldLabel>
          <input
            id="bearer-phone"
            name="phone"
            defaultValue={defaults?.phone ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-email">Email</FieldLabel>
          <input
            id="bearer-email"
            name="email"
            type="email"
            defaultValue={defaults?.email ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-enrollment">Enrollment no.</FieldLabel>
          <input
            id="bearer-enrollment"
            name="enrollmentNo"
            defaultValue={defaults?.enrollmentNo ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-accent">Accent</FieldLabel>
          <select
            id="bearer-accent"
            name="accent"
            defaultValue={defaults?.accent ?? "gold"}
            className={fieldClass}
          >
            <option value="gold">Gold</option>
            <option value="blue">Blue</option>
            <option value="tan">Tan</option>
            <option value="sky">Sky</option>
            <option value="green">Green</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="bearer-sort">Sort order</FieldLabel>
          <input
            id="bearer-sort"
            name="sortOrder"
            type="number"
            defaultValue={defaults?.sortOrder ?? 0}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="bearer-message">Message</FieldLabel>
          <textarea
            id="bearer-message"
            name="message"
            defaultValue={defaults?.message ?? ""}
            className={`${fieldClass} min-h-24`}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="bearer-photo">Photo</FieldLabel>
          <input
            id="bearer-photo"
            name="photo"
            type="file"
            accept="image/*"
            className="min-h-12 w-full border border-[#d8d3c9] bg-white px-3 py-2 text-sm text-navy file:mr-3 file:min-h-9 file:border-0 file:bg-navy file:px-4 file:text-sm file:font-medium file:text-cream"
          />
        </div>
        <div className="flex items-end">
          <label className={`${adminCheckClass} w-full`}>
            <input
              type="checkbox"
              name="publish"
              defaultChecked={defaults?.isPublished}
              className="size-4 accent-navy"
            />
            Published
          </label>
        </div>

        {state.error ? (
          <p className={`text-sm text-[#6b2d22] ${adminFormSpanFull}`}>{state.error}</p>
        ) : null}
        {state.success ? (
          <p className={`text-sm text-[#1c4532] ${adminFormSpanFull}`}>{state.success}</p>
        ) : null}

        <div className={adminFormActionsClass}>
          <button type="submit" disabled={pending} className={primaryButtonClass}>
            {pending ? "Saving…" : editing ? "Update bearer" : "Save bearer"}
          </button>
        </div>
      </div>
    </form>
  );
}
