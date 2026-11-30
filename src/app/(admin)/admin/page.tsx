import Link from "next/link";
import {
  ActivityBars,
  ContentBars,
  StatusDonut,
} from "@/components/admin/overview-charts";
import { AdminPageHeader, secondaryButtonClass } from "@/components/admin/admin-ui";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";

function startOfMonthsAgo(months: number) {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  d.setMonth(d.getMonth() - months);
  return d;
}

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(key: string) {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleString("en-IN", { month: "short" });
}

export default async function AdminHomePage() {
  const user = await requireStaff();
  const since = startOfMonthsAgo(5);

  const [
    pendingApps,
    approvedApps,
    rejectedApps,
    unreadMessages,
    activeMembers,
    eventsPublished,
    eventsDraft,
    noticesPublished,
    noticesDraft,
    galleryPublished,
    galleryDraft,
    postsPublished,
    postsDraft,
    bearersPublished,
    achievementsPublished,
    recentApps,
    recentMessages,
    eventsRecent,
    noticesRecent,
    postsRecent,
    galleryRecent,
  ] = await Promise.all([
    db.membershipApplication.count({ where: { status: "PENDING" } }),
    db.membershipApplication.count({ where: { status: "APPROVED" } }),
    db.membershipApplication.count({ where: { status: "REJECTED" } }),
    db.contactMessage.count({ where: { isRead: false } }),
    db.member.count({ where: { isActive: true } }),
    db.event.count({ where: { isPublished: true } }),
    db.event.count({ where: { isPublished: false } }),
    db.notice.count({ where: { isPublished: true } }),
    db.notice.count({ where: { isPublished: false } }),
    db.galleryImage.count({ where: { isPublished: true } }),
    db.galleryImage.count({ where: { isPublished: false } }),
    db.blogPost.count({ where: { isPublished: true } }),
    db.blogPost.count({ where: { isPublished: false } }),
    db.officeBearer.count({ where: { isPublished: true } }),
    db.achievement.count({ where: { isPublished: true } }),
    db.membershipApplication.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
      select: { id: true, fullName: true, status: true, createdAt: true },
    }),
    db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
      select: { id: true, name: true, subject: true, isRead: true, createdAt: true },
    }),
    db.event.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    }),
    db.notice.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    }),
    db.blogPost.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    }),
    db.galleryImage.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    }),
  ]);

  const monthKeys: string[] = [];
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - i);
    monthKeys.push(monthKey(d));
  }

  const activityMap = Object.fromEntries(monthKeys.map((k) => [k, 0])) as Record<string, number>;
  for (const row of [...eventsRecent, ...noticesRecent, ...postsRecent, ...galleryRecent]) {
    const key = monthKey(row.createdAt);
    if (key in activityMap) activityMap[key] += 1;
  }

  const activityPoints = monthKeys.map((key) => ({
    label: monthLabel(key),
    value: activityMap[key],
  }));

  const contentBars = [
    {
      label: "Events",
      published: eventsPublished,
      draft: eventsDraft,
      href: "/admin/events",
    },
    {
      label: "Notices",
      published: noticesPublished,
      draft: noticesDraft,
      href: "/admin/notices",
    },
    {
      label: "Gallery",
      published: galleryPublished,
      draft: galleryDraft,
      href: "/admin/gallery",
    },
    {
      label: "Blog",
      published: postsPublished,
      draft: postsDraft,
      href: "/admin/blog",
    },
  ];

  const appSlices = [
    { label: "Pending", value: pendingApps, color: "#c9a227" },
    { label: "Approved", value: approvedApps, color: "#1c4532" },
    { label: "Rejected", value: rejectedApps, color: "#6b2d22" },
  ];
  const appTotal = pendingApps + approvedApps + rejectedApps;

  const metrics = [
    {
      label: "Pending applications",
      value: pendingApps,
      href: "/admin/applications",
      tone: pendingApps > 0 ? "warn" : "ok",
    },
    {
      label: "Unread messages",
      value: unreadMessages,
      href: "/admin/messages",
      tone: unreadMessages > 0 ? "warn" : "ok",
    },
    {
      label: "Active members",
      value: activeMembers,
      href: "/admin/members",
      tone: "neutral",
    },
    {
      label: "Published content",
      value: eventsPublished + noticesPublished + galleryPublished + postsPublished,
      href: "/admin/events",
      tone: "neutral",
    },
  ] as const;

  const modules = [
    { href: "/admin/applications", label: "Applications", meta: `${pendingApps} pending` },
    { href: "/admin/events", label: "Events", meta: `${eventsPublished + eventsDraft} total` },
    { href: "/admin/notices", label: "Notices", meta: `${noticesPublished + noticesDraft} total` },
    { href: "/admin/gallery", label: "Gallery", meta: `${galleryPublished + galleryDraft} photos` },
    { href: "/admin/blog", label: "Blog", meta: `${postsPublished + postsDraft} posts` },
    { href: "/admin/members", label: "Members", meta: `${activeMembers} active` },
    { href: "/admin/office-bearers", label: "Office bearers", meta: `${bearersPublished} live` },
    { href: "/admin/achievements", label: "Achievements", meta: `${achievementsPublished} live` },
    { href: "/admin/about", label: "About", meta: "Page blocks" },
    { href: "/admin/messages", label: "Messages", meta: `${unreadMessages} unread` },
    { href: "/admin/settings", label: "Settings", meta: "Site details" },
  ];

  const greetingName = user.fullName?.split(" ")[0] || "Office";
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8">
      <div className="overflow-hidden border border-border bg-navy-deep text-cream">
        <div className="relative px-4 py-6 sm:px-6 sm:py-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(201,162,39,0.35), transparent 55%), radial-gradient(ellipse at bottom left, rgba(255,255,255,0.08), transparent 45%)",
            }}
          />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] text-gold-soft uppercase">{today}</p>
              <h1 className="mt-2 font-serif text-2xl tracking-tight sm:text-3xl">
                Good day, {greetingName}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-cream/75 sm:text-base">
                Office overview — applications, messages, and public-site content at a glance.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/admin/applications"
                className="inline-flex min-h-11 items-center justify-center bg-gold px-4 text-sm font-medium text-navy-deep"
              >
                Review applications
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center border border-cream/30 px-4 text-sm text-cream"
              >
                View public site
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Link
            key={metric.label}
            href={metric.href}
            className={cn(
              "group relative overflow-hidden border bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5",
              metric.tone === "warn" && "border-gold/55 hover:border-gold",
              metric.tone === "ok" && "border-[#1c4532]/20 hover:border-[#1c4532]/40",
              metric.tone === "neutral" && "border-border hover:border-navy/25",
            )}
          >
            <span
              className={cn(
                "absolute inset-y-0 left-0 w-1 transition-all group-hover:w-1.5",
                metric.tone === "warn" && "bg-gold",
                metric.tone === "ok" && "bg-[#1c4532]",
                metric.tone === "neutral" && "bg-navy/70",
              )}
              aria-hidden
            />
            <div
              className={cn(
                "pointer-events-none absolute -top-8 -right-6 size-24 rounded-full opacity-[0.07] transition-opacity group-hover:opacity-[0.12]",
                metric.tone === "warn" && "bg-gold",
                metric.tone === "ok" && "bg-[#1c4532]",
                metric.tone === "neutral" && "bg-navy",
              )}
              aria-hidden
            />
            <div className="relative flex items-start justify-between gap-3">
              <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
                {metric.label}
              </p>
              {metric.tone === "warn" ? (
                <span className="mt-1 size-2 shrink-0 rounded-full bg-gold ring-4 ring-gold/20" />
              ) : null}
            </div>
            <p
              className={cn(
                "relative mt-3 font-serif text-3xl tabular-nums tracking-tight sm:text-4xl",
                metric.tone === "ok" && "text-[#1c4532]",
                metric.tone === "warn" && "text-navy-deep",
                metric.tone === "neutral" && "text-navy",
              )}
            >
              {metric.value}
            </p>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="border border-border bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <h2 className="font-serif text-lg text-navy">Content publish mix</h2>
            <span className="text-xs text-muted">Published / total</span>
          </div>
          <div className="p-4 sm:p-5">
            <ContentBars items={contentBars} />
          </div>
        </div>

        <div className="border border-border bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <h2 className="font-serif text-lg text-navy">Membership applications</h2>
            <Link href="/admin/applications" className="text-xs font-medium text-navy hover:underline">
              Open queue
            </Link>
          </div>
          <div className="p-4 sm:p-5">
            <StatusDonut
              slices={appSlices}
              centerValue={appTotal}
              centerLabel="Total"
            />
          </div>
        </div>
      </section>

      <section className="border border-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div>
            <h2 className="font-serif text-lg text-navy">Publishing activity</h2>
            <p className="text-xs text-muted">New events, notices, posts & photos · last 6 months</p>
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <ActivityBars points={activityPoints} />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
            <h2 className="font-serif text-lg text-navy">Latest applications</h2>
            <Link href="/admin/applications" className={cn(secondaryButtonClass, "min-h-9 px-3 text-xs")}>
              All
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {recentApps.length === 0 ? (
              <li className="px-4 py-8 text-sm text-muted sm:px-5">No applications yet.</li>
            ) : (
              recentApps.map((app) => (
                <li
                  key={app.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-navy">{app.fullName}</p>
                    <p className="text-xs text-muted">
                      {app.createdAt.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <StatusPill status={app.status} />
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
            <h2 className="font-serif text-lg text-navy">Latest messages</h2>
            <Link href="/admin/messages" className={cn(secondaryButtonClass, "min-h-9 px-3 text-xs")}>
              Inbox
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {recentMessages.length === 0 ? (
              <li className="px-4 py-8 text-sm text-muted sm:px-5">No messages yet.</li>
            ) : (
              recentMessages.map((msg) => (
                <li
                  key={msg.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-navy">{msg.name}</p>
                    <p className="truncate text-xs text-muted">
                      {msg.subject || "General enquiry"}
                    </p>
                  </div>
                  <StatusPill status={msg.isRead ? "READ" : "UNREAD"} />
                </li>
              ))
            )}
          </ul>
        </div>
      </section>

      <section>
        <AdminPageHeader
          title="Office modules"
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              className="flex min-h-20 items-center justify-between gap-3 border border-border bg-white px-4 py-4 transition hover:border-gold sm:px-5"
            >
              <span>
                <span className="block font-medium text-navy">{mod.label}</span>
                <span className="mt-0.5 block text-sm text-muted">{mod.meta}</span>
              </span>
              <span className="text-gold" aria-hidden>
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const key = status.toUpperCase();
  const styles: Record<string, string> = {
    PENDING: "bg-gold-soft text-navy-deep",
    APPROVED: "bg-[#e6efe8] text-[#1c4532]",
    REJECTED: "bg-[#f6e8e4] text-[#6b2d22]",
    UNREAD: "bg-gold-soft text-navy-deep",
    READ: "bg-[#e6efe8] text-[#1c4532]",
  };
  const labels: Record<string, string> = {
    PENDING: "Pending",
    APPROVED: "Approved",
    REJECTED: "Rejected",
    UNREAD: "Unread",
    READ: "Read",
  };
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center px-2 py-0.5 text-xs font-medium tracking-wide",
        styles[key] ?? "bg-badge-blue text-badge-blue-text",
      )}
    >
      {labels[key] ?? status}
    </span>
  );
}
