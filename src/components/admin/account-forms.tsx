"use client";

import { useActionState } from "react";
import {
  createAccountAction,
  updatePasswordAction,
  type ActionState,
} from "@/app/actions/admin";
import {
  FieldLabel,
  adminFormActionsClass,
  adminFormClass,
  adminFormGridClass,
  adminFormSpanFull,
  fieldClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/admin/admin-ui";

const initial: ActionState = {};

export function CreateAccountForm() {
  const [state, action, pending] = useActionState(createAccountAction, initial);

  return (
    <form action={action} className={adminFormClass}>
      <div className={adminFormGridClass}>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="account-email">Email</FieldLabel>
          <input
            id="account-email"
            name="email"
            type="email"
            required
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="account-password">Password</FieldLabel>
          <input
            id="account-password"
            name="password"
            type="text"
            required
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="account-role">Role</FieldLabel>
          <select id="account-role" name="role" defaultValue="STAFF" className={fieldClass}>
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
            <option value="COMPANY">Company</option>
          </select>
        </div>

        {state.error ? (
          <p className={`text-sm text-[#6b2d22] ${adminFormSpanFull}`}>{state.error}</p>
        ) : null}
        {state.success ? (
          <p className={`text-sm text-[#1c4532] ${adminFormSpanFull}`}>{state.success}</p>
        ) : null}

        <div className={adminFormActionsClass}>
          <button type="submit" disabled={pending} className={primaryButtonClass}>
            {pending ? "Creating…" : "Create account"}
          </button>
        </div>
      </div>
    </form>
  );
}

export function UpdatePasswordForm({ userId }: { userId: string }) {
  const [state, action, pending] = useActionState(updatePasswordAction, initial);

  return (
    <form action={action} className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <input type="hidden" name="id" value={userId} />
      <input
        name="password"
        type="text"
        required
        placeholder="New password"
        aria-label="New password"
        className={`${fieldClass} sm:min-w-[14rem] sm:flex-1`}
      />
      <button type="submit" disabled={pending} className={secondaryButtonClass}>
        {pending ? "Updating…" : "Update"}
      </button>
      {state.error ? <span className="text-xs text-[#6b2d22]">{state.error}</span> : null}
      {state.success ? <span className="text-xs text-[#1c4532]">{state.success}</span> : null}
    </form>
  );
}
