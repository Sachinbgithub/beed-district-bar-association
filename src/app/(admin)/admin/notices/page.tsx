import {
  deleteNoticeAction,
  publishNoticeAction,
  unpublishNoticeAction,
} from "@/app/actions/admin";
import { NoticeForm } from "@/components/admin/notice-form";
import {
  IconEdit,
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
import { getAdminNotices, getNoticeById } from "@/services/notices";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminNoticesPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const notices = await getAdminNotices();
  const editing = edit ? await getNoticeById(edit) : null;
  const published = notices.filter((n) => n.isPublished).length;
  const drafts = notices.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Notices"
        action={editing ? <AdminCancelEditLink href="/admin/notices" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: notices.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection
        title={editing ? "Edit notice" : "New notice"}
      >
        {editing ? (
          <NoticeForm
            defaults={{
              id: editing.id,
              title: editing.title,
              body: editing.body,
              category: editing.category,
              pdfFileName: editing.pdfFileName,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <NoticeForm />
        )}
      </AdminSection>

      <AdminSection title="All notices">
        {notices.length === 0 ? (
          <AdminEmpty>No notices yet. Create the first circular above.</AdminEmpty>
        ) : (
          <AdminTable columns={["Notice", "Category", "PDF", "Status", "Actions"]}>
            {notices.map((notice) => (
              <AdminTableRow key={notice.id} active={edit === notice.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{notice.title}</p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{notice.category}</span>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{notice.pdfFileName || "—"}</span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={notice.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {notice.isPublished ? (
                      <form action={unpublishNoticeAction}>
                        <input type="hidden" name="id" value={notice.id} />
                        <IconSubmit title="Unpublish" tone="warn">
                          <IconUnpublish />
                        </IconSubmit>
                      </form>
                    ) : (
                      <form action={publishNoticeAction}>
                        <input type="hidden" name="id" value={notice.id} />
                        <IconSubmit title="Publish" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink
                      href={`/admin/notices?edit=${notice.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
                    <form action={deleteNoticeAction}>
                      <input type="hidden" name="id" value={notice.id} />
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
