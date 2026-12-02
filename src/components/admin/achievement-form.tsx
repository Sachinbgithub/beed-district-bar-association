"use client";

import { useActionState } from "react";
import {
  createAchievementAction,
  updateAchievementAction,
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

export type AchievementFormDefaults = {
  id: string;
  category: string;
  title: string;
  description: string;
  image?: string | null;
  sortOrder: number;
  isPublished: boolean;
};

export function AchievementForm({ defaults }: { defaults?: AchievementFormDefaults }) {
  const actionFn = defaults?.id ? updateAchievementAction : createAchievementAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="ach-title">Title</FieldLabel>
          <input
            id="ach-title"
            name="title"
            required
            defaultValue={defaults?.title}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="ach-category">Category</FieldLabel>
          <input
            id="ach-category"
            name="category"
            required
            defaultValue={defaults?.category}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="ach-desc">Description</FieldLabel>
          <textarea
            id="ach-desc"
            name="description"
            required
            defaultValue={defaults?.description}
            className={`${fieldClass} min-h-28`}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="ach-image">Image path</FieldLabel>
          <input
            id="ach-image"
            name="image"
            defaultValue={defaults?.image ?? ""}
            className={fieldClass}
            placeholder="/images/gallery/seminar.jpg"
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="ach-sort">Sort order</FieldLabel>
          <input
            id="ach-sort"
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
            {pending ? "Saving…" : editing ? "Update achievement" : "Save achievement"}
          </button>
        </div>
      </div>
    </form>
  );
}
