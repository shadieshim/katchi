import type { CoachNote } from "./types";

export function parseCoachNotes(content: string): {
  cleanContent: string;
  notes: CoachNote[];
} {
  const notes: CoachNote[] = [];

  const cleanContent = content
    .replace(/\[TIP:\s*([\s\S]*?)\]/g, (_, text) => {
      notes.push({ type: "tip", content: text.trim() });
      return "";
    })
    .replace(/\[GRAMMAR:\s*([\s\S]*?)\]/g, (_, text) => {
      notes.push({ type: "grammar", content: text.trim() });
      return "";
    })
    .replace(/\[PROMPT:\s*([\s\S]*?)\]/g, (_, text) => {
      notes.push({ type: "prompt", content: text.trim() });
      return "";
    })
    .trim();

  return { cleanContent, notes };
}
