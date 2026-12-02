import { RegisterForm } from "@/components/auth/register-form";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/lib/locale";
import { getAboutContent } from "@/services/about";
import { getSiteSettings } from "@/services/site-settings";

export default async function RegisterPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [about, site] = await Promise.all([getAboutContent(), getSiteSettings()]);

  return (
    <RegisterForm
      labels={{
        title: dict.auth.registerTitle,
        hint: dict.auth.registerHint,
        eligibility: about.membership.eligibility || undefined,
        fullName: dict.auth.fullName,
        email: dict.auth.email,
        mobile: dict.auth.mobile,
        enrollmentNo: dict.auth.enrollmentNo,
        chamber: dict.auth.chamber,
        practiceArea: dict.auth.practiceArea,
        selectPractice: dict.auth.selectPractice,
        password: dict.auth.passwordLoginHint,
        apply: dict.auth.apply,
        submitting: dict.auth.submitting,
        alreadyMember: dict.auth.alreadyMember,
        loginLink: dict.auth.loginLink,
        practiceOptions: { ...dict.auth.practiceOptions },
        siteName: site.name || dict.copy.siteName,
        siteTagline: site.tagline || dict.copy.tagline,
        imageSrc: site.heroImage || "/images/hero/district-court.jpg",
      }}
    />
  );
}
