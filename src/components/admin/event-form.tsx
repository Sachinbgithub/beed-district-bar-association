"use client";

import { useActionState } from "react";
import {
  createEventAction,
  updateEventAction,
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

export type EventFormDefaults = {
  id: string;
  title: string;
  description?: string | null;
  venue?: string | null;
  startsAt: string | Date;
  category: string;
  image?: string | null;
  isPublished?: boolean;
};

function toDatetimeLocal(value: string | Date) {
  const d = typeof value === "string" ? new Date(value) : value;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function EventForm({ defaults }: { defaults?: EventFormDefaults }) {
  const actionFn = defaults?.id ? updateEventAction : createEventAction;
  const [state, action, pending] = useActionState(actionFn, initial);
  const editing = Boolean(defaults?.id);

  return (
    <form key={defaults?.id ?? "create"} action={action} className={adminFormClass}>
      {editing ? <input type="hidden" name="id" value={defaults!.id} /> : null}

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="event-title">Title</FieldLabel>
          <input
            id="event-title"
            name="title"
            placeholder="e.g. Foundation Day Lecture"
            required
            defaultValue={defaults?.title}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="event-category">Category</FieldLabel>
          <select
            id="event-category"
            name="category"
            defaultValue={defaults?.category ?? "Seminar"}
            className={fieldClass}
          >
            <option>Seminar</option>
            <option>Meeting</option>
            <option>Cultural</option>
            <option>Welfare</option>
            <option>Sports</option>
          </select>
        </div>

        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="event-description">Description</FieldLabel>
          <textarea
            id="event-description"
            name="description"
            placeholder="Programme note"
            defaultValue={defaults?.description ?? ""}
            className={`${fieldClass} min-h-28`}
          />
        </div>

        <div className="grid gap-1.5">
          <FieldLabel htmlFor="event-venue">Venue</FieldLabel>
          <input
            id="event-venue"
            name="venue"
            placeholder="District Court Hall, Beed"
            defaultValue={defaults?.venue ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="event-starts">Starts at</FieldLabel>
          <input
            id="event-starts"
            name="startsAt"
            type="datetime-local"
            required
            defaultValue={defaults?.startsAt ? toDatetimeLocal(defaults.startsAt) : undefined}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="event-image">Image path</FieldLabel>
          <input
            id="event-image"
            name="image"
            placeholder="/images/gallery/seminar.jpg"
            defaultValue={defaults?.image ?? ""}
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
            {pending ? "Saving…" : editing ? "Update event" : "Save event"}
          </button>
        </div>
      </div>
    </form>
  );
}
