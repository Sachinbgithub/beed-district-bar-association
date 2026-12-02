"use client";

import { useActionState } from "react";
import {
  createNoticeAction,
  updateNoticeAction,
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

export type NoticeFormDefaults = {
  id: string;
  title: string;
  body: string;
  category: string;
  pdfFileName?: string | null;
  isPublished?: boolean;
};

export function NoticeForm({ defaults }: { defaults?: NoticeFormDefaults }) {
  const actionFn = defaults?.id ? updateNoticeAction : createNoticeAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="notice-title">Title</FieldLabel>
          <input
            id="notice-title"
            name="title"
            placeholder="e.g. Court Sitting List — November"
            required
            defaultValue={defaults?.title}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="notice-category">Category</FieldLabel>
          <select
            id="notice-category"
            name="category"
            defaultValue={defaults?.category ?? "General"}
            className={fieldClass}
          >
            <option>Circular</option>
            <option>Office Order</option>
            <option>Election</option>
            <option>Welfare</option>
            <option>General</option>
            <option>Meeting</option>
          </select>
        </div>

        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="notice-body">Body</FieldLabel>
          <textarea
            id="notice-body"
            name="body"
            placeholder="Full notice text"
            required
            defaultValue={defaults?.body}
            className={`${fieldClass} min-h-36`}
          />
        </div>

        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="notice-pdf">PDF file name</FieldLabel>
          <input
            id="notice-pdf"
            name="pdfFileName"
            placeholder="Sitting-List.pdf"
            defaultValue={defaults?.pdfFileName ?? ""}
            className={fieldClass}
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
            Publish now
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
            {pending ? "Saving…" : editing ? "Update notice" : "Save notice"}
          </button>
        </div>
      </div>
    </form>
  );
}
