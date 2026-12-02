"use client";

type BarItem = { label: string; published: number; draft: number; href: string };
type Slice = { label: string; value: number; color: string };

export function ContentBars({ items }: { items: BarItem[] }) {
  const max = Math.max(1, ...items.map((i) => i.published + i.draft));

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const total = item.published + item.draft;
        const pubPct = (item.published / max) * 100;
        const draftPct = (item.draft / max) * 100;
        return (
          <a
            key={item.label}
            href={item.href}
            className="block rounded-sm px-1 py-1 transition hover:bg-cream/80"
          >
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-navy">{item.label}</span>
              <span className="tabular-nums text-muted">
                {item.published}
                <span className="mx-1 text-border">/</span>
                {total}
              </span>
            </div>
            <div className="flex h-2.5 overflow-hidden rounded-full bg-cream">
              <span
                className="h-full bg-navy transition-[width] duration-700"
                style={{ width: `${pubPct}%` }}
                title={`${item.published} published`}
              />
              <span
                className="h-full bg-gold/70 transition-[width] duration-700"
                style={{ width: `${draftPct}%` }}
                title={`${item.draft} draft`}
              />
            </div>
          </a>
        );
      })}
      <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-navy" /> Published
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-gold/70" /> Draft
        </span>
      </div>
    </div>
  );
}

export function StatusDonut({
  slices,
  centerLabel,
  centerValue,
}: {
  slices: Slice[];
  centerLabel: string;
  centerValue: string | number;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const size = 160;
  const stroke = 18;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const arcs = slices.map((slice) => {
    const length = (slice.value / total) * circumference;
    const arc = { ...slice, length, offset };
    offset += length;
    return arc;
  });

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--cream)"
            strokeWidth={stroke}
          />
          {arcs.map((arc) =>
            arc.value > 0 ? (
              <circle
                key={arc.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={arc.color}
                strokeWidth={stroke}
                strokeDasharray={`${arc.length} ${circumference - arc.length}`}
                strokeDashoffset={-arc.offset}
                strokeLinecap="butt"
              />
            ) : null,
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-serif text-2xl font-bold tabular-nums text-navy">{centerValue}</p>
          <p className="text-[11px] tracking-wide text-muted uppercase">{centerLabel}</p>
        </div>
      </div>
      <ul className="w-full space-y-2.5 text-sm">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-navy">
              <span className="size-2.5 rounded-full" style={{ background: slice.color }} />
              {slice.label}
            </span>
            <span className="tabular-nums text-muted">{slice.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ActivityBars({
  points,
}: {
  points: { label: string; value: number }[];
}) {
  const max = Math.max(1, ...points.map((p) => p.value));

  return (
    <div className="flex h-40 items-end gap-2 sm:gap-3">
      {points.map((point) => {
        const height = Math.max(6, (point.value / max) * 100);
        return (
          <div key={point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <span className="text-[11px] tabular-nums text-muted">{point.value}</span>
            <div className="flex h-28 w-full items-end justify-center">
              <div
                className="w-full max-w-10 rounded-t-sm bg-gradient-to-t from-navy to-navy/70 transition-[height] duration-700"
                style={{ height: `${height}%` }}
                title={`${point.label}: ${point.value}`}
              />
            </div>
            <span className="truncate text-[10px] tracking-wide text-muted uppercase sm:text-[11px]">
              {point.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
