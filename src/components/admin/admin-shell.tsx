"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { logoutAction } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string };

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

function isCurrent(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupHasCurrent(pathname: string, items: NavItem[]) {
  return items.some((item) => isCurrent(pathname, item.href));
}

function roleLabel(role: string) {
  if (role === "COMPANY") return "Company";
  if (role === "ADMIN") return "Administrator";
  if (role === "STAFF") return "Staff";
  return role;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn("shrink-0 transition-transform duration-200", open && "rotate-180")}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function OfficeNav({
  groups,
  pathname,
  onNavigate,
}: {
  groups: NavGroup[];
  pathname: string;
  onNavigate?: () => void;
}) {
  const activeGroupIds = useMemo(
    () =>
      groups.filter((g) => groupHasCurrent(pathname, g.items)).map((g) => g.id),
    [groups, pathname],
  );

  const [openIds, setOpenIds] = useState<string[]>(() =>
    activeGroupIds.length > 0 ? activeGroupIds : groups.slice(0, 2).map((g) => g.id),
  );

  // Keep the active route's group open when navigating.
  useEffect(() => {
    if (activeGroupIds.length === 0) return;
    setOpenIds((prev) => {
      const next = new Set(prev);
      for (const id of activeGroupIds) next.add(id);
      return Array.from(next);
    });
  }, [activeGroupIds]);

  function toggle(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <nav className="flex flex-col gap-1 px-3" aria-label="Office">
      {groups.map((group) => {
        const open = openIds.includes(group.id);
        const active = groupHasCurrent(pathname, group.items);
        const single = group.items.length === 1;

        if (single) {
          const item = group.items[0];
          const current = isCurrent(pathname, item.href);
          return (
            <Link
              key={group.id}
              href={item.href}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "flex min-h-10 items-center border-l-2 px-3 text-sm transition-colors",
                current
                  ? "border-gold bg-white/10 text-cream"
                  : "border-transparent text-cream/80 hover:bg-white/5 hover:text-cream",
              )}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div key={group.id} className="rounded-sm">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => toggle(group.id)}
              className={cn(
                "flex min-h-10 w-full items-center justify-between gap-2 border-l-2 px-3 text-left text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors",
                active
                  ? "border-gold/70 text-gold-soft"
                  : "border-transparent text-cream/55 hover:bg-white/5 hover:text-cream/85",
              )}
            >
              <span>{group.label}</span>
              <Chevron open={open} />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="mt-0.5 mb-1 flex flex-col gap-0.5 border-l border-white/10 ml-3 pl-1">
                  {group.items.map((item) => {
                    const current = isCurrent(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        onClick={onNavigate}
                        className={cn(
                          "flex min-h-9 items-center px-3 text-sm transition-colors",
                          current
                            ? "bg-white/10 text-cream"
                            : "text-cream/75 hover:bg-white/5 hover:text-cream",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

function SidebarBody({
  who,
  email,
  name,
  role,
  groups,
  pathname,
  onNavigate,
  showClose,
  onClose,
}: {
  who: string;
  email: string;
  name: string | null;
  role: string;
  groups: NavGroup[];
  pathname: string;
  onNavigate?: () => void;
  showClose?: boolean;
  onClose?: () => void;
}) {
  return (
    <>
      <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5 pb-4">
        <div className="min-w-0">
          <p className="font-serif text-lg leading-tight">Beed Bar Association</p>
          <p className="mt-1 text-xs tracking-[0.14em] text-gold-soft uppercase">Office</p>
        </div>
        {showClose ? (
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-cream lg:hidden"
            onClick={onClose}
          >
            Close
          </button>
        ) : null}
      </div>

      <div className="mx-5 mb-3 shrink-0 border-t border-white/10 pt-4">
        <p className="truncate text-sm text-cream">{who}</p>
        <p className="mt-0.5 truncate text-xs text-gold-soft">
          {roleLabel(role)}
          {name ? ` · ${email}` : ""}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-3">
        <OfficeNav groups={groups} pathname={pathname} onNavigate={onNavigate} />
      </div>

      <div className="mt-auto shrink-0 border-t border-white/10 px-3 py-3">
        <Link
          href="/"
          className="flex min-h-10 items-center px-3 text-sm text-cream/80 hover:text-cream"
          onClick={onNavigate}
        >
          Public site
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex min-h-10 w-full items-center px-3 text-left text-sm text-gold-soft hover:text-cream"
          >
            Sign out
          </button>
        </form>
      </div>
    </>
  );
}

export function AdminShell({
  email,
  name,
  role,
  groups,
  children,
}: {
  email: string;
  name: string | null;
  role: string;
  groups: NavGroup[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const who = name ?? email;

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="flex min-h-dvh w-full flex-1 flex-col lg:flex-row">
      <header
        className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-navy-deep px-[20px] py-3 text-cream lg:hidden"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <div className="min-w-0">
          <p className="font-serif text-base leading-tight">Beed Bar Association</p>
          <p className="truncate text-xs text-gold-soft">Office · {roleLabel(role)}</p>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center border border-white/25 px-3 text-sm"
          aria-expanded={open}
          aria-controls="admin-nav"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </header>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-navy-deep/55 lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      {/* Mobile drawer */}
      <aside
        id="admin-nav"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[min(100%,18.5rem)] flex-col bg-navy-deep text-cream lg:hidden",
          open ? "flex" : "hidden",
        )}
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <SidebarBody
          who={who}
          email={email}
          name={name}
          role={role}
          groups={groups}
          pathname={pathname}
          onNavigate={() => setOpen(false)}
          showClose
          onClose={() => setOpen(false)}
        />
      </aside>

      {/* Desktop sticky sidebar — stays fixed while page content scrolls */}
      <aside className="sticky top-0 z-20 hidden h-dvh w-64 shrink-0 flex-col overflow-hidden bg-navy-deep text-cream lg:flex">
        <SidebarBody
          who={who}
          email={email}
          name={name}
          role={role}
          groups={groups}
          pathname={pathname}
        />
      </aside>

      <main className="min-w-0 flex-1 bg-[#f3f1ec] px-[20px] py-6 lg:px-7 lg:py-8">
        <div className="w-full max-w-none">{children}</div>
      </main>
    </div>
  );
}
