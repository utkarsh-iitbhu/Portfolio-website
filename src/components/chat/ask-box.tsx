"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/site-provider";
import { RichText } from "./rich-text";
import { errorText, messageText, suggestions } from "./shared";

/**
 * The prompt in the hero. It shares one conversation with the chat panel,
 * so a visitor can start here and continue there.
 */
export function AskBox() {
  const { chat, ask, setDockOpen, setHeroAskVisible } = useSite();
  const { messages, status, error, stop, setMessages, clearError } = useChat({
    chat,
  });
  const [input, setInput] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroAskVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      setHeroAskVisible(false);
    };
  }, [setHeroAskVisible]);

  const lastQuestion = [...messages].reverse().find((m) => m.role === "user");
  const last = messages.at(-1);
  const answer = last?.role === "assistant" ? last : undefined;

  function submit(text: string) {
    if (!text.trim() || busy) return;
    ask(text, { openDock: false });
    setInput("");
  }

  function startOver() {
    stop();
    clearError();
    setMessages([]);
    inputRef.current?.focus();
  }

  return (
    <div
      ref={boxRef}
      className="overflow-hidden rounded-xl border border-line bg-panel"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="flex items-center gap-3 border-b border-line px-4 py-3.5 font-mono text-[0.9375rem]"
      >
        <span aria-hidden className="text-marigold">
          ›
        </span>
        <label htmlFor="hero-ask" className="sr-only">
          Ask about my work
        </label>
        <input
          id="hero-ask"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about my work"
          autoComplete="off"
          maxLength={800}
          className="min-w-0 flex-1 bg-transparent text-paper placeholder:text-faint focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || busy}
          className="rounded-md border border-line px-2.5 py-1 font-sans text-sm text-dim transition-colors hover:border-line-strong hover:text-paper disabled:pointer-events-none disabled:opacity-40"
        >
          Ask
        </button>
      </form>

      <div
        className="max-h-[22rem] min-h-[11.5rem] overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {!lastQuestion ? (
          <>
            <p className="text-sm text-dim">
              An assistant that answers from everything on this site. Try one of
              these:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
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
          </>
        ) : (
          <>
            <p className="font-mono text-sm text-faint">
              › {messageText(lastQuestion)}
            </p>
            <div className="mt-3 text-[0.9375rem] leading-relaxed text-paper">
              {answer && <RichText text={messageText(answer)} />}
              {status === "submitted" && (
                <p className="text-dim">Looking through the site…</p>
              )}
              {status === "streaming" && (
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-4 w-2 animate-caret bg-marigold align-[-2px]"
                />
              )}
              {error && <p className="text-dim">{errorText(error)}</p>}
            </div>
          </>
        )}
      </div>

      {lastQuestion && (
        <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 text-sm">
          <button
            type="button"
            onClick={() => setDockOpen(true)}
            className="text-dim transition-colors hover:text-marigold"
          >
            Continue in the chat panel
          </button>
          <button
            type="button"
            onClick={startOver}
            className="text-faint transition-colors hover:text-paper"
          >
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
