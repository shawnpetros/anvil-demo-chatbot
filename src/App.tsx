import { useEffect, useRef, useState } from "react";
import type { Message } from "./types";
import { MOCK_CONVERSATION } from "./mockMessages";
import { fakeStream, pickReply } from "./fakeStream";

const NEW_CHAT_BTN_LABEL = "New chat";

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={[
          "max-w-[78%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap",
          isUser
            ? "bg-neutral-900 text-neutral-50"
            : "bg-white text-neutral-900 border border-neutral-200",
          msg.status === "error" ? "border-red-300 bg-red-50 text-red-900" : "",
        ].join(" ")}
      >
        {msg.text}
        {msg.status === "streaming" && <span className="cursor-blink" />}
        {msg.status === "error" && (
          <div className="mt-2 text-xs text-red-700">
            failed to send. press enter to retry.
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>(MOCK_CONVERSATION);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    setInput("");

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      status: "sent",
    };
    const asstId = `a-${Date.now()}`;
    const asstMsg: Message = {
      id: asstId,
      role: "assistant",
      text: "",
      status: "streaming",
    };
    setMessages((prev) => [...prev, userMsg, asstMsg]);

    const reply = pickReply();
    let acc = "";
    for await (const chunk of fakeStream(reply)) {
      acc += chunk;
      setMessages((prev) =>
        prev.map((m) => (m.id === asstId ? { ...m, text: acc } : m)),
      );
    }
    setMessages((prev) =>
      prev.map((m) => (m.id === asstId ? { ...m, status: "done" } : m)),
    );
    setBusy(false);
  }

  function reset() {
    setMessages([]);
    setInput("");
    setBusy(false);
  }

  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-900" />
            <h1 className="text-sm font-semibold tracking-tight text-neutral-900">
              anvil demo chatbot
            </h1>
          </div>
          <button
            type="button"
            onClick={reset}
            className="text-xs font-medium text-neutral-600 hover:text-neutral-900"
          >
            {NEW_CHAT_BTN_LABEL}
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 py-6">
          {messages.length === 0 ? (
            <div className="mt-24 text-center text-sm text-neutral-400">
              start a conversation
            </div>
          ) : (
            messages.map((m) => <MessageBubble key={m.id} msg={m} />)
          )}
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 rounded-2xl border border-neutral-300 bg-white px-3 py-2 shadow-sm focus-within:border-neutral-500"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="message anvil..."
              className="flex-1 bg-transparent text-[15px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              disabled={busy}
              autoFocus
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-xl bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40"
            >
              send
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-neutral-400">
            this is a static demo. responses are canned, no llm is called.
          </p>
        </div>
      </div>
    </div>
  );
}
