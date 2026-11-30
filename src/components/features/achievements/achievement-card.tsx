import Image from "next/image";
import type { Achievement } from "@/types";

export function AchievementCard({ item }: { item: Achievement }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_3px_rgba(26,39,68,0.06)]">
      {item.image ? (
        <div className="relative aspect-video w-full bg-cream">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-gold-soft px-2.5 py-1 text-xs font-medium text-[#8a6d1d]">
          {item.category}
        </span>
        <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-navy">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  );
}
