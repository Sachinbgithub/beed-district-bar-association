import Image from "next/image";
import { BearerCard } from "@/components/features/office-bearers/bearer-card";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary } from "@/i18n/dictionaries";
import { formatMessage, getLocale } from "@/lib/locale";
import { getAboutContent } from "@/services/about";
import { getOfficeBearers, getPresidentMessage } from "@/services/office-bearers";
import { getSiteSettings } from "@/services/site-settings";

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [bearers, message, aboutContent, site] = await Promise.all([
    getOfficeBearers(),
    getPresidentMessage(),
    getAboutContent(),
    getSiteSettings(),
  ]);
  const aboutHero =
    aboutContent.facilities.find((f) => f.image)?.image ?? "/images/gallery/advocates.jpg";

  return (
    <Container className="py-10">
      <SectionHeading
        title={dict.copy.aboutTitle}
        description={formatMessage(dict.copy.aboutDescription, {
          name: site.name || dict.copy.siteName,
        })}
      />

      <section className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="relative min-h-72 overflow-hidden rounded-2xl bg-cream lg:min-h-[22rem]">
          <Image
            src={aboutHero}
            alt={site.name || dict.copy.siteName}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="space-y-4">
          {aboutContent.history.map((para, index) => (
            <p key={`history-${index}`} className="leading-relaxed text-muted">
              {para}
            </p>
          ))}
        </div>
      </section>

      {message.body ? (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-navy">
            {dict.copy.presidentsMessage}
          </h2>
          <div className="mt-2 h-0.5 w-16 bg-gold" />
          <figure className="mt-6 rounded-2xl bg-navy p-6 text-cream shadow-sm sm:p-8">
            <div className="mb-5 h-1 w-12 rounded-full bg-gold" aria-hidden />
            <blockquote className="m-0">
              <p className="whitespace-pre-wrap text-base leading-relaxed text-cream/95 sm:text-lg">
                {message.body}
              </p>
            </blockquote>
            <figcaption className="mt-6 border-t border-cream/15 pt-4">
              <p className="font-serif text-lg font-semibold text-cream">
                {message.author}
              </p>
              <p className="mt-1 text-sm text-gold">{message.role}</p>
            </figcaption>
          </figure>
        </section>
      ) : null}

      {bearers.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-navy">{dict.nav.officeBearers}</h2>
          <div className="mt-2 h-0.5 w-16 bg-gold" />
          <p className="mt-3 text-sm text-muted">{dict.copy.bearersSubtitle}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bearers.map((person) => (
              <BearerCard key={person.id} person={person} />
            ))}
          </div>
        </section>
      ) : null}

      {aboutContent.objectives.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-navy">{dict.copy.objectives}</h2>
          <div className="mt-2 h-0.5 w-16 bg-gold" />
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {aboutContent.objectives.map((item, index) => (
              <li
                key={`objective-${index}`}
                className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {aboutContent.facilities.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-navy">
            {dict.copy.facilitiesTitle}
          </h2>
          <div className="mt-2 h-0.5 w-16 bg-gold" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.facilities.map((facility, index) => (
              <article
                key={`facility-${index}-${facility.title}`}
                className="overflow-hidden rounded-2xl border border-border bg-white"
              >
                {facility.image ? (
                  <div className="relative aspect-16/10 bg-cream">
                    <Image
                      src={facility.image}
                      alt={facility.title || dict.copy.facilitiesTitle}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                ) : null}
                <div className="p-4">
                  {facility.title ? (
                    <h3 className="font-serif text-base font-bold text-navy">
                      {facility.title}
                    </h3>
                  ) : null}
                  <p
                    className={`text-sm leading-relaxed text-muted ${facility.title ? "mt-2" : ""}`}
                  >
                    {facility.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {aboutContent.membership.eligibility ||
      aboutContent.membership.requirements.length > 0 ||
      aboutContent.membership.fees.length > 0 ? (
        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy">{dict.nav.membership}</h2>
            <div className="mt-2 h-0.5 w-16 bg-gold" />
            {aboutContent.membership.eligibility ? (
              <p className="mt-3 text-muted">{aboutContent.membership.eligibility}</p>
            ) : null}
            {aboutContent.membership.requirements.length > 0 ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
                {aboutContent.membership.requirements.map((item, index) => (
                  <li key={`req-${index}`}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {aboutContent.membership.fees.length > 0 ? (
            <Card>
              <h3 className="font-serif font-bold text-navy">{dict.copy.feeStructure}</h3>
              <ul className="mt-4 divide-y divide-border">
                {aboutContent.membership.fees.map((fee) => (
                  <li
                    key={fee.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-muted">{fee.label}</span>
                    <span className="font-medium text-navy">{fee.amount}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </section>
      ) : null}
    </Container>
  );
}
