export type Language = "korean" | "english";

export type MessageRole = "user" | "assistant";

export type CoachNoteType = "tip" | "grammar" | "prompt";

export interface CoachNote {
  type: CoachNoteType;
  content: string;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  notes?: CoachNote[];
  timestamp: Date;
}

export interface ChatRequest {
  messages: { role: MessageRole; content: string }[];
  nativeLanguage: Language;
  targetLanguage: Language;
}
