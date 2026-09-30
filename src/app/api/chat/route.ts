import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  safeValidateUIMessages,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { buildInstructions } from "@/lib/knowledge";
import { checkRateLimit } from "@/lib/rate-limit";
import { profile } from "@/content/profile";

export const maxDuration = 30;

/** Any AI Gateway model id. Haiku is fast and cheap enough for a portfolio. */
const MODEL = process.env.CHAT_MODEL ?? "anthropic/claude-haiku-4.5";

const MAX_MESSAGES = 10;
const MAX_CHARS = 800;

const instructions = buildInstructions();

function textResponse(message: string, status: number, headers?: HeadersInit) {
  return new Response(message, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", ...headers },
  });
}

/** Keep only recent text, and cap how much text a visitor can send. */
function trim(messages: UIMessage[]): UIMessage[] {
  return messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-MAX_MESSAGES)
    .map((m) => ({
      ...m,
      parts: m.parts
        .filter((p) => p.type === "text")
        .map((p) =>
          p.type === "text" && m.role === "user"
            ? { ...p, text: p.text.slice(0, MAX_CHARS) }
            : p,
        ),
    }))
    .filter((m) => m.parts.length > 0);
}

export async function POST(req: Request) {
  // Only this site may use the endpoint.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return textResponse("Requests from other sites aren't allowed.", 403);
  }

  // Locally, a key is required. On Vercel, the AI Gateway can also
  // authenticate with the project's OIDC token.
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL) {
    return textResponse(
      `The assistant isn't set up yet. Email ${profile.email} instead.`,
      503,
    );
  }

  const ip =
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const limit = checkRateLimit(ip);
  if (!limit.ok) {
    return textResponse(
      `That's a lot of questions in a short time. Try again in a few minutes, or email ${profile.email}.`,
      429,
      { "retry-after": String(limit.retryAfter) },
    );
  }

  const body = (await req.json().catch(() => null)) as {
    messages?: unknown;
  } | null;
  const parsed = await safeValidateUIMessages({ messages: body?.messages });
  if (!parsed.success) {
    return textResponse(
      "The message couldn't be read. Refresh and try again.",
      400,
    );
  }

  const messages = trim(parsed.data);
  if (!messages.length || messages.at(-1)?.role !== "user") {
    return textResponse("Ask a question to get started.", 400);
  }

  const result = streamText({
    model: MODEL,
    instructions,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 500,
    temperature: 0.3,
    abortSignal: req.signal,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        console.error("[chat]", error);
        return `The assistant can't answer right now. Email ${profile.email} instead.`;
      },
    }),
  });
}
