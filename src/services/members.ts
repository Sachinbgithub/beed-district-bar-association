import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import type { Member, MemberCategory } from "@/types";

function computeInitials(fullName: string): string {
  const cleaned = fullName.replace(/^Adv\.\s*/i, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

type MemberRow = {
  id: string;
  fullName: string;
  enrollmentNo: string | null;
  phone: string | null;
  city: string | null;
  chamber: string | null;
  practiceArea: string | null;
  category: string;
  specialization: string | null;
  yearOfEnrollment: number | null;
  accent: string;
  initials: string | null;
  isPublic: boolean;
  isActive: boolean;
  user: { email: string };
};

function mapMember(row: MemberRow): Member {
  const specialization = row.specialization ?? row.practiceArea ?? "";
  const practiceAreas = specialization
    ? specialization
        .split(/[,·]/)
        .map((s) => s.trim())
        .filter(Boolean)
    : row.practiceArea
      ? [row.practiceArea]
      : undefined;

  return {
    id: row.id,
    fullName: row.fullName,
    initials: row.initials ?? computeInitials(row.fullName),
    accent: row.accent as Member["accent"],
    enrollmentNo: row.enrollmentNo ?? "",
    category: row.category as MemberCategory,
    specialization,
    chamberNo: row.chamber ?? undefined,
    practiceAreas,
    phone: row.phone ?? undefined,
    email: row.user.email,
    city: row.city ?? undefined,
    yearOfEnrollment: row.yearOfEnrollment ?? 0,
    isActive: row.isActive,
  };
}

const getCachedMembers = unstable_cache(
  async (): Promise<Member[]> => {
    const rows = await db.member.findMany({
      where: { isActive: true, isPublic: true },
      include: { user: { select: { email: true } } },
      orderBy: { fullName: "asc" },
    });
    return rows.map(mapMember);
  },
  ["public-members"],
  { revalidate: 60, tags: ["members"] },
);

export async function getMembers(): Promise<Member[]> {
  return getCachedMembers();
}

export async function getMemberById(id: string): Promise<Member | undefined> {
  const row = await db.member.findFirst({
    where: { id, isActive: true, isPublic: true },
    include: { user: { select: { email: true } } },
  });
  return row ? mapMember(row) : undefined;
}

export async function getAdminMembers() {
  return db.member.findMany({
    include: { user: { select: { email: true, role: true } } },
    orderBy: { fullName: "asc" },
  });
}

export async function getAdminMemberById(id: string) {
  return db.member.findUnique({
    where: { id },
    include: { user: { select: { email: true, role: true } } },
  });
}

export async function updateMember(
  id: string,
  data: {
    fullName?: string;
    enrollmentNo?: string | null;
    phone?: string | null;
    city?: string | null;
    chamber?: string | null;
    practiceArea?: string | null;
    category?: string;
    specialization?: string | null;
    yearOfEnrollment?: number | null;
    accent?: string;
    initials?: string | null;
    isPublic?: boolean;
    isActive?: boolean;
  },
) {
  return db.member.update({
    where: { id },
    data,
  });
}

export async function setMemberActive(id: string, isActive: boolean) {
  return db.member.update({
    where: { id },
    data: { isActive },
  });
}