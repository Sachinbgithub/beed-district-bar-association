"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { registerAction, type AuthState } from "@/app/actions/auth";
import { fieldClass, primaryButtonClass } from "@/components/admin/admin-ui";

const initial: AuthState = {};

export type RegisterFormLabels = {
  title: string;
  hint: string;
  eligibility?: string;
  fullName: string;
  email: string;
  mobile: string;
  enrollmentNo: string;
  chamber: string;
  practiceArea: string;
  selectPractice: string;
  password: string;
  apply: string;
  submitting: string;
  alreadyMember: string;
  loginLink: string;
  practiceOptions: {
    civil: string;
    criminal: string;
    family: string;
    revenue: string;
    labour: string;
    other: string;
  };
  siteName?: string;
  siteTagline?: string;
  imageSrc?: string;
};

export function RegisterForm({ labels }: { labels: RegisterFormLabels }) {
  const [state, action, pending] = useActionState(registerAction, initial);
  const imageSrc = labels.imageSrc || "/images/hero/district-court.jpg";

  return (
    <div className="flex min-h-[calc(100dvh-5.5rem)] w-full flex-1 overflow-hidden border border-border bg-white shadow-[0_12px_40px_rgba(26,39,68,0.08)] lg:grid lg:grid-cols-[minmax(18rem,0.95fr)_minmax(0,1.2fr)]">
      <aside className="relative min-h-[16rem] overflow-hidden text-cream sm:min-h-[18rem] lg:min-h-full">
        <Image
          src={imageSrc}
          alt={labels.siteName || "District Court, Beed"}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/78 to-navy-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/40 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 py-7 sm:px-8 sm:py-9 lg:px-9 lg:py-10">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
            Membership desk
          </p>
          <h1 className="mt-3 max-w-md font-serif text-3xl leading-tight tracking-tight drop-shadow-sm sm:text-4xl">
            {labels.title}
          </h1>
          <div className="mt-4 h-px w-14 bg-gold" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/88 sm:text-base">
            {labels.hint}
          </p>

          {labels.eligibility ? (
            <div className="mt-6 max-w-md border border-white/20 bg-navy-deep/45 p-4 backdrop-blur-[2px]">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">
                Eligibility
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream/90">
                {labels.eligibility}
              </p>
            </div>
          ) : null}

          <div className="mt-8 border-t border-white/15 pt-5">
            <p className="font-serif text-lg text-cream">
              {labels.siteName || "Beed District Bar Association"}
            </p>
            {labels.siteTagline ? (
              <p className="mt-1 text-xs tracking-wide text-gold-soft">
                {labels.siteTagline}
              </p>
            ) : null}
          </div>
        </div>
      </aside>

      <div className="flex flex-col bg-white">
        <div className="border-b border-border bg-[#faf9f6] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-navy">Application form</p>
              <p className="mt-0.5 text-xs text-muted">
                Complete all sections for office verification.
              </p>
            </div>
            <p className="text-xs text-muted">
              Already a member?{" "}
              <Link href="/login" className="font-medium text-navy underline underline-offset-2">
                {labels.loginLink}
              </Link>
            </p>
          </div>
        </div>

        <form
          action={action}
          className="grid flex-1 content-start gap-5 p-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5 sm:p-7 lg:p-8"
        >
          <div className="sm:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-gold uppercase">
              1 · Personal details
            </p>
            <div className="mt-2 h-px w-full bg-border" />
          </div>

          <label className="grid gap-1.5 text-sm font-medium text-navy sm:col-span-2">
            {labels.fullName}
            <input
              name="fullName"
              required
              autoComplete="name"
              className={fieldClass}
              placeholder="As printed on sanad"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.email}
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className={fieldClass}
              placeholder="name@example.com"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.mobile}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              className={fieldClass}
              placeholder="10-digit mobile"
            />
          </label>

          <div className="sm:col-span-2 pt-1">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-gold uppercase">
              2 · Practice details
            </p>
            <div className="mt-2 h-px w-full bg-border" />
          </div>

          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.enrollmentNo}
            <input
              name="enrollmentNo"
              required
              className={fieldClass}
              placeholder="e.g. MAH/2018/5120"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.practiceArea}
            <select name="practiceArea" defaultValue="" className={fieldClass}>
              <option value="" disabled>
                {labels.selectPractice}
              </option>
              <option value={labels.practiceOptions.civil}>
                {labels.practiceOptions.civil}
              </option>
              <option value={labels.practiceOptions.criminal}>
                {labels.practiceOptions.criminal}
              </option>
              <option value={labels.practiceOptions.family}>
                {labels.practiceOptions.family}
              </option>
              <option value={labels.practiceOptions.revenue}>
                {labels.practiceOptions.revenue}
              </option>
              <option value={labels.practiceOptions.labour}>
                {labels.practiceOptions.labour}
              </option>
              <option value={labels.practiceOptions.other}>
                {labels.practiceOptions.other}
              </option>
            </select>
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-navy sm:col-span-2">
            {labels.chamber}
            <input
              name="chamber"
              className={fieldClass}
              placeholder="Chamber / court complex address"
            />
          </label>

          <div className="sm:col-span-2 pt-1">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-gold uppercase">
              3 · Account password
            </p>
            <div className="mt-2 h-px w-full bg-border" />
          </div>

          <label className="grid gap-1.5 text-sm font-medium text-navy sm:col-span-2">
            {labels.password}
            <input
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className={fieldClass}
              placeholder="Minimum 6 characters"
            />
          </label>

          {state.error ? (
            <p className="border border-[#6b2d22]/25 bg-[#faf4f2] px-3 py-2.5 text-sm text-[#6b2d22] sm:col-span-2">
              {state.error}
            </p>
          ) : null}
          {state.success ? (
            <p className="border border-[#1c4532]/25 bg-[#eef5f0] px-3 py-2.5 text-sm text-[#1c4532] sm:col-span-2">
              {state.success}
            </p>
          ) : null}

          <div className="mt-auto flex flex-col gap-4 border-t border-border pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" disabled={pending} className={primaryButtonClass}>
              {pending ? labels.submitting : labels.apply}
            </button>
            <p className="text-sm text-muted">
              {labels.alreadyMember}{" "}
              <Link
                href="/login"
                className="font-medium text-navy underline underline-offset-2 hover:text-navy-deep"
              >
                {labels.loginLink}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
