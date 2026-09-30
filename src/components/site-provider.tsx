"use client";

import { Chat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type SiteState = {
  chat: Chat<UIMessage>;
  /** Send a question and, unless told otherwise, open the chat panel. */
  ask: (text: string, options?: { openDock?: boolean }) => void;
  dockOpen: boolean;
  setDockOpen: (open: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  /** True while the ask box in the hero is on screen. */
  heroAskVisible: boolean;
  setHeroAskVisible: (visible: boolean) => void;
};

const SiteContext = createContext<SiteState | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [chat] = useState(
    () =>
      new Chat<UIMessage>({
        transport: new DefaultChatTransport({ api: "/api/chat" }),
      }),
  );
  const [dockOpen, setDockOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [heroAskVisible, setHeroAskVisible] = useState(false);

  const ask = useCallback(
    (text: string, options?: { openDock?: boolean }) => {
      const question = text.trim();
      if (!question) return;
      if (chat.status === "submitted" || chat.status === "streaming") return;
      if (options?.openDock !== false) setDockOpen(true);
      void chat.sendMessage({ text: question });
    },
    [chat],
  );

  const value = useMemo(
    () => ({
      chat,
      ask,
      dockOpen,
      setDockOpen,
      paletteOpen,
      setPaletteOpen,
      heroAskVisible,
      setHeroAskVisible,
    }),
    [chat, ask, dockOpen, paletteOpen, heroAskVisible],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
