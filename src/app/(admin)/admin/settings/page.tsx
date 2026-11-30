import { SettingsForm } from "@/components/admin/settings-form";
import { AdminPageHeader, AdminSection } from "@/components/admin/admin-ui";
import { requireStaff } from "@/lib/auth";
import { getSiteSettings } from "@/services/site-settings";

export default async function AdminSettingsPage() {
  await requireStaff();
  const settings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Settings" />
      <AdminSection title="Site details">
        <SettingsForm settings={settings} />
      </AdminSection>
    </div>
  );
}
