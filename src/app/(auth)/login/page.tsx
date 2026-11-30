import { LoginForm } from "@/components/auth/login-form";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/lib/locale";
import { getSiteSettings } from "@/services/site-settings";

export default async function LoginPage() {
  const [locale, site] = await Promise.all([getLocale(), getSiteSettings()]);
  const dict = getDictionary(locale);

  return (
    <LoginForm
      labels={{
        title: dict.auth.loginTitle,
        hint: dict.copy.loginStaffHint,
        email: dict.copy.loginEmail,
        password: dict.auth.password,
        signIn: dict.auth.signIn,
        signingIn: dict.auth.signingIn,
        newAdvocate: dict.auth.newAdvocate,
        applyLink: dict.auth.applyLink,
        siteName: site.name || dict.copy.siteName,
        siteTagline: site.tagline || dict.copy.tagline,
        imageSrc: "/images/gallery/library.jpg",
      }}
    />
  );
}