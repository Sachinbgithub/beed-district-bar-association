import { setMemberActiveAction } from "@/app/actions/admin";
import { MemberForm } from "@/components/admin/member-form";
import {
  IconEdit,
  IconLink,
  IconPublish,
  IconSubmit,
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
import { getAdminMemberById, getAdminMembers } from "@/services/members";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminMembersPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const members = await getAdminMembers();
  const editing = edit ? await getAdminMemberById(edit) : null;
  const active = members.filter((m) => m.isActive).length;
  const publicCount = members.filter((m) => m.isPublic).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Members"
        action={editing ? <AdminCancelEditLink href="/admin/members" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: members.length, tone: "neutral" },
          { label: "Active", value: active, tone: "ok" },
          { label: "Public", value: publicCount, tone: "neutral" },
        ]}
      />

      {editing ? (
        <AdminSection title="Edit member">
          <MemberForm
            defaults={{
              id: editing.id,
              fullName: editing.fullName,
              enrollmentNo: editing.enrollmentNo,
              phone: editing.phone,
              city: editing.city,
              chamber: editing.chamber,
              practiceArea: editing.practiceArea,
              category: editing.category,
              specialization: editing.specialization,
              yearOfEnrollment: editing.yearOfEnrollment,
              accent: editing.accent,
              initials: editing.initials,
              isPublic: editing.isPublic,
              isActive: editing.isActive,
            }}
          />
        </AdminSection>
      ) : null}

      <AdminSection title="Directory">
        {members.length === 0 ? (
          <AdminEmpty>No members on record yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["Member", "Enrollment", "Email", "Status", "Actions"]}>
            {members.map((member) => (
              <AdminTableRow key={member.id} active={edit === member.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{member.fullName}</p>
                  <p className="mt-0.5 text-xs text-muted">{member.category}</p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{member.enrollmentNo ?? "—"}</span>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{member.user.email}</span>
                </AdminTd>
                <AdminTd>
                  <div className="flex flex-wrap gap-1.5">
                    <StatusMark status={member.isActive ? "Active" : "Inactive"} />
                    <StatusMark status={member.isPublic ? "Published" : "Draft"} />
                  </div>
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {member.isActive ? (
                      <form action={setMemberActiveAction}>
                        <input type="hidden" name="id" value={member.id} />
                        <IconSubmit title="Deactivate" tone="warn">
                          <IconUnpublish />
                        </IconSubmit>
                      </form>
                    ) : (
                      <form action={setMemberActiveAction}>
                        <input type="hidden" name="id" value={member.id} />
                        <input type="hidden" name="active" value="on" />
                        <IconSubmit title="Activate" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink
                      href={`/admin/members?edit=${member.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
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
