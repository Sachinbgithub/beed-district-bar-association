import { CreateAccountForm, UpdatePasswordForm } from "@/components/admin/account-forms";
import {
  AdminEmpty,
  AdminPageHeader,
  AdminSection,
  AdminStatStrip,
  AdminTable,
  AdminTableRow,
  AdminTd,
} from "@/components/admin/admin-ui";
import { requireCompany } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AccountsPage() {
  await requireCompany();
  const users = await db.user.findMany({
    include: { member: true },
    orderBy: { createdAt: "desc" },
  });

  const staff = users.filter((u) => u.role !== "MEMBER").length;
  const members = users.filter((u) => u.role === "MEMBER").length;

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Accounts" />

      <AdminStatStrip
        items={[
          { label: "Total", value: users.length, tone: "neutral" },
          { label: "Staff", value: staff, tone: "ok" },
          { label: "Members", value: members, tone: "neutral" },
        ]}
      />

      <AdminSection title="Create account">
        <CreateAccountForm />
      </AdminSection>

      <AdminSection title="All accounts">
        {users.length === 0 ? (
          <AdminEmpty>No accounts yet.</AdminEmpty>
        ) : (
          <AdminTable columns={["Email", "Password", "Role", "Change password"]}>
            {users.map((user) => (
              <AdminTableRow key={user.id}>
                <AdminTd>
                  <p className="font-medium text-navy">{user.email}</p>
                  {user.member?.enrollmentNo ? (
                    <p className="mt-0.5 text-xs text-muted">{user.member.enrollmentNo}</p>
                  ) : null}
                </AdminTd>
                <AdminTd>
                  <span className="font-mono text-xs break-all text-muted">{user.password}</span>
                </AdminTd>
                <AdminTd>
                  <span className="inline-flex rounded-sm bg-cream px-2.5 py-1 text-xs font-medium tracking-wide text-navy">
                    {user.role}
                  </span>
                </AdminTd>
                <AdminTd>
                  <UpdatePasswordForm userId={user.id} />
                </AdminTd>
              </AdminTableRow>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
