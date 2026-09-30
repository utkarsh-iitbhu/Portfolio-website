import type { UIMessage } from "ai";
import { profile } from "@/content/profile";

export const suggestions = [
  "What does Utkarsh work on?",
  "What has he built with AI agents?",
  "Which projects should I look at first?",
  "How can I get in touch?",
];

export function messageText(message: UIMessage | undefined) {
  if (!message) return "";
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("")
    .trim();
}

/** Short server messages are written for visitors; anything else is not. */
export function errorText(error: Error | undefined) {
  const msg = error?.message?.trim() ?? "";
  if (msg && msg.length < 240 && !/^[{<[]/.test(msg)) return msg;
  return `The assistant can't answer right now. Email ${profile.email} instead.`;
}
