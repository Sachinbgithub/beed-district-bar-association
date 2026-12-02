import {
  deleteContactMessageAction,
  markContactReadAction,
} from "@/app/actions/admin";
import {
  IconCheck,
  IconSubmit,
  IconTrash,
} from "@/components/admin/admin-icons";
import {
  AdminActions,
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
import { getContactMessages } from "@/services/contact";

export default async function AdminMessagesPage() {
  await requireStaff();
  const messages = await getContactMessages();
  const unread = messages.filter((m) => !m.isRead).length;
  const read = messages.length - unread;

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Messages" />

      <AdminStatStrip
        items={[
          { label: "Total", value: messages.length, tone: "neutral" },
          { label: "Unread", value: unread, tone: unread > 0 ? "warn" : "neutral" },
          { label: "Read", value: read, tone: "ok" },
        ]}
      />

      <AdminSection title="Inbox">
        {messages.length === 0 ? (
          <AdminEmpty>No messages yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["From", "Subject", "Received", "Status", "Actions"]}>
            {messages.map((msg) => (
              <AdminTableRow key={msg.id} active={!msg.isRead}>
                <AdminTd>
                  <p className="font-medium text-navy">{msg.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {msg.email}
                    {msg.phone ? ` · ${msg.phone}` : ""}
                  </p>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-muted line-clamp-2">
                    {msg.message}
                  </p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{msg.subject || "—"}</span>
                </AdminTd>
                <AdminTd>
                  <span className="whitespace-nowrap text-muted">
                    {formatDateTime(msg.createdAt.toISOString())}
                  </span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={msg.isRead ? "Read" : "Unread"} />
                </AdminTd>
                <AdminTd>
                  <AdminActions>
                    {!msg.isRead ? (
                      <form action={markContactReadAction}>
                        <input type="hidden" name="id" value={msg.id} />
                        <IconSubmit title="Mark read" tone="success">
                          <IconCheck />
                        </IconSubmit>
                      </form>
                    ) : null}
                    <form action={deleteContactMessageAction}>
                      <input type="hidden" name="id" value={msg.id} />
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
