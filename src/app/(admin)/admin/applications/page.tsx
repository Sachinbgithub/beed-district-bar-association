import {
  approveApplicationAction,
  rejectApplicationAction,
} from "@/app/actions/admin";
import {
  IconCheck,
  IconSubmit,
  IconX,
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
import { getAllApplications } from "@/services/applications";

export default async function ApplicationsPage() {
  await requireStaff();
  const applications = await getAllApplications();
  const pending = applications.filter((a) => a.status === "PENDING").length;
  const approved = applications.filter((a) => a.status === "APPROVED").length;
  const rejected = applications.filter((a) => a.status === "REJECTED").length;

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Applications" />

      <AdminStatStrip
        items={[
          { label: "Pending", value: pending, tone: pending > 0 ? "warn" : "neutral" },
          { label: "Approved", value: approved, tone: "ok" },
          { label: "Rejected", value: rejected, tone: rejected > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection title="All applications">
        {applications.length === 0 ? (
          <AdminEmpty>No applications yet.</AdminEmpty>
        ) : (
          <AdminTable
            columns={["Applicant", "Enrollment", "Practice", "Status", "Actions"]}
          >
            {applications.map((app) => (
              <AdminTableRow key={app.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{app.fullName}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {app.email}
                    {app.phone ? ` · ${app.phone}` : ""}
                  </p>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">{app.enrollmentNo}</span>
                </AdminTd>
                <AdminTd>
                  <span className="text-muted">
                    {[app.chamber, app.practiceArea].filter(Boolean).join(" · ") || "—"}
                  </span>
                </AdminTd>
                <AdminTd>
                  <StatusMark status={app.status} />
                </AdminTd>
                <AdminTd>
                  {app.status === "PENDING" ? (
                    <AdminActions>
                      <form action={approveApplicationAction}>
                        <input type="hidden" name="id" value={app.id} />
                        <IconSubmit title="Approve" tone="success">
                          <IconCheck />
                        </IconSubmit>
                      </form>
                      <form action={rejectApplicationAction}>
                        <input type="hidden" name="id" value={app.id} />
                        <IconSubmit title="Reject" tone="danger">
                          <IconX />
                        </IconSubmit>
                      </form>
                    </AdminActions>
                  ) : (
                    <span className="text-xs text-muted">—</span>
                  )}
                </AdminTd>
              </AdminTableRow>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
