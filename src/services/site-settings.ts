import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { siteConfig } from "@/config/site";

export type SiteSettingsData = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  established: number;
  locale: string;
  address: {
    line1: string;
    line2: string;
    state: string;
    country: string;
  };
  phone: string;
  phoneAlt?: string;
  email: string;
  officeHours: { days: string; hours: string }[];
  usefulLinks: { label: string; href: string }[];
  heroImage?: string;
};

function fromSiteConfig(): SiteSettingsData {
  return {
    name: siteConfig.name,
    shortName: siteConfig.shortName,
    tagline: siteConfig.tagline,
    description: siteConfig.description,
    established: siteConfig.established,
    locale: siteConfig.locale,
    address: {
      line1: siteConfig.address.line1,
      line2: siteConfig.address.line2,
      state: siteConfig.address.state,
      country: siteConfig.address.country,
    },
    phone: siteConfig.phone,
    phoneAlt: siteConfig.phoneAlt,
    email: siteConfig.email,
    officeHours: siteConfig.officeHours.map((row) => ({
      days: row.days,
      hours: row.hours,
    })),
    usefulLinks: siteConfig.usefulLinks.map((link) => ({
      label: link.label,
      href: link.href,
    })),
  };
}

const getCachedSiteSettings = unstable_cache(
  async (): Promise<SiteSettingsData> => {
    const row = await db.siteSettings.findFirst();
    if (!row) {
      return fromSiteConfig();
    }

    const officeHours = row.officeHours as SiteSettingsData["officeHours"];
    const usefulLinks = row.usefulLinks as SiteSettingsData["usefulLinks"];

    return {
      name: row.name,
      shortName: row.shortName,
      tagline: row.tagline,
      description: row.description,
      established: row.established,
      locale: siteConfig.locale,
      address: {
        line1: row.addressLine1,
        line2: row.addressLine2,
        state: row.state,
        country: row.country,
      },
      phone: row.phone,
      phoneAlt: row.phoneAlt ?? undefined,
      email: row.email,
      officeHours,
      usefulLinks,
      heroImage: row.heroImage ?? undefined,
    };
  },
  ["site-settings"],
  { revalidate: 60, tags: ["site-settings"] },
);

export async function getSiteSettings(): Promise<SiteSettingsData> {
  return getCachedSiteSettings();
}

export async function getAdminSiteSettings() {
  return db.siteSettings.findFirst();
}

export async function upsertSiteSettings(data: {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  established: number;
  addressLine1: string;
  addressLine2: string;
  state: string;
  country: string;
  phone: string;
  phoneAlt?: string | null;
  email: string;
  officeHours: SiteSettingsData["officeHours"];
  usefulLinks: SiteSettingsData["usefulLinks"];
  heroImage?: string | null;
}) {
  const existing = await db.siteSettings.findFirst();
  if (existing) {
    return db.siteSettings.update({
      where: { id: existing.id },
      data: {
        name: data.name,
        shortName: data.shortName,
        tagline: data.tagline,
        description: data.description,
        established: data.established,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        state: data.state,
        country: data.country,
        phone: data.phone,
        phoneAlt: data.phoneAlt,
        email: data.email,
        officeHours: data.officeHours,
        usefulLinks: data.usefulLinks,
        heroImage: data.heroImage,
      },
    });
  }
  return db.siteSettings.create({
    data: {
      name: data.name,
      shortName: data.shortName,
      tagline: data.tagline,
      description: data.description,
      established: data.established,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      state: data.state,
      country: data.country,
      phone: data.phone,
      phoneAlt: data.phoneAlt,
      email: data.email,
      officeHours: data.officeHours,
      usefulLinks: data.usefulLinks,
      heroImage: data.heroImage,
    },
  });
}