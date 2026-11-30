import {
  deleteEventAction,
  publishEventAction,
  unpublishEventAction,
} from "@/app/actions/admin";
import { EventForm } from "@/components/admin/event-form";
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
import { formatDateTime } from "@/lib/format";
import { getAdminEvents, getEventById } from "@/services/events";

type PageProps = { searchParams: Promise<{ edit?: string }> };

export default async function AdminEventsPage({ searchParams }: PageProps) {
  await requireStaff();
  const { edit } = await searchParams;
  const events = await getAdminEvents();
  const editing = edit ? await getEventById(edit) : null;
  const published = events.filter((e) => e.isPublished).length;
  const drafts = events.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Events"
        action={editing ? <AdminCancelEditLink href="/admin/events" /> : null}
      />

      <AdminStatStrip
        items={[
          { label: "Total", value: events.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection
        title={editing ? "Edit event" : "New event"}
      >
        {editing ? (
          <EventForm
            defaults={{
              id: editing.id,
              title: editing.title,
              description: editing.description,
              venue: editing.venue,
              startsAt: editing.startsAt,
              category: editing.category,
              image: editing.image,
              isPublished: editing.isPublished,
            }}
          />
        ) : (
          <EventForm />
        )}
      </AdminSection>

      <AdminSection title="All events">
        {events.length === 0 ? (
          <AdminEmpty>No events yet. Create the first programme above.</AdminEmpty>
        ) : (
          <AdminTable columns={["Event", "Category", "Starts", "Status", "Actions"]}>
            {events.map((event) => (
              <AdminTableRow key={event.id} active={edit === event.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{event.title}</p>
                  {event.venue ? (
                    <p className="mt-0.5 text-xs text-muted">{event.venue}</p>
                  ) : null}
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{event.category}</span>
                </AdminTd>
                <AdminTd>
                  <span className="whitespace-nowrap text-muted">
                    {formatDateTime(
                      event.startsAt instanceof Date
                        ? event.startsAt.toISOString()
                        : String(event.startsAt),
                    )}
                  </span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={event.isPublished ? "Published" : "Draft"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {event.isPublished ? (
                      <form action={unpublishEventAction}>
                        <input type="hidden" name="id" value={event.id} />
                        <IconSubmit title="Unpublish" tone="warn">
                          <IconUnpublish />
                        </IconSubmit>
                      </form>
                    ) : (
                      <form action={publishEventAction}>
                        <input type="hidden" name="id" value={event.id} />
                        <IconSubmit title="Publish" tone="success">
                          <IconPublish />
                        </IconSubmit>
                      </form>
                    )}
                    <IconLink
                      href={`/admin/events?edit=${event.id}`}
                      title="Edit"
                      tone="primary"
                    >
                      <IconEdit />
                    </IconLink>
                    <form action={deleteEventAction}>
                      <input type="hidden" name="id" value={event.id} />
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
