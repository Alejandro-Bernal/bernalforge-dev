"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui";
import { demoAccents, demoBudget, demoGreeting, demoPrompts, pickReply, type AccentId } from "@/data/demo";
import { cn } from "@/lib/cn";

type Msg = { id: number; role: "user" | "assistant"; text: string };

/**
 * Self-contained Forge Console preview. No network, no API keys: replies are
 * canned (src/data/demo.ts) and "streamed" word by word with a timer.
 */
export function DemoConsole({ compact = false }: { compact?: boolean }) {
  const [accent, setAccent] = useState<AccentId>("default");
  const [messages, setMessages] = useState<Msg[]>([{ id: 0, role: "assistant", text: demoGreeting }]);
  const [input, setInput] = useState("");
  const [used, setUsed] = useState(0);
  const [requests, setRequests] = useState(0);
  const [streaming, setStreaming] = useState(false);

  const timer = useRef<number | undefined>(undefined);
  const usedRef = useRef(0);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => window.clearInterval(timer.current), []);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const pct = Math.min(100, Math.round((used / demoBudget) * 100));
  const exhausted = used >= demoBudget;

  function stop() {
    window.clearInterval(timer.current);
    setStreaming(false);
  }

  function send(raw: string) {
    const text = raw.trim();
    if (!text || streaming || exhausted) return;

    const userId = nextId.current++;
    const botId = nextId.current++;
    const chunks = pickReply(text).match(/\S+\s*/g) ?? [];
    let i = 0;

    usedRef.current += Math.max(1, Math.ceil(text.length / 4));
    setUsed(usedRef.current);
    setRequests((n) => n + 1);
    setMessages((m) => [...m, { id: userId, role: "user", text }, { id: botId, role: "assistant", text: "" }]);
    setInput("");
    setStreaming(true);

    const append = (s: string) => setMessages((m) => m.map((x) => (x.id === botId ? { ...x, text: x.text + s } : x)));

    timer.current = window.setInterval(() => {
      if (i >= chunks.length) return stop();
      if (usedRef.current >= demoBudget) {
        append(" [stopped: token budget reached]");
        return stop();
      }
      usedRef.current += 1; // roughly one token per streamed word
      setUsed(usedRef.current);
      append(chunks[i++]);
    }, 40);
  }

  function reset() {
    stop();
    usedRef.current = 0;
    setUsed(0);
    setRequests(0);
    setMessages([{ id: 0, role: "assistant", text: demoGreeting }]);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <div data-accent={accent === "default" ? undefined : accent} className="rounded-xl border border-border bg-surface">
      {/* Toolbar: accent switcher + reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-text">Accent</span>
          <div role="group" aria-label="Accent color" className="flex gap-2">
            {demoAccents.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-label={a.label}
                aria-pressed={accent === a.id}
                title={a.label}
                data-accent={a.id === "default" ? undefined : a.id}
                onClick={() => setAccent(a.id)}
                className={cn(
                  "size-7 rounded-full bg-accent ring-offset-2 ring-offset-surface",
                  accent === a.id ? "ring-2 ring-text" : "ring-1 ring-border",
                )}
              />
            ))}
          </div>
        </div>
        <button type="button" onClick={reset} className={buttonClass("secondary", "px-3 py-1.5")}>Reset demo</button>
      </div>

      {/* Meter */}
      <div className="grid gap-4 border-b border-border p-4 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-medium text-text">Token budget (simulated)</span>
            <span className="font-mono text-text-muted">{used} / {demoBudget}</span>
          </div>
          <div
            role="progressbar"
            aria-label="Token budget used"
            aria-valuemin={0}
            aria-valuemax={demoBudget}
            aria-valuenow={Math.min(used, demoBudget)}
            className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-muted"
          >
            <div className={cn("h-full rounded-full transition-[width]", pct >= 80 ? "bg-warning-fg" : "bg-accent")} style={{ width: pct + "%" }} />
          </div>
          {exhausted && <p className="mt-2 text-sm text-warning-fg" role="status">Budget reached. In a real console this is where limits, alerts or approvals kick in. Reset to continue.</p>}
        </div>
        <dl className="flex gap-6 text-sm">
          <div><dt className="text-text-muted">Requests</dt><dd className="font-mono text-lg font-semibold text-text">{requests}</dd></div>
          <div><dt className="text-text-muted">Remaining</dt><dd className="font-mono text-lg font-semibold text-text">{Math.max(0, demoBudget - used)}</dd></div>
        </dl>
      </div>

      {/* Chat */}
      <div ref={listRef} className={cn("space-y-3 overflow-y-auto p-4", compact ? "h-64" : "h-[min(60vh,32rem)]")} aria-live="polite" aria-label="Conversation">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <p className={cn("max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed", m.role === "user" ? "bg-accent text-accent-fg" : "border border-border bg-surface-muted text-text")}>
              {m.text || <span className="text-text-muted">…</span>}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-border p-4">
        <div className="flex flex-wrap gap-2">
          {demoPrompts.map((p) => (
            <button key={p} type="button" disabled={streaming || exhausted} onClick={() => send(p)} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-text-muted hover:bg-surface-muted hover:text-text disabled:opacity-50">
              {p}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <label htmlFor="demo-input" className="sr-only">Message</label>
          <input
            id="demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={exhausted ? "Budget reached: reset to continue" : "Ask the demo assistant…"}
            disabled={exhausted}
            className="min-w-0 flex-1 rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text placeholder:text-text-muted disabled:opacity-60"
          />
          <button type="submit" disabled={streaming || exhausted || !input.trim()} className={buttonClass("primary", "disabled:opacity-50")}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
