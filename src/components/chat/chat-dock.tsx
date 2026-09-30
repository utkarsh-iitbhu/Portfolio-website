"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/site-provider";
import { profile } from "@/content/profile";
import { RichText } from "./rich-text";
import { errorText, messageText, suggestions } from "./shared";

/** Floating chat panel, available on every page. */
export function ChatDock() {
  const { chat, ask, dockOpen, setDockOpen, heroAskVisible } = useSite();
  const { messages, status, error, stop, setMessages, clearError } = useChat({
    chat,
  });
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!dockOpen) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDockOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dockOpen, setDockOpen]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, status, dockOpen]);

  function submit(text: string) {
    if (!text.trim() || busy) return;
    ask(text);
    setInput("");
  }

  function clear() {
    stop();
    clearError();
    setMessages([]);
    inputRef.current?.focus();
  }

  function close() {
    setDockOpen(false);
    launcherRef.current?.focus();
  }

  return (
    <>
      {!dockOpen && !heroAskVisible && (
        <button
          ref={launcherRef}
          type="button"
          aria-label="Ask about my work"
          onClick={() => setDockOpen(true)}
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-line-strong bg-panel px-3.5 py-2 text-sm sm:px-4 sm:py-2.5 text-paper shadow-[0_10px_40px_rgba(0,0,0,0.7)] transition-colors hover:border-marigold sm:right-6 sm:bottom-6"
        >
          <span aria-hidden className="font-mono text-marigold">
            ›
          </span>
          <span className="sm:hidden">Ask</span>
          <span className="hidden sm:inline">Ask about my work</span>
        </button>
      )}

      {dockOpen && (
        <section
          role="dialog"
          aria-label="Ask about my work"
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(40rem,calc(100dvh-1.5rem))] flex-col rounded-xl border border-line-strong bg-panel shadow-[0_20px_60px_rgba(0,0,0,0.8)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[27rem]"
        >
          <header className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
            <h2 className="text-[0.9375rem] font-semibold">
              Ask about my work
            </h2>
            <div className="flex items-center gap-4 text-sm">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="text-faint transition-colors hover:text-paper"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={close}
                className="text-dim transition-colors hover:text-paper"
              >
                Close
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            className="min-h-40 flex-1 space-y-5 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.length === 0 && (
              <div>
                <p className="text-sm text-dim">
                  This assistant answers questions about my projects, jobs and
                  skills from what&apos;s on this site.
                </p>
                <ul className="mt-3 flex flex-col items-start gap-2">
                  {suggestions.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => submit(s)}
                        className="rounded-full border border-line px-3 py-1.5 text-left text-sm text-dim transition-colors hover:border-line-strong hover:text-paper"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {messages.map((m) =>
              m.role === "user" ? (
                <p key={m.id} className="font-mono text-sm text-faint">
                  › {messageText(m)}
                </p>
              ) : (
                <div
                  key={m.id}
                  className="text-[0.9375rem] leading-relaxed text-paper"
                >
                  <RichText text={messageText(m)} />
                </div>
              ),
            )}

            {status === "submitted" && (
              <p className="text-[0.9375rem] text-dim">
                Looking through the site…
              </p>
            )}
            {error && (
              <p className="text-[0.9375rem] text-dim">{errorText(error)}</p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="border-t border-line p-3"
          >
            <div className="flex items-end gap-2 rounded-lg border border-line bg-ink px-3 py-2 focus-within:border-line-strong">
              <span aria-hidden className="pb-1 font-mono text-marigold">
                ›
              </span>
              <label htmlFor="dock-ask" className="sr-only">
                Your question
              </label>
              <textarea
                id="dock-ask"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={800}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit(input);
                  }
                }}
                placeholder="Ask a question"
                className="max-h-32 min-h-7 flex-1 resize-none bg-transparent py-1 font-mono text-[0.9375rem] text-paper placeholder:text-faint focus:outline-none"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={stop}
                  className="rounded-md border border-line px-2.5 py-1 text-sm text-dim hover:text-paper"
                >
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="rounded-md border border-line px-2.5 py-1 text-sm text-dim transition-colors hover:border-line-strong hover:text-paper disabled:pointer-events-none disabled:opacity-40"
                >
                  Send
                </button>
              )}
            </div>
            <p className="mt-2 px-1 text-xs leading-snug text-faint">
              Answers can be wrong. For anything important, email{" "}
              <a href={`mailto:${profile.email}`} className="prose-link">
                {profile.email}
              </a>
              .
            </p>
          </form>
        </section>
      )}
    </>
  );
}
