import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import type { Achievement } from "@/types";

function mapAchievement(row: {
  id: string;
  category: string;
  title: string;
  description: string;
  image?: string | null;
}): Achievement {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    description: row.description,
    image: row.image ?? undefined,
  };
}

const getCachedAchievements = unstable_cache(
  async (): Promise<Achievement[]> => {
    const rows = await db.achievement.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
    return rows.map(mapAchievement);
  },
  ["published-achievements"],
  { revalidate: 60, tags: ["achievements"] },
);

export async function getAchievements(): Promise<Achievement[]> {
  return getCachedAchievements();
}

export async function getAdminAchievements() {
  return db.achievement.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getAchievementById(id: string) {
  return db.achievement.findUnique({ where: { id } });
}

export async function createAchievement(data: {
  category: string;
  title: string;
  description: string;
  image?: string;
  sortOrder?: number;
  isPublished?: boolean;
}) {
  return db.achievement.create({
    data: {
      category: data.category,
      title: data.title,
      description: data.description,
      image: data.image,
      sortOrder: data.sortOrder ?? 0,
      isPublished: data.isPublished ?? false,
    },
  });
}

export async function updateAchievement(
  id: string,
  data: Partial<{
    category: string;
    title: string;
    description: string;
    image: string | null;
    sortOrder: number;
    isPublished: boolean;
  }>,
) {
  return db.achievement.update({ where: { id }, data });
}

export async function deleteAchievement(id: string) {
  return db.achievement.delete({ where: { id } });
}