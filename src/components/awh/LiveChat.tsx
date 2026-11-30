import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import {
  startVisitorChat,
  getVisitorMessages,
  sendVisitorMessage,
} from "@/lib/visitorChat.functions";

const SESSION_KEY = "awh_chat_session_id";
const TOKEN_KEY = "awh_chat_session_token";
const VISITOR_KEY = "awh_chat_visitor";

type Visitor = { name: string; email: string; phone: string };
type Msg = {
  id: string;
  sender: string;
  staff_name?: string | null;
  message: string;
  created_at: string;
};

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const startChat = useServerFn(startVisitorChat);
  const fetchMessages = useServerFn(getVisitorMessages);
  const postMessage = useServerFn(sendVisitorMessage);

  // "Chat with us" buttons across the website dispatch this event
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("awh:open-chat", openChat);
    return () => window.removeEventListener("awh:open-chat", openChat);
  }, []);

  // Restore visitor + session from localStorage
  useEffect(() => {
    try {
      const v = localStorage.getItem(VISITOR_KEY);
      const s = localStorage.getItem(SESSION_KEY);
      const t = localStorage.getItem(TOKEN_KEY);
      if (v) setVisitor(JSON.parse(v));
      if (s) setSessionId(s);
      if (t) setToken(t);
    } catch {
      /* storage unavailable (private mode); start a fresh chat */
    }
  }, []);

  // Poll for messages while a session exists (visitors are not signed in,
  // so the conversation is fetched through a token-authorised server endpoint)
  useEffect(() => {
    if (!sessionId || !token) return;
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetchMessages({ data: { sessionId, token } });
        if (!cancelled) setMessages(res.messages as Msg[]);
      } catch {
        /* session no longer valid */
      }
    };
    load();
    const poll = setInterval(load, 3000);

    return () => {
      cancelled = true;
      clearInterval(poll);
    };
  }, [sessionId, token, fetchMessages]);

  useEffect(() => {
    if (open && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [open, messages.length]);

  const submitVisitor = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v: Visitor = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
    };
    setStarting(true);
    setStartError(null);
    try {
      const res = await startChat({ data: v });
      localStorage.setItem(VISITOR_KEY, JSON.stringify(v));
      localStorage.setItem(SESSION_KEY, res.sessionId);
      localStorage.setItem(TOKEN_KEY, res.token);
      setVisitor(v);
      setSessionId(res.sessionId);
      setToken(res.token);
    } catch {
      setStartError("We couldn't start the chat. Check your details and try again.");
    } finally {
      setStarting(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !sessionId || !token) return;
    setDraft("");
    try {
      await postMessage({ data: { sessionId, token, message: text } });
      const res = await fetchMessages({ data: { sessionId, token } });
      setMessages(res.messages as Msg[]);
    } catch {
      /* ignore */
    }
  };

  const inputCls =
    "w-full rounded-xl border-[1.5px] border-navy/15 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/45 focus:border-navy focus:outline-none focus:ring-[3px] focus:ring-navy/15";

  return (
    <div className="fixed bottom-[84px] right-4 z-40 font-sans sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[min(480px,calc(100vh-180px))] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-[22px] border border-navy/15 bg-white shadow-[0_30px_60px_-30px_rgba(10,39,69,0.6)]"
          >
            <div className="flex items-center justify-between border-t-4 border-brand-red bg-navy px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <span className="relative flex size-9 items-center justify-center rounded-full bg-brand-red">
                  <MessageCircle className="size-4" />
                  <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-navy bg-emerald-400" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-[15px] font-bold">Talk to a consultant</p>
                  <p className="text-xs text-white/75">We usually reply in a few minutes</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>

            {!visitor || !sessionId ? (
              <div className="flex-1 overflow-y-auto p-4">
                <p className="mb-3 text-sm leading-relaxed text-navy/75">
                  A publishing consultant will join shortly. Leave your details so we can follow up
                  if you step away.
                </p>
                <form onSubmit={submitVisitor} className="space-y-2.5">
                  <input
                    name="name"
                    required
                    placeholder="Name"
                    autoComplete="name"
                    className={inputCls}
                  />
                  <input
                    name="email"
                    required
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    className={inputCls}
                  />
                  <input
                    name="phone"
                    required
                    placeholder="Phone"
                    autoComplete="tel"
                    className={inputCls}
                  />
                  <button
                    type="submit"
                    disabled={starting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-navy py-3 text-sm font-semibold text-white transition hover:bg-brand-red disabled:opacity-60"
                  >
                    <Send className="size-4" /> {starting ? "Starting…" : "Start chat"}
                  </button>
                  {startError && (
                    <p className="rounded-xl bg-brand-red/10 px-3 py-2 text-xs text-brand-red">
                      {startError}
                    </p>
                  )}
                  <p className="text-center text-[11px] text-navy/55">
                    100% confidential. No spam.
                  </p>
                </form>
              </div>
            ) : (
              <>
                <div
                  ref={scrollRef}
                  className="flex-1 space-y-3 overflow-y-auto bg-navy/[0.04] p-3"
                >
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.sender === "visitor" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm ${
                          m.sender === "visitor"
                            ? "rounded-br-md bg-navy text-white"
                            : "rounded-bl-md bg-white text-navy shadow-sm ring-1 ring-navy/10"
                        }`}
                      >
                        {m.message}
                      </div>
                      <span className="mt-1 text-[10px] text-navy/50">
                        {fmtTime(m.created_at)}
                        {m.sender === "staff" && m.staff_name ? ` · ${m.staff_name}` : ""}
                      </span>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={sendMessage}
                  className="flex items-center gap-2 border-t border-navy/10 bg-white p-2.5"
                >
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message…"
                    aria-label="Message"
                    className={inputCls}
                  />
                  <button
                    type="submit"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-white transition hover:bg-brand-red-dark"
                    aria-label="Send"
                  >
                    <Send className="size-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close live chat" : "Open live chat"}
        className="ml-auto flex size-14 items-center justify-center rounded-full border-4 border-white bg-brand-red text-white shadow-[0_16px_30px_-12px_rgba(163,22,29,0.7)]"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </motion.button>
    </div>
  );
}
