import { cn } from "@/lib/utils";

export const fieldClass =
  "min-h-12 w-full border border-[#d8d3c9] bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted/75 hover:border-navy/35 focus:border-navy focus:ring-2 focus:ring-navy/10";

export const labelClass =
  "grid gap-1.5 text-[11px] font-semibold tracking-[0.1em] text-navy/65 uppercase";

export const adminFormClass = "w-full p-5 sm:p-6 lg:p-8";

export const adminFormGridClass =
  "grid w-full gap-x-5 gap-y-5 sm:grid-cols-2 xl:grid-cols-3";

export const adminFormSpanFull = "sm:col-span-2 xl:col-span-3";

export const adminFormSpanTwo = "sm:col-span-2 xl:col-span-2";

export const adminFormActionsClass =
  "flex flex-wrap items-center gap-3 border-t border-border pt-5 sm:col-span-2 xl:col-span-3";

export const adminCheckClass =
  "flex min-h-12 items-center gap-3 border border-[#d8d3c9] bg-[#faf9f6] px-3.5 text-sm text-navy transition hover:border-navy/30";

export const primaryButtonClass =
  "inline-flex min-h-12 items-center justify-center bg-navy px-6 text-sm font-medium tracking-wide text-cream transition-all duration-150 hover:bg-navy-deep active:scale-[0.99] disabled:opacity-60";

export const secondaryButtonClass =
  "inline-flex min-h-12 items-center justify-center border border-navy/25 bg-white px-5 text-sm font-medium text-navy transition-all duration-150 hover:border-navy hover:bg-[#faf9f6] active:scale-[0.99] disabled:opacity-60";

export const dangerButtonClass =
  "inline-flex min-h-12 items-center justify-center border border-[#6b2d22]/35 bg-[#faf4f2] px-5 text-sm font-medium text-[#6b2d22] transition-all duration-150 hover:border-[#6b2d22]/55 hover:bg-[#f0ddd7] active:scale-[0.99] disabled:opacity-60";

export const successButtonClass =
  "inline-flex min-h-12 items-center justify-center border border-[#1c4532]/25 bg-[#eef5f0] px-5 text-sm font-medium text-[#1c4532] transition-all duration-150 hover:border-[#1c4532]/45 hover:bg-[#d9eadf] active:scale-[0.99] disabled:opacity-60";

export const compactButtonClass =
  "inline-flex min-h-9 items-center justify-center px-3 text-xs font-medium transition-all duration-150";

export function FieldLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  /** @deprecated unused — kept optional for call-site compatibility */
  hint?: string;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
    </label>
  );
}

export function AdminStatStrip({
  items,
}: {
  items: { label: string; value: string | number; tone?: "warn" | "ok" | "neutral" }[];
}) {
  const cols =
    items.length <= 2
      ? "grid-cols-2"
      : items.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-2 lg:grid-cols-4";

  return (
    <div className={cn("grid gap-3", cols)}>
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "relative overflow-hidden border bg-white px-4 py-4 transition-shadow duration-150 hover:shadow-sm sm:px-5 sm:py-5",
            item.tone === "ok" && "border-[#1c4532]/20",
            item.tone === "warn" && "border-gold/55",
            (!item.tone || item.tone === "neutral") && "border-border",
          )}
        >
          <span
            className={cn(
              "absolute inset-y-0 left-0 w-1",
              item.tone === "ok" && "bg-[#1c4532]",
              item.tone === "warn" && "bg-gold",
              (!item.tone || item.tone === "neutral") && "bg-navy/70",
            )}
            aria-hidden
          />
          <div
            className={cn(
              "pointer-events-none absolute -top-8 -right-6 size-24 rounded-full opacity-[0.07]",
              item.tone === "ok" && "bg-[#1c4532]",
              item.tone === "warn" && "bg-gold",
              (!item.tone || item.tone === "neutral") && "bg-navy",
            )}
            aria-hidden
          />
          <p className="relative text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
            {item.label}
          </p>
          <p
            className={cn(
              "relative mt-2 font-serif text-3xl tabular-nums tracking-tight sm:text-4xl",
              item.tone === "ok" && "text-[#1c4532]",
              item.tone === "warn" && "text-navy-deep",
              (!item.tone || item.tone === "neutral") && "text-navy",
            )}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AdminSection({
  title,
  action,
  children,
  className,
}: {
  title: string;
  /** @deprecated unused — kept optional for call-site compatibility */
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("w-full border border-border bg-white", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#faf9f6] px-5 py-3.5 sm:px-6 lg:px-8">
        <h2 className="min-w-0 font-serif text-lg tracking-tight text-navy">{title}</h2>
        {action}
      </div>
      <div className="w-full">{children}</div>
    </section>
  );
}

export function AdminPageHeader({
  title,
  action,
}: {
  title: string;
  /** @deprecated unused — kept optional for call-site compatibility */
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-serif text-2xl tracking-tight text-navy sm:text-[1.75rem]">
            {title}
          </h1>
          <div className="mt-2.5 h-px w-12 bg-gold" />
        </div>
        {action}
      </div>
    </header>
  );
}

export function AdminCancelEditLink({ href }: { href: string }) {
  return (
    <a href={href} className={secondaryButtonClass}>
      Cancel edit
    </a>
  );
}

export function AdminPanel({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border border-border bg-white", className)}>
      <div className="border-b border-border px-4 py-3 sm:px-5">
        <h2 className="font-serif text-lg text-navy">{title}</h2>
      </div>
      <div className="grid gap-4 p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function AdminList({ children }: { children: React.ReactNode }) {
  return (
    <div className="divide-y divide-border border border-border bg-white">
      {children}
    </div>
  );
}

export function AdminEmpty({ children }: { children: React.ReactNode }) {
  return <p className="px-4 py-8 text-sm text-muted sm:px-5">{children}</p>;
}

export function AdminTable({
  columns,
  children,
}: {
  columns: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-navy/[0.04]">
            {columns.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-[11px] font-semibold tracking-[0.12em] text-muted uppercase sm:px-5"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-white">{children}</tbody>
      </table>
    </div>
  );
}

export function AdminTableRow({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <tr
      className={cn(
        "align-middle transition-colors duration-150 hover:bg-cream/55",
        active && "bg-gold-soft/25 hover:bg-gold-soft/35",
      )}
    >
      {children}
    </tr>
  );
}

export function AdminTd({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return <td className={cn("px-4 py-3.5 sm:px-5", className)}>{children}</td>;
}

export function AdminActions({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-end gap-2">{children}</div>;
}

export function RecordRow({
  title,
  meta,
  status,
  actions,
}: {
  title: string;
  meta?: React.ReactNode;
  status?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <article className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="font-medium text-navy">{title}</h2>
          {status}
        </div>
        {meta ? <div className="mt-1 text-sm leading-relaxed text-muted">{meta}</div> : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap gap-2 sm:shrink-0 sm:justify-end">{actions}</div>
      ) : null}
    </article>
  );
}

const statusTone: Record<string, string> = {
  PENDING: "bg-gold-soft text-navy-deep",
  DRAFT: "bg-gold-soft text-navy-deep",
  PUBLISHED: "bg-[#e6efe8] text-[#1c4532]",
  APPROVED: "bg-[#e6efe8] text-[#1c4532]",
  ACTIVE: "bg-[#e6efe8] text-[#1c4532]",
  REJECTED: "bg-[#f6e8e4] text-[#6b2d22]",
  INACTIVE: "bg-[#f6e8e4] text-[#6b2d22]",
  UNREAD: "bg-gold-soft text-navy-deep",
  READ: "bg-[#e6efe8] text-[#1c4532]",
};

const statusLabel: Record<string, string> = {
  PENDING: "Pending",
  DRAFT: "Draft",
  PUBLISHED: "Published",
  APPROVED: "Approved",
  ACTIVE: "Active",
  REJECTED: "Rejected",
  INACTIVE: "Inactive",
  UNREAD: "Unread",
  READ: "Read",
};

export function StatusMark({ status }: { status: string }) {
  const key = status.toUpperCase();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-medium tracking-wide",
        statusTone[key] ?? "bg-badge-blue text-badge-blue-text",
      )}
    >
      {statusLabel[key] ?? status}
    </span>
  );
}
