"use client";

import { useActionState } from "react";
import { uploadGalleryAction, type ActionState } from "@/app/actions/admin";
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

export function GalleryForm() {
  const [state, action, pending] = useActionState(uploadGalleryAction, initial);

  return (
    <form action={action} encType="multipart/form-data" className={adminFormClass}>
      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="gallery-title">Title</FieldLabel>
          <input
            id="gallery-title"
            name="title"
            placeholder="Photo title"
            required
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="gallery-category">Category</FieldLabel>
          <input
            id="gallery-category"
            name="category"
            placeholder="Members"
            defaultValue="Members"
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="gallery-caption">Caption</FieldLabel>
          <input
            id="gallery-caption"
            name="caption"
            placeholder="Short caption"
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="gallery-file">Image file</FieldLabel>
          <input
            id="gallery-file"
            name="file"
            type="file"
            accept="image/*"
            required
            className="min-h-12 w-full border border-[#d8d3c9] bg-white px-3 py-2 text-sm text-navy file:mr-3 file:min-h-9 file:border-0 file:bg-navy file:px-4 file:text-sm file:font-medium file:text-cream hover:file:bg-navy-deep"
          />
        </div>
        <div className="flex items-end">
          <label className={`${adminCheckClass} w-full`}>
            <input type="checkbox" name="publish" defaultChecked className="size-4 accent-navy" />
            Publish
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
            {pending ? "Uploading…" : "Upload photo"}
          </button>
        </div>
      </div>
    </form>
  );
}
