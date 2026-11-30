import { ContactForm } from "@/components/features/contact/contact-form";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/lib/locale";
import { getSiteSettings } from "@/services/site-settings";

export default async function ContactPage() {
  const [site, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  const dict = getDictionary(locale);

  return (
    <Container className="py-10">
      <SectionHeading title={dict.copy.contactTitle} description={dict.copy.contactDescription} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-lg font-bold text-navy">{dict.copy.contactOffice}</h2>
          <div className="mt-2 h-0.5 w-10 bg-gold" />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.name}
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.state}, {site.address.country}
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-muted">{dict.copy.contactPhone}</dt>
              <dd className="mt-1 font-medium text-navy">
                <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="hover:underline">
                  {site.phone}
                </a>
                {site.phoneAlt ? (
                  <>
                    <br />
                    <a href={`tel:${site.phoneAlt.replace(/\s+/g, "")}`} className="hover:underline">
                      {site.phoneAlt}
                    </a>
                  </>
                ) : null}
              </dd>
            </div>
            <div>
              <dt className="text-muted">{dict.copy.contactEmail}</dt>
              <dd className="mt-1 font-medium text-navy">
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
          {site.officeHours.length > 0 ? (
            <>
              <h3 className="mt-6 font-medium text-navy">{dict.copy.contactHours}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                {site.officeHours.map((row) => (
                  <li key={row.days} className="flex justify-between gap-4">
                    <span>{row.days}</span>
                    <span className="shrink-0 text-navy">{row.hours}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Card>

        <Card>
          <h2 className="font-serif text-lg font-bold text-navy">{dict.copy.contactEnquiry}</h2>
          <div className="mt-2 h-0.5 w-10 bg-gold" />
          <p className="mt-3 text-sm text-muted">{dict.copy.contactEnquiryHint}</p>
          <ContactForm
            labels={{
              fullName: dict.copy.contactFullName,
              email: dict.copy.contactEmail,
              phone: dict.copy.contactPhone,
              subject: dict.copy.contactSubject,
              message: dict.copy.contactMessage,
              selectSubject: dict.copy.contactSelectSubject,
              send: dict.copy.contactSend,
              sending: dict.copy.contactSending,
              subjects: {
                membership: dict.copy.contactSubjectMembership,
                idCard: dict.copy.contactSubjectIdCard,
                welfare: dict.copy.contactSubjectWelfare,
                event: dict.copy.contactSubjectEvent,
                general: dict.copy.contactSubjectGeneral,
              },
            }}
          />
        </Card>
      </div>

      {site.usefulLinks.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-serif text-lg font-bold text-navy">
            {dict.copy.contactUsefulLinks}
          </h2>
          <div className="mt-2 h-0.5 w-10 bg-gold" />
          <div className="mt-4 flex flex-wrap gap-3">
            {site.usefulLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border bg-white px-3 py-2 text-sm text-navy transition hover:border-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
