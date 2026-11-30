import { AdminShell, type NavGroup } from "@/components/admin/admin-shell";
import { isCompanyRole, requireStaff } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireStaff();

  const groups: NavGroup[] = [
    {
      id: "home",
      label: "Home",
      items: [{ href: "/admin", label: "Overview" }],
    },
    {
      id: "membership",
      label: "Membership",
      items: [
        { href: "/admin/applications", label: "Applications" },
        { href: "/admin/members", label: "Members" },
      ],
    },
    {
      id: "content",
      label: "Website content",
      items: [
        { href: "/admin/events", label: "Events" },
        { href: "/admin/notices", label: "Notices" },
        { href: "/admin/gallery", label: "Gallery" },
        { href: "/admin/blog", label: "Blog" },
      ],
    },
    {
      id: "association",
      label: "Association",
      items: [
        { href: "/admin/office-bearers", label: "Office bearers" },
        { href: "/admin/achievements", label: "Achievements" },
        { href: "/admin/about", label: "About" },
      ],
    },
    {
      id: "inbox",
      label: "Inbox",
      items: [{ href: "/admin/messages", label: "Messages" }],
    },
    {
      id: "system",
      label: "System",
      items: [
        { href: "/admin/settings", label: "Settings" },
        ...(isCompanyRole(user.role)
          ? [{ href: "/admin/accounts", label: "Accounts" }]
          : []),
      ],
    },
  ];

  return (
    <AdminShell email={user.email} name={user.fullName} role={user.role} groups={groups}>
      {children}
    </AdminShell>
  );
}
