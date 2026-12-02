"use client";

import { useActionState } from "react";
import { updateMemberAction, type ActionState } from "@/app/actions/admin";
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

export type MemberFormDefaults = {
  id: string;
  fullName: string;
  enrollmentNo?: string | null;
  phone?: string | null;
  city?: string | null;
  chamber?: string | null;
  practiceArea?: string | null;
  category: string;
  specialization?: string | null;
  yearOfEnrollment?: number | null;
  accent: string;
  initials?: string | null;
  isPublic: boolean;
  isActive: boolean;
};

export function MemberForm({ defaults }: { defaults: MemberFormDefaults }) {
  const [state, action, pending] = useActionState(updateMemberAction, initial);

  return (
    <form key={defaults.id} action={action} className={adminFormClass}>
      <input type="hidden" name="id" value={defaults.id} />

      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="member-name">Full name</FieldLabel>
          <input
            id="member-name"
            name="fullName"
            required
            defaultValue={defaults.fullName}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-enrollment">Enrollment no.</FieldLabel>
          <input
            id="member-enrollment"
            name="enrollmentNo"
            defaultValue={defaults.enrollmentNo ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-phone">Phone</FieldLabel>
          <input
            id="member-phone"
            name="phone"
            defaultValue={defaults.phone ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-city">City</FieldLabel>
          <input
            id="member-city"
            name="city"
            defaultValue={defaults.city ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-chamber">Chamber</FieldLabel>
          <input
            id="member-chamber"
            name="chamber"
            defaultValue={defaults.chamber ?? ""}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="member-practice">Practice area</FieldLabel>
          <input
            id="member-practice"
            name="practiceArea"
            defaultValue={defaults.practiceArea ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-category">Category</FieldLabel>
          <select
            id="member-category"
            name="category"
            defaultValue={defaults.category}
            className={fieldClass}
          >
            <option>Life Member</option>
            <option>Women Advocate</option>
            <option>Annual Member</option>
            <option>Senior Advocate</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-spec">Specialization</FieldLabel>
          <input
            id="member-spec"
            name="specialization"
            defaultValue={defaults.specialization ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-year">Year of enrollment</FieldLabel>
          <input
            id="member-year"
            name="yearOfEnrollment"
            type="number"
            defaultValue={defaults.yearOfEnrollment ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-accent">Accent</FieldLabel>
          <select
            id="member-accent"
            name="accent"
            defaultValue={defaults.accent}
            className={fieldClass}
          >
            <option value="blue">Blue</option>
            <option value="pink">Pink</option>
            <option value="green">Green</option>
            <option value="orange">Orange</option>
            <option value="purple">Purple</option>
            <option value="teal">Teal</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="member-initials">Initials</FieldLabel>
          <input
            id="member-initials"
            name="initials"
            defaultValue={defaults.initials ?? ""}
            className={fieldClass}
          />
        </div>
        <div className={`flex flex-wrap gap-3 ${adminFormSpanFull}`}>
          <label className={adminCheckClass}>
            <input
              type="checkbox"
              name="isPublic"
              defaultChecked={defaults.isPublic}
              className="size-4 accent-navy"
            />
            Public directory
          </label>
          <label className={adminCheckClass}>
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={defaults.isActive}
              className="size-4 accent-navy"
            />
            Active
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
            {pending ? "Saving…" : "Update member"}
          </button>
        </div>
      </div>
    </form>
  );
}
