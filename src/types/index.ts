export interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  image?: string;
}

export type AppScreen = "home" | "chat";

export type AIState =
  | "idle"
  | "typing"
  | "analyzing"
  | "processing"
  | "scheduling";
