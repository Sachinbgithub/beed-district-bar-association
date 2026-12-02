"use client";

import { useActionState } from "react";
import { saveSiteSettingsAction, type ActionState } from "@/app/actions/admin";
import type { SiteSettingsData } from "@/services/site-settings";
import {
  FieldLabel,
  adminFormActionsClass,
  adminFormClass,
  adminFormGridClass,
  adminFormSpanFull,
  adminFormSpanTwo,
  fieldClass,
  primaryButtonClass,
} from "@/components/admin/admin-ui";

const initial: ActionState = {};

export function SettingsForm({ settings }: { settings: SiteSettingsData }) {
  const [state, action, pending] = useActionState(saveSiteSettingsAction, initial);
  const hours = settings.officeHours;
  const usefulLinksText = settings.usefulLinks
    .map((l) => `${l.label}|${l.href}`)
    .join("\n");

  return (
    <form action={action} className={adminFormClass}>
      <div className={adminFormGridClass}>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="settings-name">Association name</FieldLabel>
          <input
            id="settings-name"
            name="name"
            required
            defaultValue={settings.name}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-short">Short name</FieldLabel>
          <input
            id="settings-short"
            name="shortName"
            defaultValue={settings.shortName}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanTwo}`}>
          <FieldLabel htmlFor="settings-tagline">Tagline</FieldLabel>
          <input
            id="settings-tagline"
            name="tagline"
            defaultValue={settings.tagline}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-year">Established</FieldLabel>
          <input
            id="settings-year"
            name="established"
            type="number"
            defaultValue={settings.established}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="settings-desc">Description</FieldLabel>
          <textarea
            id="settings-desc"
            name="description"
            defaultValue={settings.description}
            className={`${fieldClass} min-h-24`}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="settings-hero">Hero image</FieldLabel>
          <input
            id="settings-hero"
            name="heroImage"
            defaultValue={settings.heroImage ?? ""}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-addr1">Address line 1</FieldLabel>
          <input
            id="settings-addr1"
            name="addressLine1"
            defaultValue={settings.address.line1}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-addr2">Address line 2</FieldLabel>
          <input
            id="settings-addr2"
            name="addressLine2"
            defaultValue={settings.address.line2}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-state">State</FieldLabel>
          <input
            id="settings-state"
            name="state"
            defaultValue={settings.address.state}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-country">Country</FieldLabel>
          <input
            id="settings-country"
            name="country"
            defaultValue={settings.address.country}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-phone">Phone</FieldLabel>
          <input
            id="settings-phone"
            name="phone"
            defaultValue={settings.phone}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="settings-phone-alt">Alternate phone</FieldLabel>
          <input
            id="settings-phone-alt"
            name="phoneAlt"
            defaultValue={settings.phoneAlt ?? ""}
            className={fieldClass}
          />
        </div>
        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="settings-email">Email</FieldLabel>
          <input
            id="settings-email"
            name="email"
            type="email"
            required
            defaultValue={settings.email}
            className={fieldClass}
          />
        </div>

        <div className={`${adminFormSpanFull} border border-[#d8d3c9] bg-[#faf9f6] p-4 sm:p-5`}>
          <p className="mb-3 text-[11px] font-semibold tracking-[0.1em] text-navy/65 uppercase">
            Office hours
          </p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="grid gap-2">
                <input
                  name={`officeDays${i}`}
                  defaultValue={hours[i]?.days ?? ""}
                  className={fieldClass}
                  placeholder="Days"
                  aria-label={`Office days ${i + 1}`}
                />
                <input
                  name={`officeHours${i}`}
                  defaultValue={hours[i]?.hours ?? ""}
                  className={fieldClass}
                  placeholder="Hours"
                  aria-label={`Office hours ${i + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={`grid gap-1.5 ${adminFormSpanFull}`}>
          <FieldLabel htmlFor="settings-links">Useful links</FieldLabel>
          <textarea
            id="settings-links"
            name="usefulLinks"
            defaultValue={usefulLinksText}
            className={`${fieldClass} min-h-24`}
            placeholder="Label|https://example.com"
          />
        </div>

        {state.error ? (
          <p className={`text-sm text-[#6b2d22] ${adminFormSpanFull}`}>{state.error}</p>
        ) : null}
        {state.success ? (
          <p className={`text-sm text-[#1c4532] ${adminFormSpanFull}`}>{state.success}</p>
        ) : null}

        <div className={adminFormActionsClass}>
          <button type="submit" disabled={pending} className={primaryButtonClass}>
            {pending ? "Saving…" : "Save settings"}
          </button>
        </div>
      </div>
    </form>
  );
}
