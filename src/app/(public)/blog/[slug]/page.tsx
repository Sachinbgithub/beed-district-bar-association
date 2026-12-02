import Link from "next/link";
import { notFound } from "next/navigation";
import { commentPostAction, likePostAction } from "@/app/actions/blog";
import { fieldClass, primaryButtonClass, secondaryButtonClass } from "@/components/admin/admin-ui";
import { Container } from "@/components/layout/container";
import { getDictionary } from "@/i18n/dictionaries";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import { formatDate, formatDateTime } from "@/lib/format";
import { formatMessage, getLocale, pickLocalized } from "@/lib/locale";
import { getPostBySlug } from "@/services/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const title = pickLocalized(locale, post.title, post.titleMr, post.titleHi);
  const body = pickLocalized(locale, post.body, post.bodyMr, post.bodyHi);
  const user = await getSessionUser();
  const canInteract = Boolean(user && (user.role === "MEMBER" || isStaffRole(user.role)));
  const liked = user ? post.likes.some((like) => like.userId === user.id) : false;
  const dateLabel = post.publishedAt ? formatDate(post.publishedAt.toISOString()) : "";

  return (
    <div className="bg-[#f3f1ec]">
      <div className="border-b border-border bg-navy-deep text-cream">
        <Container className="py-8 sm:py-10">
          <Link
            href="/blog"
            className="text-sm text-cream/75 transition hover:text-cream"
          >
            {dict.copy.backToBlog}
          </Link>
          <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
            {dateLabel || "Association note"}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            {title}
          </h1>
          <div className="mt-4 h-px w-14 bg-gold" />
        </Container>
      </div>

      <Container className="py-10 sm:py-12">
        <article className="border border-border bg-white">
          <div className="px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
            <div className="mx-auto max-w-3xl">
              <p className="whitespace-pre-wrap text-base leading-[1.85] text-navy/85 sm:text-[1.05rem]">
                {body}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                <p className="text-sm text-muted">
                  {formatMessage(dict.copy.likesComments, {
                    likes: post._count.likes,
                    comments: post._count.comments,
                  })}
                </p>
                {canInteract ? (
                  <form action={likePostAction}>
                    <input type="hidden" name="postId" value={post.id} />
                    <input type="hidden" name="slug" value={post.slug} />
                    <button type="submit" className={secondaryButtonClass}>
                      {liked ? "Unlike" : "Like"}
                    </button>
                  </form>
                ) : (
                  <Link
                    href="/login"
                    className="text-sm font-medium text-navy underline underline-offset-2"
                  >
                    Sign in to like or comment
                  </Link>
                )}
              </div>
            </div>
          </div>
        </article>

        <section className="mt-6 border border-border bg-white">
          <div className="border-b border-border bg-[#faf9f6] px-5 py-4 sm:px-8">
            <h2 className="font-serif text-xl text-navy">{dict.common.comments}</h2>
          </div>

          <div className="px-5 py-6 sm:px-8">
            {canInteract ? (
              <form action={commentPostAction} className="grid max-w-3xl gap-4">
                <input type="hidden" name="postId" value={post.id} />
                <input type="hidden" name="slug" value={post.slug} />
                <label className="grid gap-1.5 text-sm font-medium text-navy">
                  {dict.common.comment}
                  <textarea
                    name="body"
                    required
                    placeholder="Write a comment for fellow members"
                    className={`${fieldClass} min-h-28`}
                  />
                </label>
                <button type="submit" className={`${primaryButtonClass} w-fit`}>
                  Post comment
                </button>
              </form>
            ) : (
              <p className="text-sm text-muted">
                <Link href="/login" className="font-medium text-navy underline underline-offset-2">
                  Sign in
                </Link>{" "}
                as a member to join the discussion.
              </p>
            )}

            <div className="mt-8 space-y-3">
              {post.comments.length === 0 ? (
                <p className="border border-dashed border-border px-4 py-6 text-sm text-muted">
                  No comments yet.
                </p>
              ) : (
                post.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="border border-border bg-[#faf9f6] px-4 py-4 sm:px-5"
                  >
                    <p className="text-xs tracking-wide text-muted">
                      <span className="font-medium text-navy">
                        {comment.user.member?.fullName ?? comment.user.email}
                      </span>
                      {" · "}
                      {formatDateTime(comment.createdAt.toISOString())}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-navy">{comment.body}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
