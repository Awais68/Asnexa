"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { X, Send, RotateCcw, Check } from "lucide-react";
import { ChatMascot } from "./chat-mascot";
import { profile, assistantSuggestions } from "@/pf/data/site";
import { splitChatStream } from "@/pf/lib/chat-stream";
import { onOpenAssistant, setAssistantOpen } from "@/pf/lib/assistant-state";
import { GREETINGS, randomGreetingIndex } from "@/pf/lib/chat-voice";

const AssistantMarkdown = lazy(() => import("./assistant-markdown"));

type Source = { title: string; url: string };
type Message = {
  role: "user" | "assistant";
  content: string;
  /** Knowledge sections the answer was grounded in (assistant only). */
  sources?: Source[];
  /** Email the assistant saved as a lead during this answer. */
  leadEmail?: string;
};

/** Reads the citations the chat route sends alongside the token stream. */
function parseSources(header: string | null): Source[] {
  if (!header) return [];
  try {
    const parsed: unknown = JSON.parse(decodeURIComponent(header));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (s): s is Source =>
        typeof s?.title === "string" && typeof s?.url === "string"
    );
  } catch {
    return [];
  }
}

function greetingMessage(index: number): Message {
  return { role: "assistant", content: GREETINGS[index] };
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  // Picked once per page load and kept across "New conversation", so repeat
  // visitors don't always see the same line.
  const [greetingIndex] = useState(randomGreetingIndex);
  const [messages, setMessages] = useState<Message[]>(() => [greetingMessage(greetingIndex)]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewportHeight, setViewportHeight] = useState<number>(0);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  // Text for the polite live region: set once per finished answer, so screen
  // readers hear the whole reply instead of every streamed token.
  const [announcement, setAnnouncement] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const initialViewportHeight = useRef<number>(0);

  // Other parts of the page (the hero) open the widget through openAssistant;
  // a click made before this mounted is replayed here.
  useEffect(() => onOpenAssistant(() => setOpen(true)), []);

  // Follow the conversation as it streams in, unless the visitor scrolled up
  // to reread something; reaching the bottom again resumes following.
  const followRef = useRef(true);
  const lastScrollTop = useRef(0);
  function onMessagesScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 32;
    // Only a scroll *up* detaches: our own smooth scroll moves down, and
    // streamed text grows the content without moving scrollTop.
    if (el.scrollTop < lastScrollTop.current - 2) followRef.current = false;
    if (atBottom) followRef.current = true;
    lastScrollTop.current = el.scrollTop;
  }

  useEffect(() => {
    if (!followRef.current) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    setAssistantOpen(open);
  }, [open]);

  useEffect(() => () => setAssistantOpen(false), []);

  // While open: Escape closes and returns focus to the launcher, and Tab
  // cycles within the panel (it is aria-modal, so focus must not escape
  // behind it).
  useEffect(() => {
    if (!open) return;
    const launcher = launcherRef.current;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !widgetRef.current) return;
      const focusable = [
        ...widgetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = widgetRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      launcher?.focus();
    };
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // VisualViewport API for iOS keyboard handling
  useEffect(() => {
    if (!open) return;

    const vv = window.visualViewport;
    if (!vv) return;

    const handleResize = () => {
      const height = vv.height;
      setViewportHeight(height);
      
      // Detect keyboard open: viewport height significantly reduced
      if (initialViewportHeight.current > 0) {
        const diff = initialViewportHeight.current - height;
        setKeyboardOpen(diff > 150);
      }
    };

    initialViewportHeight.current = vv.height;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- seed height from visualViewport, only readable on the client
    setViewportHeight(vv.height);

    vv.addEventListener("resize", handleResize);
    vv.addEventListener("scroll", handleResize);

    return () => {
      vv.removeEventListener("resize", handleResize);
      vv.removeEventListener("scroll", handleResize);
    };
  }, [open]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || pending) return;

    setError(null);
    setDraft("");
    setAnnouncement("");
    // Asking a question always brings the answer into view.
    followRef.current = true;

    // Show the user's message plus an empty assistant bubble to stream into.
    setMessages([
      ...messages,
      { role: "user", content: text },
      { role: "assistant", content: "" },
    ]);
    setPending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The server keeps the earlier turns (keyed by an httpOnly cookie),
        // so only the new question is sent. The first question of a fresh
        // conversation asks the server to drop whatever it still holds.
        // It also says which greeting was shown, so the reply follows on.
        body: JSON.stringify(
          messages.length === 1
            ? { message: text, reset: true, greeting: greetingIndex }
            : { message: text }
        ),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const detail = await res.json().catch(() => null);
        throw new Error(
          detail?.error ?? "The assistant is unavailable right now."
        );
      }

      const sources = parseSources(res.headers.get("X-Chat-Sources"));
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      // Collected in an array rather than a reassigned string: the React
      // compiler treats closure variables mutated across awaits as immutable.
      const parts: string[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(decoder.decode(value, { stream: true }));
        const { text: answer, event } = splitChatStream(parts.join(""));
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content: answer,
            sources,
            leadEmail: event?.lead?.email,
          };
          return next;
        });
      }

      const finalAnswer = splitChatStream(parts.join("")).text;
      if (!finalAnswer.trim()) {
        throw new Error("The assistant returned an empty reply.");
      }
      setAnnouncement(finalAnswer);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
      // Remove the empty assistant bubble so the error stands alone.
      setMessages((prev) =>
        prev[prev.length - 1]?.content === "" ? prev.slice(0, -1) : prev
      );
    } finally {
      setPending(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([greetingMessage(greetingIndex)]);
    setDraft("");
    setError(null);
    setPending(false);
    inputRef.current?.focus();
  }

  const showSuggestions = messages.length === 1 && !pending;

  // Track the mobile breakpoint reactively so rotation/resize re-lays out the
  // panel, a one-shot read at render would strand it in the wrong layout.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Prefer the visual viewport height: under the iOS keyboard 100vh still
  // reports the full screen, which pushes the input out of sight.
  const mobileBase = viewportHeight > 0 ? `${viewportHeight}px` : "100vh";
  const widgetHeight = isMobile
    ? `calc(${mobileBase} - ${keyboardOpen ? "0rem" : "5rem"})`
    : "min(560px, calc(100vh - 8rem))";

  return (
    <>
      <m.button
        ref={launcherRef}
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0 }}
        animate={{ scale: open ? 0 : 1 }}
        transition={{ delay: open ? 0 : 0.6, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        style={{ transformOrigin: "50% 100%" }}
        className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-40 block cursor-pointer rounded-2xl bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
        aria-label={open ? "Close chat" : "Chat with the AsNexa assistant"}
        aria-expanded={open}
        aria-controls="assistant-widget-panel"
      >
        <ChatMascot className="w-16 sm:w-20" />
      </m.button>

      <AnimatePresence>
        {open && (
          <m.div
            ref={widgetRef}
            initial={{ opacity: 0, y: isMobile ? "100%" : 20, scale: isMobile ? 1 : 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isMobile ? "100%" : 20, scale: isMobile ? 1 : 0.95 }}
            transition={{ duration: isMobile ? 0.3 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            id="assistant-widget-panel"
            aria-label={"Chat with the AsNexa assistant"}
            aria-modal="true"
            className={`
              fixed z-[60] flex flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl
              ${isMobile 
                ? "bottom-0 left-0 right-0 w-full"
                : "bottom-24 right-4 h-[min(560px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[380px] sm:right-6"
              }
            `}
            style={{
              paddingBottom: `env(safe-area-inset-bottom, ${keyboardOpen ? "0" : "1rem"})`,
              height: widgetHeight,
              maxHeight: isMobile
                ? `calc(${mobileBase} - ${keyboardOpen ? "0rem" : "5rem"})`
                : undefined,
            }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 flex-shrink-0">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-fill)] text-[13px] font-bold tracking-tight text-[var(--color-on-accent)]"
                >
                  AN
                  <span className="status-dot absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-bg-soft)] bg-[var(--color-online)]" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-text)]">
                    AsNexa Assistant
                  </p>
                  <p className="mt-0.5 truncate text-xs leading-tight text-[var(--color-text-muted)]">
                    Online · projects, pricing &amp; hiring
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {messages.length > 1 && (
                  <button
                    onClick={reset}
                    className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-[var(--color-text-faint)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text)]"
                    aria-label="Start a new conversation"
                    title="New conversation"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-[var(--color-text-faint)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text)]"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {announcement}
            </p>

            <div
              ref={scrollRef}
              onScroll={onMessagesScroll}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4 min-h-0"
            >
              {messages.map((m, i) =>
                m.role === "assistant" ? (
                  <div
                    key={i}
                    className="assistant-bubble max-w-[90%] rounded-2xl rounded-tl-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--color-text)]"
                  >
                    {m.content ? (
                      <Suspense fallback={<p className="whitespace-pre-wrap">{m.content}</p>}>
                        <AssistantMarkdown>{m.content}</AssistantMarkdown>
                      </Suspense>
                    ) : (
                      <TypingDots />
                    )}
                    {m.leadEmail ? (
                      <p className="mt-2 flex items-center gap-1.5 border-t border-[var(--color-border)] pt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                        <Check className="h-3 w-3 shrink-0 text-[var(--color-online)]" aria-hidden="true" />
                        <span className="min-w-0 break-all normal-case tracking-normal">
                          Sent to the team · reply to {m.leadEmail}
                        </span>
                      </p>
                    ) : null}
                    {m.content && m.sources?.length ? (
                      <div className="mt-2 border-t border-[var(--color-border)] pt-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                          Sources
                        </p>
                        <ul className="mt-1 flex flex-wrap gap-1.5">
                          {m.sources.map((s) => (
                            <li key={s.url + s.title}>
                              <a
                                href={s.url}
                                className="inline-block rounded border border-[var(--color-border)] px-1.5 py-0.5 text-[10px] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
                              >
                                {s.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div
                    key={i}
                    className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-[var(--color-accent-fill)] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--color-on-accent)]"
                  >
                    {m.content}
                  </div>
                )
              )}

              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {assistantSuggestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => ask(q)}
                      className="flex min-h-10 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-left text-[12.5px] font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs leading-relaxed text-[var(--color-text-faint)]"
                >
                  {error} You can always reach us directly at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[var(--color-accent)] underline"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(draft);
              }}
              className="flex items-center gap-2 border-t border-[var(--color-border)] p-3 flex-shrink-0"
            >
              {/* 16px or larger, or iOS Safari zooms the page on focus. */}
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type your message..."
                aria-label="Message the AsNexa assistant"
                disabled={pending}
                className="flex-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[16px] leading-snug text-[var(--color-text)] placeholder:text-[var(--color-text-faint)] outline-none transition-colors focus:border-[var(--color-accent)] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={pending || !draft.trim()}
                className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-fill)] text-[var(--color-on-accent)] transition-opacity disabled:opacity-40"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Shown in the reply bubble until the first streamed token arrives. */
function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
        Typing
      </span>
      {[0, 1, 2].map((i) => (
        <m.span
          key={i}
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-faint)]"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </span>
  );
}