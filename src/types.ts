export type Role = "user" | "assistant";

export type MessageStatus = "sent" | "streaming" | "done" | "error";

export interface Message {
  id: string;
  role: Role;
  text: string;
  status: MessageStatus;
}
