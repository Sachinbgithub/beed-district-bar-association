import { deleteAboutBlockAction } from "@/app/actions/admin";
import { AboutBlockForm } from "@/components/admin/about-block-form";
import {
  IconEdit,
  IconLink,
  IconSubmit,
  IconTrash,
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
import { getAboutBlockById, getAdminAboutBlocks } from "@/services/about";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminAboutPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const blocks = await getAdminAboutBlocks();
  const editing = edit ? await getAboutBlockById(edit) : null;
  const published = blocks.filter((b) => b.isPublished).length;
  const drafts = blocks.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="About"
        action={editing ? <AdminCancelEditLink href="/admin/about" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: blocks.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection title={editing ? "Edit block" : "New block"}>
        {editing ? (
          <AboutBlockForm
            defaults={{
              id: editing.id,
              section: editing.section,
              title: editing.title,
              body: editing.body,
              image: editing.image,
              amount: editing.amount,
              sortOrder: editing.sortOrder,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <AboutBlockForm />
        )}
      </AdminSection>

      <AdminSection title="All blocks">
        {blocks.length === 0 ? (
          <AdminEmpty>No about blocks yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["Title", "Section", "Sort", "Status", "Actions"]}>
            {blocks.map((block) => (
              <AdminTableRow key={block.id} active={edit === block.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{block.title || block.section}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{block.body}</p>
                </AdminTd>
                <AdminTd>
                  <span className="font-mono text-xs text-muted">{block.section}</span>
                </AdminTd>
                <AdminTd>
                  <span className="tabular-nums text-muted">{block.sortOrder}</span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={block.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    <IconLink
                      href={`/admin/about?edit=${block.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
                    <form action={deleteAboutBlockAction}>
                      <input type="hidden" name="id" value={block.id} />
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
