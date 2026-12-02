import {
  deleteBlogAction,
  publishBlogAction,
  unpublishBlogAction,
} from "@/app/actions/admin";
import { BlogForm } from "@/components/admin/blog-form";
import {
  IconEdit,
  IconEye,
  IconLink,
  IconPublish,
  IconSubmit,
  IconTrash,
  IconUnpublish,
} from "@/components/admin/admin-icons";
import {
  AdminActions,
  AdminCancelEditLink,
  AdminEmpty,
  AdminPageHeader,
  AdminSection,
  AdminStatStrip,
  AdminTable,
  AdminTableRow,
  AdminTd,
  StatusMark,
} from "@/components/admin/admin-ui";
import { requireStaff } from "@/lib/auth";
import { getAdminPostById, getAdminPosts } from "@/services/blog";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminBlogPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const posts = await getAdminPosts();
  const editing = edit ? await getAdminPostById(edit) : null;
  const published = posts.filter((p) => p.isPublished).length;
  const drafts = posts.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog"
        action={editing ? <AdminCancelEditLink href="/admin/blog" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: posts.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection
        title={editing ? "Edit post" : "Write post"}
      >
        {editing ? (
          <BlogForm
            defaults={{
              id: editing.id,
              title: editing.title,
              body: editing.body,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <BlogForm />
        )}
      </AdminSection>

      <AdminSection title="All posts">
        {posts.length === 0 ? (
          <AdminEmpty>No posts yet. Write the first article above.</AdminEmpty>
        ) : (
          <AdminTable columns={["Post", "Slug", "Status", "Actions"]}>
            {posts.map((post) => (
              <AdminTableRow key={post.id} active={edit === post.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{post.title}</p>
                </AdminTd>
                <AdminTd>
                  <span className="font-mono text-xs text-muted">/blog/{post.slug}</span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={post.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {post.isPublished ? (
                      <>
                        <IconLink
                          href={`/blog/${post.slug}`}
                          title="View on site"
                          tone="view"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <IconEye />
                        </IconLink>
                        <form action={unpublishBlogAction}>
                          <input type="hidden" name="id" value={post.id} />
                          <IconSubmit title="Unpublish" tone="warn">
                            <IconUnpublish />
                          </IconSubmit>
                        </form>
                      </>
                    ) : (
                      <form action={publishBlogAction}>
                        <input type="hidden" name="id" value={post.id} />
                        <IconSubmit title="Publish" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink href={`/admin/blog?edit=${post.id}`} title="Edit" tone="primary">
                      <IconEdit />
                    </IconLink>
                    <form action={deleteBlogAction}>
                      <input type="hidden" name="id" value={post.id} />
                      <IconSubmit title="Delete" tone="danger">
                        <IconTrash />
                      </IconSubmit>
                    </form>
                  </AdminActions>
                </AdminTd>
              </AdminTableRow>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
