import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { aboutContent as fallbackAbout } from "@/data/about";

export type AboutContent = {
  history: string[];
  objectives: string[];
  facilities: { title: string; text: string; image?: string }[];
  membership: {
    eligibility: string;
    requirements: string[];
    fees: { label: string; amount: string }[];
  };
};

function buildAboutContent(
  blocks: {
    section: string;
    title: string | null;
    body: string;
    image: string | null;
    amount: string | null;
    sortOrder: number;
  }[],
): AboutContent {
  const bySection = (section: string) =>
    blocks
      .filter((b) => b.section === section)
      .sort((a, b) => a.sortOrder - b.sortOrder);

  const history = bySection("history").map((b) => b.body);
  const objectives = bySection("objective").map((b) => b.body);
  const facilities = bySection("facility").map((b) => ({
    title: b.title ?? "",
    text: b.body,
    ...(b.image ? { image: b.image } : {}),
  }));

  const eligibilityBlock = bySection("membership_eligibility")[0];
  const requirements = bySection("membership_requirement").map((b) => b.body);
  const fees = bySection("membership_fee").map((b) => ({
    label: b.title ?? b.body,
    amount: b.amount ?? "",
  }));

  return {
    history,
    objectives,
    facilities,
    membership: {
      eligibility: eligibilityBlock?.body ?? "",
      requirements,
      fees,
    },
  };
}

const getCachedAboutContent = unstable_cache(
  async (): Promise<AboutContent> => {
    const blocks = await db.aboutBlock.findMany({
      where: { isPublished: true },
      select: {
        section: true,
        title: true,
        body: true,
        image: true,
        amount: true,
        sortOrder: true,
      },
    });

    if (blocks.length === 0) {
      return {
        history: [...fallbackAbout.history],
        objectives: [...fallbackAbout.objectives],
        facilities: fallbackAbout.facilities.map((f) => {
          const image = "image" in f ? f.image : undefined;
          return {
            title: f.title,
            text: f.text,
            ...(image ? { image } : {}),
          };
        }),
        membership: {
          eligibility: fallbackAbout.membership.eligibility,
          requirements: [...fallbackAbout.membership.requirements],
          fees: fallbackAbout.membership.fees.map((f) => ({
            label: f.label,
            amount: f.amount,
          })),
        },
      };
    }

    return buildAboutContent(blocks);
  },
  ["about-content"],
  { revalidate: 60, tags: ["about"] },
);

export async function getAboutContent(): Promise<AboutContent> {
  return getCachedAboutContent();
}

export async function getAdminAboutBlocks() {
  return db.aboutBlock.findMany({
    orderBy: [{ section: "asc" }, { sortOrder: "asc" }],
  });
}

export async function getAboutBlockById(id: string) {
  return db.aboutBlock.findUnique({ where: { id } });
}

export async function createAboutBlock(data: {
  section: string;
  title?: string;
  body: string;
  image?: string;
  amount?: string;
  sortOrder?: number;
  isPublished?: boolean;
}) {
  return db.aboutBlock.create({
    data: {
      section: data.section,
      title: data.title,
      body: data.body,
      image: data.image,
      amount: data.amount,
      sortOrder: data.sortOrder ?? 0,
      isPublished: data.isPublished ?? true,
    },
  });
}

export async function updateAboutBlock(
  id: string,
  data: Partial<{
    section: string;
    title: string | null;
    body: string;
    image: string | null;
    amount: string | null;
    sortOrder: number;
    isPublished: boolean;
  }>,
) {
  return db.aboutBlock.update({ where: { id }, data });
}

export async function deleteAboutBlock(id: string) {
  return db.aboutBlock.delete({ where: { id } });
}