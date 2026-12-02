import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/lib/format";
import { formatMessage, getLocale, pickLocalized } from "@/lib/locale";

type BlogPostCardProps = {
  post: {
    id: string;
    slug: string;
    title: string;
    titleMr?: string | null;
    titleHi?: string | null;
    body: string;
    bodyMr?: string | null;
    bodyHi?: string | null;
    publishedAt: Date | string | null;
    _count: { likes: number; comments: number };
  };
  featured?: boolean;
};

export async function BlogPostCard({ post, featured = false }: BlogPostCardProps) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const title = pickLocalized(locale, post.title, post.titleMr, post.titleHi);
  const body = pickLocalized(locale, post.body, post.bodyMr, post.bodyHi);
  const dateLabel = post.publishedAt
    ? formatDate(
        post.publishedAt instanceof Date
          ? post.publishedAt.toISOString()
          : String(post.publishedAt),
      )
    : "";

  if (featured) {
    return (
      <article className="border border-border bg-white">
        <div className="border-b border-border bg-navy-deep px-5 py-4 sm:px-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
            Latest from the Bar
          </p>
          <p className="mt-1 text-xs text-cream/70">{dateLabel}</p>
        </div>
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="max-w-3xl font-serif text-2xl leading-snug tracking-tight text-navy sm:text-3xl">
            <Link href={`/blog/${post.slug}`} className="transition hover:text-navy-deep">
              {title}
            </Link>
          </h2>
          <div className="mt-4 h-px w-12 bg-gold" />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted line-clamp-4">
            {body}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">
              {formatMessage(dict.copy.likesComments, {
                likes: post._count.likes,
                comments: post._count.comments,
              })}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex min-h-11 items-center bg-navy px-5 text-sm font-medium text-cream transition hover:bg-navy-deep"
            >
              {dict.common.readMore}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group border border-border bg-white transition hover:border-navy/25">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:p-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-wide text-muted uppercase">
            <span className="font-medium text-gold">{dateLabel || "—"}</span>
            <span aria-hidden className="text-border">
              |
            </span>
            <span>
              {formatMessage(dict.copy.likesComments, {
                likes: post._count.likes,
                comments: post._count.comments,
              })}
            </span>
          </div>
          <h2 className="mt-3 font-serif text-xl leading-snug text-navy transition group-hover:text-navy-deep sm:text-2xl">
            <Link href={`/blog/${post.slug}`}>{title}</Link>
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted line-clamp-2 sm:text-base">
            {body}
          </p>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex min-h-11 shrink-0 items-center self-start border border-navy/20 px-4 text-sm font-medium text-navy transition group-hover:border-navy group-hover:bg-navy group-hover:text-cream"
        >
          {dict.common.readMore}
        </Link>
      </div>
    </article>
  );
}
