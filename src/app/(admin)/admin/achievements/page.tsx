import {
  deleteAchievementAction,
  publishAchievementAction,
  unpublishAchievementAction,
} from "@/app/actions/admin";
import { AchievementForm } from "@/components/admin/achievement-form";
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
import { getAchievementById, getAdminAchievements } from "@/services/achievements";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminAchievementsPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const items = await getAdminAchievements();
  const editing = edit ? await getAchievementById(edit) : null;
  const published = items.filter((i) => i.isPublished).length;
  const drafts = items.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Achievements"
        action={editing ? <AdminCancelEditLink href="/admin/achievements" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: items.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection title={editing ? "Edit achievement" : "New achievement"}>
        {editing ? (
          <AchievementForm
            defaults={{
              id: editing.id,
              category: editing.category,
              title: editing.title,
              description: editing.description,
              image: editing.image,
              sortOrder: editing.sortOrder,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <AchievementForm />
        )}
      </AdminSection>

      <AdminSection title="All achievements">
        {items.length === 0 ? (
          <AdminEmpty>No achievements yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["Title", "Category", "Sort", "Status", "Actions"]}>
            {items.map((item) => (
              <AdminTableRow key={item.id} active={edit === item.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{item.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{item.description}</p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{item.category}</span>
                </AdminTd>
                <AdminTd>
                  <span className="tabular-nums text-muted">{item.sortOrder}</span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={item.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {item.isPublished ? (
                      <form action={unpublishAchievementAction}>
                        <input type="hidden" name="id" value={item.id} />
                        <IconSubmit title="Unpublish" tone="warn">
                          <IconUnpublish />
                        </IconSubmit>
                      </form>
                    ) : (
                      <form action={publishAchievementAction}>
                        <input type="hidden" name="id" value={item.id} />
                        <IconSubmit title="Publish" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink
                      href={`/admin/achievements?edit=${item.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
                    <form action={deleteAchievementAction}>
                      <input type="hidden" name="id" value={item.id} />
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
