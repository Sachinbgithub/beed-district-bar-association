"use server";

import { revalidatePath, updateTag } from "next/cache";
import { after } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { requireCompany, requireStaff } from "@/lib/auth";
import { notifyActiveMembers } from "@/lib/email";
import { approveApplication, rejectApplication } from "@/services/applications";
import {
  createPost,
  publishPost,
  updatePost,
  unpublishPost,
  deletePost,
} from "@/services/blog";
import {
  createEvent,
  publishEvent,
  updateEvent,
  unpublishEvent,
  deleteEvent,
} from "@/services/events";
import {
  createGalleryImage,
  updateGalleryImage,
  publishGalleryImage,
  unpublishGalleryImage,
  deleteGalleryImage,
} from "@/services/gallery";
import {
  createNotice,
  publishNotice,
  updateNotice,
  unpublishNotice,
  deleteNotice,
} from "@/services/notices";
import { updateMember, setMemberActive } from "@/services/members";
import {
  createOfficeBearer,
  updateOfficeBearer,
  deleteOfficeBearer,
} from "@/services/office-bearers";
import {
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from "@/services/achievements";
import {
  createAboutBlock,
  updateAboutBlock,
  deleteAboutBlock,
} from "@/services/about";
import { upsertSiteSettings } from "@/services/site-settings";
import {
  createContactMessage,
  markContactRead,
  deleteContactMessage,
} from "@/services/contact";
import { db } from "@/lib/db";

export type ActionState = { error?: string; success?: string };

export async function approveApplicationAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await approveApplication(id);
  revalidatePath("/admin/applications");
}

export async function rejectApplicationAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await rejectApplication(id);
  revalidatePath("/admin/applications");
}

export async function createEventAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaff();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const venue = String(formData.get("venue") || "").trim();
  const startsAt = String(formData.get("startsAt") || "");
  const category = String(formData.get("category") || "Seminar");
  const image = String(formData.get("image") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !startsAt) {
    return { error: "Title and start date are required." };
  }

  const event = await createEvent({
    title,
    description: description || undefined,
    venue: venue || undefined,
    startsAt: new Date(startsAt),
    category,
    image: image || undefined,
    isPublished: publish,
    createdById: user.id,
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "event",
        sourceId: event.id,
        subject: `New event: ${event.title}`,
        text: `${event.title}\n${event.venue ?? ""}\n${event.description ?? ""}`,
      }),
    );
  }

  updateTag("events");
  revalidatePath("/events");
  revalidatePath("/");
  revalidatePath("/admin/events");
  return { success: publish ? "Event published." : "Event saved as draft." };
}

export async function publishEventAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  const event = await publishEvent(id);
  after(() =>
    notifyActiveMembers({
      kind: "event",
      sourceId: event.id,
      subject: `New event: ${event.title}`,
      text: `${event.title}\n${event.venue ?? ""}\n${event.description ?? ""}`,
    }),
  );
  updateTag("events");
  revalidatePath("/events");
  revalidatePath("/");
  revalidatePath("/admin/events");
}

export async function createNoticeAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const category = String(formData.get("category") || "General");
  const pdfFileName = String(formData.get("pdfFileName") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !body) return { error: "Title and body are required." };

  const notice = await createNotice({
    title,
    body,
    category,
    pdfFileName: pdfFileName || undefined,
    isPublished: publish,
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "notice",
        sourceId: notice.id,
        subject: `Notice: ${notice.title}`,
        text: notice.body,
      }),
    );
  }

  updateTag("notices");
  revalidatePath("/notices");
  revalidatePath("/");
  revalidatePath("/admin/notices");
  return { success: publish ? "Notice published." : "Notice saved as draft." };
}

export async function publishNoticeAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  const notice = await publishNotice(id);
  after(() =>
    notifyActiveMembers({
      kind: "notice",
      sourceId: notice.id,
      subject: `Notice: ${notice.title}`,
      text: notice.body,
    }),
  );
  updateTag("notices");
  revalidatePath("/notices");
  revalidatePath("/");
  revalidatePath("/admin/notices");
}

export async function uploadGalleryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaff();
  const title = String(formData.get("title") || "").trim();
  const caption = String(formData.get("caption") || "").trim();
  const category = String(formData.get("category") || "General");
  const publish = formData.get("publish") === "on";
  const file = formData.get("file");

  if (!title || !(file instanceof File) || file.size === 0) {
    return { error: "Title and image file are required." };
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || ".jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads", "gallery");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, fileName), bytes);
  const src = `/uploads/gallery/${fileName}`;

  await createGalleryImage({
    title,
    caption: caption || undefined,
    category,
    src,
    isPublished: publish,
    uploadedById: user.id,
  });

  updateTag("gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  revalidatePath("/admin/gallery");
  return { success: publish ? "Photo published." : "Photo saved as draft." };
}

export async function createBlogAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaff();
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !body) return { error: "Title and body are required." };

  const post = await createPost({
    title,
    body,
    authorId: user.id,
    isPublished: publish,
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "blog",
        sourceId: post.id,
        subject: `New post: ${post.title}`,
        text: post.body,
      }),
    );
  }

  updateTag("blog");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  return { success: publish ? "Post published." : "Post saved as draft." };
}

export async function publishBlogAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  const post = await publishPost(id);
  after(() =>
    notifyActiveMembers({
      kind: "blog",
      sourceId: post.id,
      subject: `New post: ${post.title}`,
      text: post.body,
    }),
  );
  updateTag("blog");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

function revalidateEvents() {
  updateTag("events");
  revalidatePath("/events");
  revalidatePath("/");
  revalidatePath("/admin/events");
}

function revalidateNotices() {
  updateTag("notices");
  revalidatePath("/notices");
  revalidatePath("/");
  revalidatePath("/admin/notices");
}

function revalidateBlog() {
  updateTag("blog");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

function revalidateGallery() {
  updateTag("gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function updateEventAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Event id is required." };

  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const venue = String(formData.get("venue") || "").trim();
  const startsAt = String(formData.get("startsAt") || "");
  const category = String(formData.get("category") || "Seminar");
  const image = String(formData.get("image") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !startsAt) {
    return { error: "Title and start date are required." };
  }

  const event = await updateEvent(id, {
    title,
    description: description || undefined,
    venue: venue || undefined,
    startsAt: new Date(startsAt),
    category,
    image: image || null,
    isPublished: publish,
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "event",
        sourceId: event.id,
        subject: `New event: ${event.title}`,
        text: `${event.title}\n${event.venue ?? ""}\n${event.description ?? ""}`,
      }),
    );
  }

  revalidateEvents();
  return { success: publish ? "Event updated and published." : "Event updated." };
}

export async function unpublishEventAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await unpublishEvent(id);
  revalidateEvents();
}

export async function deleteEventAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteEvent(id);
  revalidateEvents();
}

export async function updateNoticeAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Notice id is required." };

  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const category = String(formData.get("category") || "General");
  const pdfFileName = String(formData.get("pdfFileName") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !body) return { error: "Title and body are required." };

  const notice = await updateNotice(id, {
    title,
    body,
    category,
    pdfFileName: pdfFileName || null,
    isPublished: publish,
    ...(publish ? { publishedAt: new Date() } : {}),
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "notice",
        sourceId: notice.id,
        subject: `Notice: ${notice.title}`,
        text: notice.body,
      }),
    );
  }

  revalidateNotices();
  return { success: publish ? "Notice updated and published." : "Notice updated." };
}

export async function unpublishNoticeAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await unpublishNotice(id);
  revalidateNotices();
}

export async function deleteNoticeAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteNotice(id);
  revalidateNotices();
}

export async function updateGalleryAction(
  prevOrFormData: ActionState | FormData,
  formDataMaybe?: FormData,
): Promise<ActionState> {
  await requireStaff();
  const formData =
    formDataMaybe ??
    (prevOrFormData instanceof FormData ? prevOrFormData : undefined);
  if (!formData) return { error: "Invalid submission." };

  const id = String(formData.get("id") || "");
  if (!id) return { error: "Gallery item id is required." };

  const title = String(formData.get("title") || "").trim();
  const caption = String(formData.get("caption") || "").trim();
  const category = String(formData.get("category") || "General");
  const sortOrderRaw = String(formData.get("sortOrder") || "0");
  const publish = formData.get("publish") === "on";
  const file = formData.get("file");

  if (!title) return { error: "Title is required." };

  let src: string | undefined;
  if (file instanceof File && file.size > 0) {
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads", "gallery");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, fileName), bytes);
    src = `/uploads/gallery/${fileName}`;
  }

  const sortOrder = Number.parseInt(sortOrderRaw, 10);

  await updateGalleryImage(id, {
    title,
    caption: caption || null,
    category,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
    isPublished: publish,
    ...(src ? { src } : {}),
  });

  revalidateGallery();
  return { success: "Gallery item updated." };
}

export async function updateGalleryInlineAction(formData: FormData) {
  await updateGalleryAction({}, formData);
}

export async function publishGalleryAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await publishGalleryImage(id);
  revalidateGallery();
}

export async function unpublishGalleryAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await unpublishGalleryImage(id);
  revalidateGallery();
}

export async function deleteGalleryAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteGalleryImage(id);
  revalidateGallery();
}

export async function updateBlogAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Post id is required." };

  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const publish = formData.get("publish") === "on";

  if (!title || !body) return { error: "Title and body are required." };

  const post = await updatePost(id, {
    title,
    body,
    isPublished: publish,
    ...(publish ? { publishedAt: new Date() } : { publishedAt: null }),
  });

  if (publish) {
    after(() =>
      notifyActiveMembers({
        kind: "blog",
        sourceId: post.id,
        subject: `New post: ${post.title}`,
        text: post.body,
      }),
    );
  }

  revalidateBlog();
  return { success: publish ? "Post updated and published." : "Post updated." };
}

export async function unpublishBlogAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await unpublishPost(id);
  revalidateBlog();
}

export async function deleteBlogAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deletePost(id);
  revalidateBlog();
}

export async function updateMemberAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Member id is required." };

  const fullName = String(formData.get("fullName") || "").trim();
  const enrollmentNo = String(formData.get("enrollmentNo") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const chamber = String(formData.get("chamber") || "").trim();
  const practiceArea = String(formData.get("practiceArea") || "").trim();
  const category = String(formData.get("category") || "Annual Member");
  const specialization = String(formData.get("specialization") || "").trim();
  const yearRaw = String(formData.get("yearOfEnrollment") || "");
  const accent = String(formData.get("accent") || "blue");
  const initials = String(formData.get("initials") || "").trim();
  const isPublic = formData.get("isPublic") === "on";
  const isActive = formData.get("isActive") === "on";

  if (!fullName) return { error: "Full name is required." };

  const yearOfEnrollment = yearRaw ? Number.parseInt(yearRaw, 10) : null;

  await updateMember(id, {
    fullName,
    enrollmentNo: enrollmentNo || null,
    phone: phone || null,
    city: city || null,
    chamber: chamber || null,
    practiceArea: practiceArea || null,
    category,
    specialization: specialization || null,
    yearOfEnrollment: Number.isFinite(yearOfEnrollment) ? yearOfEnrollment : null,
    accent,
    initials: initials || null,
    isPublic,
    isActive,
  });

  updateTag("members");
  revalidatePath("/members");
  revalidatePath("/admin/members");
  return { success: "Member updated." };
}

export async function setMemberActiveAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  const active = String(formData.get("active") || "") === "on";
  await setMemberActive(id, active);
  updateTag("members");
  revalidatePath("/members");
  revalidatePath("/admin/members");
}

async function saveBearerPhoto(file: FormDataEntryValue | null): Promise<string | undefined> {
  if (!(file instanceof File) || file.size === 0) return undefined;
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || ".jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads", "bearers");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, fileName), bytes);
  return `/uploads/bearers/${fileName}`;
}

function parseOfficeBearerForm(formData: FormData) {
  return {
    fullName: String(formData.get("fullName") || "").trim(),
    designation: String(formData.get("designation") || "").trim(),
    initials: String(formData.get("initials") || "").trim(),
    accent: String(formData.get("accent") || "gold"),
    chamberNo: String(formData.get("chamberNo") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    enrollmentNo: String(formData.get("enrollmentNo") || "").trim(),
    inOfficeSince: String(formData.get("inOfficeSince") || "").trim(),
    term: String(formData.get("term") || "").trim(),
    message: String(formData.get("message") || "").trim(),
    sortOrder: Number.parseInt(String(formData.get("sortOrder") || "0"), 10) || 0,
    isPublished: formData.get("publish") === "on",
  };
}

export async function createOfficeBearerAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const data = parseOfficeBearerForm(formData);
  if (!data.fullName || !data.designation || !data.initials) {
    return { error: "Name, designation, and initials are required." };
  }
  if (!data.inOfficeSince || !data.term) {
    return { error: "Term dates are required." };
  }

  const photo = await saveBearerPhoto(formData.get("photo"));

  await createOfficeBearer({
    fullName: data.fullName,
    designation: data.designation,
    initials: data.initials,
    accent: data.accent,
    chamberNo: data.chamberNo || undefined,
    phone: data.phone || undefined,
    email: data.email || undefined,
    enrollmentNo: data.enrollmentNo || undefined,
    inOfficeSince: data.inOfficeSince,
    term: data.term,
    message: data.message || undefined,
    photo,
    sortOrder: data.sortOrder,
    isPublished: data.isPublished,
  });

  updateTag("office-bearers");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/office-bearers");
  return { success: data.isPublished ? "Office bearer published." : "Office bearer saved." };
}

export async function updateOfficeBearerAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Id is required." };

  const data = parseOfficeBearerForm(formData);
  if (!data.fullName || !data.designation || !data.initials) {
    return { error: "Name, designation, and initials are required." };
  }

  const photo = await saveBearerPhoto(formData.get("photo"));

  await updateOfficeBearer(id, {
    fullName: data.fullName,
    designation: data.designation,
    initials: data.initials,
    accent: data.accent,
    chamberNo: data.chamberNo || null,
    phone: data.phone || null,
    email: data.email || null,
    enrollmentNo: data.enrollmentNo || null,
    inOfficeSince: data.inOfficeSince,
    term: data.term,
    message: data.message || null,
    sortOrder: data.sortOrder,
    isPublished: data.isPublished,
    ...(photo ? { photo } : {}),
  });

  updateTag("office-bearers");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/office-bearers");
  return { success: "Office bearer updated." };
}

export async function deleteOfficeBearerAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteOfficeBearer(id);
  updateTag("office-bearers");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/office-bearers");
}

export async function publishOfficeBearerAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await updateOfficeBearer(id, { isPublished: true });
  updateTag("office-bearers");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/office-bearers");
}

export async function unpublishOfficeBearerAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await updateOfficeBearer(id, { isPublished: false });
  updateTag("office-bearers");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/office-bearers");
}

export async function createAchievementAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const category = String(formData.get("category") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const sortOrder = Number.parseInt(String(formData.get("sortOrder") || "0"), 10) || 0;
  const publish = formData.get("publish") === "on";

  if (!category || !title || !description) {
    return { error: "Category, title, and description are required." };
  }

  await createAchievement({
    category,
    title,
    description,
    image: image || undefined,
    sortOrder,
    isPublished: publish,
  });

  updateTag("achievements");
  revalidatePath("/");
  revalidatePath("/admin/achievements");
  return { success: publish ? "Achievement published." : "Achievement saved." };
}

export async function updateAchievementAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Id is required." };

  const category = String(formData.get("category") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const sortOrder = Number.parseInt(String(formData.get("sortOrder") || "0"), 10) || 0;
  const publish = formData.get("publish") === "on";

  if (!category || !title || !description) {
    return { error: "Category, title, and description are required." };
  }

  await updateAchievement(id, {
    category,
    title,
    description,
    image: image || null,
    sortOrder,
    isPublished: publish,
  });

  updateTag("achievements");
  revalidatePath("/");
  revalidatePath("/admin/achievements");
  return { success: "Achievement updated." };
}

export async function publishAchievementAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await updateAchievement(id, { isPublished: true });
  updateTag("achievements");
  revalidatePath("/");
  revalidatePath("/admin/achievements");
}

export async function unpublishAchievementAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await updateAchievement(id, { isPublished: false });
  updateTag("achievements");
  revalidatePath("/");
  revalidatePath("/admin/achievements");
}

export async function deleteAchievementAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteAchievement(id);
  updateTag("achievements");
  revalidatePath("/");
  revalidatePath("/admin/achievements");
}

const ABOUT_SECTIONS = new Set([
  "history",
  "objective",
  "facility",
  "membership_eligibility",
  "membership_requirement",
  "membership_fee",
]);

export async function createAboutBlockAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const section = String(formData.get("section") || "");
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const amount = String(formData.get("amount") || "").trim();
  const sortOrder = Number.parseInt(String(formData.get("sortOrder") || "0"), 10) || 0;
  const publish = formData.get("publish") === "on";

  if (!ABOUT_SECTIONS.has(section) || !body) {
    return { error: "Valid section and body are required." };
  }

  await createAboutBlock({
    section,
    title: title || undefined,
    body,
    image: image || undefined,
    amount: amount || undefined,
    sortOrder,
    isPublished: publish,
  });

  updateTag("about");
  revalidatePath("/about");
  revalidatePath("/register");
  revalidatePath("/admin/about");
  return { success: "About block saved." };
}

export async function updateAboutBlockAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Id is required." };

  const section = String(formData.get("section") || "");
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const amount = String(formData.get("amount") || "").trim();
  const sortOrder = Number.parseInt(String(formData.get("sortOrder") || "0"), 10) || 0;
  const publish = formData.get("publish") === "on";

  if (!ABOUT_SECTIONS.has(section) || !body) {
    return { error: "Valid section and body are required." };
  }

  await updateAboutBlock(id, {
    section,
    title: title || null,
    body,
    image: image || null,
    amount: amount || null,
    sortOrder,
    isPublished: publish,
  });

  updateTag("about");
  revalidatePath("/about");
  revalidatePath("/register");
  revalidatePath("/admin/about");
  return { success: "About block updated." };
}

export async function deleteAboutBlockAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteAboutBlock(id);
  updateTag("about");
  revalidatePath("/about");
  revalidatePath("/register");
  revalidatePath("/admin/about");
}

function parseOfficeHours(formData: FormData) {
  const jsonRaw = String(formData.get("officeHoursJson") || "").trim();
  if (jsonRaw) {
    try {
      const parsed = JSON.parse(jsonRaw) as { days: string; hours: string }[];
      if (Array.isArray(parsed)) return parsed;
    } catch {
      /* fall through */
    }
  }
  const rows: { days: string; hours: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const days = String(formData.get(`officeDays${i}`) || "").trim();
    const hours = String(formData.get(`officeHours${i}`) || "").trim();
    if (days || hours) rows.push({ days, hours });
  }
  return rows;
}

function parseUsefulLinks(formData: FormData) {
  const raw = String(formData.get("usefulLinks") || "").trim();
  if (!raw) return [] as { label: string; href: string }[];
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, href] = line.split("|").map((s) => s.trim());
      return { label: label || href || "", href: href || "#" };
    });
}

export async function saveSiteSettingsAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff();
  const name = String(formData.get("name") || "").trim();
  const shortName = String(formData.get("shortName") || "").trim();
  const tagline = String(formData.get("tagline") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const established = Number.parseInt(String(formData.get("established") || "0"), 10);
  const addressLine1 = String(formData.get("addressLine1") || "").trim();
  const addressLine2 = String(formData.get("addressLine2") || "").trim();
  const state = String(formData.get("state") || "").trim();
  const country = String(formData.get("country") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const phoneAlt = String(formData.get("phoneAlt") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const heroImage = String(formData.get("heroImage") || "").trim();
  const officeHours = parseOfficeHours(formData);
  const usefulLinks = parseUsefulLinks(formData);

  if (!name || !email) return { error: "Name and email are required." };

  await upsertSiteSettings({
    name,
    shortName: shortName || name,
    tagline,
    description,
    established: Number.isFinite(established) ? established : 1970,
    addressLine1,
    addressLine2,
    state,
    country,
    phone,
    phoneAlt: phoneAlt || null,
    email,
    officeHours,
    usefulLinks,
    heroImage: heroImage || null,
  });

  updateTag("site-settings");
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  return { success: "Site settings saved." };
}

export async function submitContactAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const subject = String(formData.get("subject") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { error: "Name, email, and message are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  await createContactMessage({
    name,
    email,
    phone: phone || undefined,
    subject: subject || undefined,
    message,
  });

  revalidatePath("/admin/messages");
  return { success: "Your message has been sent. The office will respond shortly." };
}

export async function markContactReadAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await markContactRead(id, true);
  revalidatePath("/admin/messages");
}

export async function deleteContactMessageAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") || "");
  await deleteContactMessage(id);
  revalidatePath("/admin/messages");
}

export async function createAccountAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireCompany();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const role = String(formData.get("role") || "STAFF");

  if (!email || !password) return { error: "Email and password are required." };
  if (!["COMPANY", "ADMIN", "STAFF"].includes(role)) {
    return { error: "Invalid role." };
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return { error: "That email is already in use." };

  await db.user.create({
    data: {
      email,
      password,
      role: role as "COMPANY" | "ADMIN" | "STAFF",
    },
  });

  revalidatePath("/admin/accounts");
  return { success: "Account created." };
}

export async function updatePasswordAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireCompany();
  const id = String(formData.get("id") || "");
  const password = String(formData.get("password") || "");
  if (!id || !password) return { error: "User and password are required." };

  await db.user.update({ where: { id }, data: { password } });
  revalidatePath("/admin/accounts");
  return { success: "Password updated." };
}

export async function setLocaleAction(formData: FormData) {
  const { cookies } = await import("next/headers");
  const { LOCALE_COOKIE, isAppLocale } = await import("@/lib/locale");
  const locale = String(formData.get("locale") || "en");
  if (!isAppLocale(locale)) return;
  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath("/", "layout");
}
