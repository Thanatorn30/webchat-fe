// โครงข้อมูลฝั่ง FE — ตรงกับ prisma/schema.prisma ใน webchat-be

export type MessageDirection = "in" | "out";
export type MessageType = "text" | "image" | "video" | "audio" | "file" | "sticker" | "location";
export type SendStatus = "queued" | "sent" | "failed";

export type AdminRole = "owner" | "agent";

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  createdAt: string;
}

export interface Contact {
  id: string;
  lineUserId: string;
  displayName: string | null;
  pictureUrl: string | null;
  isFollowing: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  contact: Contact;
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
}

export interface Message {
  id: string;
  conversationId: string;
  direction: MessageDirection;
  senderAdminId: string | null;
  senderAdmin?: Pick<Admin, "id" | "name"> | null; // BE แนบมากับข้อความ (เฉพาะ out)
  type: MessageType;
  text: string | null;
  payload?: Record<string, unknown> | null;
  sendStatus?: SendStatus | null;
  sendError?: string | null;
  createdAt: string;
}
