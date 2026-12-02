import Link from "next/link";
import { getSiteSettings } from "@/services/site-settings";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSiteSettings();

  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#f3f1ec]">
      <div className="border-b border-border bg-navy-deep text-cream">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="min-w-0">
            <p className="truncate font-serif text-lg text-cream">{site.name}</p>
            <p className="mt-0.5 text-[11px] tracking-[0.14em] text-gold-soft uppercase">
              {site.shortName || "Office portal"}
            </p>
          </Link>
          <Link
            href="/"
            className="shrink-0 text-sm text-cream/80 transition hover:text-cream"
          >
            ← Public site
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-3 py-3 sm:px-5 sm:py-4 lg:px-8 lg:py-5">
        {children}
      </div>
    </div>
  );
}
