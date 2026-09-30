import type { UIMessage } from "ai";
import { profile } from "@/content/profile";

export const suggestions = [
  "What did Utkarsh build for Zodiaq?",
  "Has he deployed anything on Kubernetes?",
  "Which LLM providers has he worked with?",
  "How do I get in touch?",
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
