import { db } from "@/lib/db";

export async function createContactMessage(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  return db.contactMessage.create({
    data: {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone?.trim() || null,
      subject: data.subject?.trim() || null,
      message: data.message.trim(),
    },
  });
}

export async function getContactMessages() {
  return db.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function markContactRead(id: string, isRead = true) {
  return db.contactMessage.update({
    where: { id },
    data: { isRead },
  });
}

export async function deleteContactMessage(id: string) {
  return db.contactMessage.delete({ where: { id } });
}