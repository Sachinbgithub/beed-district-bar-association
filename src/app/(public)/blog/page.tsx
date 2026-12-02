import { BlogPostCard } from "@/components/features/blog/blog-post-card";
import { Container } from "@/components/layout/container";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/lib/locale";
import { getPublishedPosts } from "@/services/blog";

export default async function BlogPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const posts = await getPublishedPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="bg-[#f3f1ec]">
      <div className="border-b border-border bg-navy-deep text-cream">
        <Container className="py-10 sm:py-12">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
            Beed District Bar Association
          </p>
          <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
            {dict.copy.blogPageTitle}
          </h1>
          <div className="mt-4 h-px w-14 bg-gold" />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
            {dict.copy.blogPageDescription}
          </p>
        </Container>
      </div>

      <Container className="space-y-6 py-10 sm:py-12">
        {posts.length === 0 ? (
          <div className="border border-border bg-white px-6 py-14 text-center">
            <p className="font-serif text-xl text-navy">No posts published yet</p>
            <p className="mt-2 text-sm text-muted">
              Circular notes and member updates will appear here.
            </p>
          </div>
        ) : (
          <>
            {featured ? <BlogPostCard post={featured} featured /> : null}

            {rest.length > 0 ? (
              <section className="space-y-4">
                <div>
                  <h2 className="font-serif text-xl text-navy">Earlier posts</h2>
                  <div className="mt-2 h-px w-12 bg-gold" />
                </div>
                <div className="grid gap-4">
                  {rest.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}
      </Container>
    </div>
  );
}
