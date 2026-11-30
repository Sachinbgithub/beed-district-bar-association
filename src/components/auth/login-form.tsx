"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type AuthState } from "@/app/actions/auth";
import { fieldClass, primaryButtonClass } from "@/components/admin/admin-ui";

const initial: AuthState = {};

export function LoginForm({
  labels,
}: {
  labels: {
    title: string;
    hint: string;
    email: string;
    password: string;
    signIn: string;
    signingIn: string;
    newAdvocate: string;
    applyLink: string;
    siteName?: string;
    siteTagline?: string;
    imageSrc?: string;
  };
}) {
  const [state, action, pending] = useActionState(loginAction, initial);
  const imageSrc = labels.imageSrc || "/images/gallery/library.jpg";

  return (
    <div className="flex min-h-[calc(100dvh-5.5rem)] w-full flex-1 overflow-hidden border border-border bg-white shadow-[0_12px_40px_rgba(26,39,68,0.08)] lg:grid lg:grid-cols-[minmax(18rem,0.95fr)_minmax(0,1.2fr)]">
      <aside className="relative min-h-[16rem] overflow-hidden text-cream sm:min-h-[18rem] lg:min-h-full">
        <Image
          src={imageSrc}
          alt={labels.siteName || "Beed District Bar Association"}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/78 to-navy-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/40 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 py-7 sm:px-8 sm:py-9 lg:px-9 lg:py-10">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
            Member access
          </p>
          <h1 className="mt-3 max-w-md font-serif text-3xl leading-tight tracking-tight drop-shadow-sm sm:text-4xl">
            {labels.title}
          </h1>
          <div className="mt-4 h-px w-14 bg-gold" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/88 sm:text-base">
            {labels.hint}
          </p>

          <ul className="mt-7 space-y-2.5 text-sm text-cream/80">
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              Members — email or enrolment number
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              Staff / Admin — office email login
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              New advocates — apply for membership first
            </li>
          </ul>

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
              <p className="text-sm font-medium text-navy">Sign in</p>
              <p className="mt-0.5 text-xs text-muted">
                Open the member or office portal with your credentials.
              </p>
            </div>
            <p className="text-xs text-muted">
              {labels.newAdvocate}{" "}
              <Link
                href="/register"
                className="font-medium text-navy underline underline-offset-2"
              >
                {labels.applyLink}
              </Link>
            </p>
          </div>
        </div>

        <form
          action={action}
          className="grid flex-1 content-center gap-5 p-5 sm:p-8 lg:px-10 lg:py-12"
        >
          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.email}
            <input
              name="login"
              required
              autoComplete="username"
              className={fieldClass}
              placeholder="Email or enrolment no."
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-navy">
            {labels.password}
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className={fieldClass}
              placeholder="Your password"
            />
          </label>

          {state.error ? (
            <p className="border border-[#6b2d22]/25 bg-[#faf4f2] px-3 py-2.5 text-sm text-[#6b2d22]">
              {state.error}
            </p>
          ) : null}

          <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" disabled={pending} className={primaryButtonClass}>
              {pending ? labels.signingIn : labels.signIn}
            </button>
            <p className="text-sm text-muted">
              {labels.newAdvocate}{" "}
              <Link
                href="/register"
                className="font-medium text-navy underline underline-offset-2 hover:text-navy-deep"
              >
                {labels.applyLink}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}