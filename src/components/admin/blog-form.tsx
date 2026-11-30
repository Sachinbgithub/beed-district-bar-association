"use client";

import { useActionState } from "react";
import {
  createBlogAction,
  updateBlogAction,
  type ActionState,
} from "@/app/actions/admin";
import {
  FieldLabel,
  adminCheckClass,
  adminFormActionsClass,
  adminFormClass,
  adminFormGridClass,
  adminFormSpanFull,
  fieldClass,
  primaryButtonClass,
} from "@/components/admin/admin-ui";

const initial: ActionState = {};

export type BlogFormDefaults = {
  id: string;
  title: string;
  body: string;
  isPublished?: boolean;
};

export function BlogForm({ defaults }: { defaults?: BlogFormDefaults }) {
  const actionFn = defaults?.id ? updateBlogAction : createBlogAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="blog-title">Title</FieldLabel>
          <input
            id="blog-title"
            name="title"
            placeholder="Post title"
            required
            defaultValue={defaults?.title}
            className={fieldClass}
          />
        </div>

        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="blog-body">Body</FieldLabel>
          <textarea
            id="blog-body"
            name="body"
            placeholder="Write the full post…"
            required
            defaultValue={defaults?.body}
            className={`${fieldClass} min-h-52`}
          />
        </div>

        <div className={adminFormSpanFull}>
          <label className={adminCheckClass}>
            <input
              type="checkbox"
              name="publish"
              defaultChecked={defaults?.isPublished}
              className="size-4 accent-navy"
            />
            Publish now and email active members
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
            {pending ? "Saving…" : editing ? "Update post" : "Save post"}
          </button>
        </div>
      </div>
    </form>
  );
}
