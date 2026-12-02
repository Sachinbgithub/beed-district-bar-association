import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { presidentMessage as fallbackPresidentMessage } from "@/data/office-bearers";
import type { OfficeBearer } from "@/types";

const ACCENTS = new Set(["gold", "blue", "tan", "sky", "green"]);

function normalizeAccent(value: string): OfficeBearer["accent"] {
  if (ACCENTS.has(value)) return value as OfficeBearer["accent"];
  if (value === "navy") return "blue";
  return "gold";
}

function mapOfficeBearer(row: {
  id: string;
  fullName: string;
  designation: string;
  initials: string;
  accent: string;
  photo?: string | null;
  chamberNo: string | null;
  phone: string | null;
  email: string | null;
  enrollmentNo: string | null;
  inOfficeSince: string;
  term: string;
}): OfficeBearer {
  return {
    id: row.id,
    fullName: row.fullName,
    designation: row.designation,
    initials: row.initials,
    accent: normalizeAccent(row.accent),
    photo: row.photo ?? undefined,
    chamberNo: row.chamberNo ?? undefined,
    phone: row.phone ?? undefined,
    email: row.email ?? undefined,
    enrollmentNo: row.enrollmentNo ?? undefined,
    inOfficeSince: row.inOfficeSince,
    term: row.term,
  };
}

const getCachedOfficeBearers = unstable_cache(
  async (): Promise<OfficeBearer[]> => {
    const rows = await db.officeBearer.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
    return rows.map(mapOfficeBearer);
  },
  ["published-office-bearers"],
  { revalidate: 60, tags: ["office-bearers"] },
);

export async function getOfficeBearers(): Promise<OfficeBearer[]> {
  return getCachedOfficeBearers();
}

const getCachedPresidentMessage = unstable_cache(
  async () => {
    const withMessage = await db.officeBearer.findFirst({
      where: {
        isPublished: true,
        designation: { contains: "President", mode: "insensitive" },
        message: { not: null },
      },
      orderBy: { sortOrder: "asc" },
    });

    if (withMessage?.message) {
      return {
        author: withMessage.fullName,
        role: `${withMessage.designation}, ${withMessage.term}`,
        body: withMessage.message,
      };
    }

    const president = await db.officeBearer.findFirst({
      where: {
        isPublished: true,
        designation: { contains: "President", mode: "insensitive" },
      },
      orderBy: { sortOrder: "asc" },
    });

    if (president) {
      return {
        author: president.fullName,
        role: `${president.designation}, ${president.term}`,
        body: "",
      };
    }

    return fallbackPresidentMessage;
  },
  ["president-message"],
  { revalidate: 60, tags: ["office-bearers"] },
);

export async function getPresidentMessage() {
  return getCachedPresidentMessage();
}

export async function getAdminOfficeBearers() {
  return db.officeBearer.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getOfficeBearerById(id: string) {
  return db.officeBearer.findUnique({ where: { id } });
}

export async function createOfficeBearer(data: {
  fullName: string;
  designation: string;
  initials: string;
  accent?: string;
  chamberNo?: string;
  phone?: string;
  email?: string;
  enrollmentNo?: string;
  inOfficeSince: string;
  term: string;
  photo?: string;
  message?: string;
  sortOrder?: number;
  isPublished?: boolean;
}) {
  return db.officeBearer.create({
    data: {
      fullName: data.fullName,
      designation: data.designation,
      initials: data.initials,
      accent: data.accent ?? "gold",
      chamberNo: data.chamberNo,
      phone: data.phone,
      email: data.email,
      enrollmentNo: data.enrollmentNo,
      inOfficeSince: data.inOfficeSince,
      term: data.term,
      photo: data.photo,
      message: data.message,
      sortOrder: data.sortOrder ?? 0,
      isPublished: data.isPublished ?? false,
    },
  });
}

export async function updateOfficeBearer(
  id: string,
  data: Partial<{
    fullName: string;
    designation: string;
    initials: string;
    accent: string;
    chamberNo: string | null;
    phone: string | null;
    email: string | null;
    enrollmentNo: string | null;
    inOfficeSince: string;
    term: string;
    photo: string | null;
    message: string | null;
    sortOrder: number;
    isPublished: boolean;
  }>,
) {
  return db.officeBearer.update({ where: { id }, data });
}

export async function deleteOfficeBearer(id: string) {
  return db.officeBearer.delete({ where: { id } });
}