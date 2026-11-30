"use client";

import { useActionState } from "react";
import {
  createAboutBlockAction,
  updateAboutBlockAction,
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

const SECTIONS = [
  { value: "history", label: "History paragraph" },
  { value: "objective", label: "Objective" },
  { value: "facility", label: "Facility" },
  { value: "membership_eligibility", label: "Membership eligibility" },
  { value: "membership_requirement", label: "Membership requirement" },
  { value: "membership_fee", label: "Membership fee" },
];

export type AboutBlockFormDefaults = {
  id: string;
  section: string;
  title?: string | null;
  body: string;
  image?: string | null;
  amount?: string | null;
  sortOrder: number;
  isPublished: boolean;
};

export function AboutBlockForm({ defaults }: { defaults?: AboutBlockFormDefaults }) {
  const actionFn = defaults?.id ? updateAboutBlockAction : createAboutBlockAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="about-section">Section</FieldLabel>
          <select
            id="about-section"
            name="section"
            defaultValue={defaults?.section ?? "history"}
            className={fieldClass}
          >
            {SECTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="about-title">Title</FieldLabel>
          <input
            id="about-title"
            name="title"
            defaultValue={defaults?.title ?? ""}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="about-body">Body</FieldLabel>
          <textarea
            id="about-body"
            name="body"
            required
            defaultValue={defaults?.body}
            className={`${fieldClass} min-h-28`}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="about-image">Image path</FieldLabel>
          <input
            id="about-image"
            name="image"
            defaultValue={defaults?.image ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="about-amount">Fee amount</FieldLabel>
          <input
            id="about-amount"
            name="amount"
            defaultValue={defaults?.amount ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="about-sort">Sort order</FieldLabel>
          <input
            id="about-sort"
            name="sortOrder"
            type="number"
            defaultValue={defaults?.sortOrder ?? 0}
            className={fieldClass}
          />
        </div>
        <div className={adminFormSpanFull}>
          <label className={adminCheckClass}>
            <input
              type="checkbox"
              name="publish"
              defaultChecked={defaults?.isPublished ?? true}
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
            {pending ? "Saving…" : editing ? "Update block" : "Save block"}
          </button>
        </div>
      </div>
    </form>
  );
}
