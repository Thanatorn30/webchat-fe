import type { Conversation } from "@/types/chat";
import { api } from "./client";

// API /api/conversations — ตรงกับ webchat-be src/routes/conversations.ts (ต้อง login)

export interface ListConversationsParams {
  /** id ของห้องสุดท้ายจากหน้าก่อน (ใช้ nextCursor ที่ได้กลับมา) */
  cursor?: string;
  /** 1-100 (BE ค่าเริ่มต้น 30) */
  limit?: number;
}

export interface ConversationPage {
  items: Conversation[];
  /** null = ไม่มีหน้าถัดไป */
  nextCursor: string | null;
}

const path = (id: string) => `/conversations/${encodeURIComponent(id)}`;

/** GET /api/conversations?cursor=&limit= — เรียงตาม lastMessageAt ล่าสุดก่อน */
export function listConversations(params: ListConversationsParams = {}): Promise<ConversationPage> {
  return api.get<ConversationPage>("/conversations", { params });
}

/** DELETE /api/conversations/:id — ลบห้อง + ข้อความทั้งหมด (owner เท่านั้น) */
export function deleteConversation(id: string): Promise<void> {
  return api.delete(path(id));
}
