import {
  deleteOfficeBearerAction,
  publishOfficeBearerAction,
  unpublishOfficeBearerAction,
} from "@/app/actions/admin";
import { BearerForm } from "@/components/admin/bearer-form";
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
import { getAdminOfficeBearers, getOfficeBearerById } from "@/services/office-bearers";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminOfficeBearersPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const bearers = await getAdminOfficeBearers();
  const editing = edit ? await getOfficeBearerById(edit) : null;
  const published = bearers.filter((b) => b.isPublished).length;
  const drafts = bearers.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Office bearers"
        action={editing ? <AdminCancelEditLink href="/admin/office-bearers" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: bearers.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection title={editing ? "Edit bearer" : "New bearer"}>
        {editing ? (
          <BearerForm
            defaults={{
              id: editing.id,
              fullName: editing.fullName,
              designation: editing.designation,
              initials: editing.initials,
              accent: editing.accent,
              chamberNo: editing.chamberNo,
              phone: editing.phone,
              email: editing.email,
              enrollmentNo: editing.enrollmentNo,
              inOfficeSince: editing.inOfficeSince,
              term: editing.term,
              message: editing.message,
              sortOrder: editing.sortOrder,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <BearerForm />
        )}
      </AdminSection>

      <AdminSection title="All bearers">
        {bearers.length === 0 ? (
          <AdminEmpty>No office bearers yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["Name", "Designation", "Term", "Status", "Actions"]}>
            {bearers.map((bearer) => (
              <AdminTableRow key={bearer.id} active={edit === bearer.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{bearer.fullName}</p>
                  <p className="mt-0.5 text-xs text-muted">{bearer.initials}</p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{bearer.designation}</span>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{bearer.term}</span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={bearer.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {bearer.isPublished ? (
                      <form action={unpublishOfficeBearerAction}>
                        <input type="hidden" name="id" value={bearer.id} />
                        <IconSubmit title="Unpublish" tone="warn">
                          <IconUnpublish />
                        </IconSubmit>
                      </form>
                    ) : (
                      <form action={publishOfficeBearerAction}>
                        <input type="hidden" name="id" value={bearer.id} />
                        <IconSubmit title="Publish" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink
                      href={`/admin/office-bearers?edit=${bearer.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
                    <form action={deleteOfficeBearerAction}>
                      <input type="hidden" name="id" value={bearer.id} />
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
