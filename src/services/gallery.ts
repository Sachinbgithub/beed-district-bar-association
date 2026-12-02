import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  titleMr?: string | null;
  titleHi?: string | null;
  caption: string;
  captionMr?: string | null;
  captionHi?: string | null;
  category: string;
};

const getCachedGalleryItems = unstable_cache(
  async (): Promise<GalleryItem[]> => {
    const rows = await db.galleryImage.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return rows.map((row) => ({
      id: row.id,
      src: row.src,
      title: row.title,
      titleMr: row.titleMr,
      titleHi: row.titleHi,
      caption: row.caption ?? "",
      captionMr: row.captionMr,
      captionHi: row.captionHi,
      category: row.category,
    }));
  },
  ["published-gallery"],
  { revalidate: 60, tags: ["gallery"] },
);

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return getCachedGalleryItems();
}

export async function getAdminGallery() {
  return db.galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function createGalleryImage(data: {
  title: string;
  caption?: string;
  category: string;
  src: string;
  isPublished: boolean;
  uploadedById: string;
  sortOrder?: number;
}) {
  return db.galleryImage.create({
    data: {
      title: data.title,
      caption: data.caption,
      category: data.category,
      src: data.src,
      isPublished: data.isPublished,
      uploadedById: data.uploadedById,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function getGalleryById(id: string) {
  return db.galleryImage.findUnique({ where: { id } });
}

export async function updateGalleryImage(
  id: string,
  data: {
    title?: string;
    caption?: string | null;
    category?: string;
    src?: string;
    sortOrder?: number;
    isPublished?: boolean;
  },
) {
  return db.galleryImage.update({
    where: { id },
    data,
  });
}

export async function publishGalleryImage(id: string) {
  return db.galleryImage.update({
    where: { id },
    data: { isPublished: true },
  });
}

export async function unpublishGalleryImage(id: string) {
  return db.galleryImage.update({
    where: { id },
    data: { isPublished: false },
  });
}

export async function deleteGalleryImage(id: string) {
  return db.galleryImage.delete({ where: { id } });
}
