import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Scissors } from "lucide-react";
import { shop, services } from "../data/shop";

type Message = { id: number; from: "bot" | "user"; text: string };

const quickReplies = ["Hours today?", "Where are you located?", "Prices?", "Book an appointment", "What's playing?"];

function buildAnswer(input: string): string {
  const q = input.toLowerCase();

  if (/(hour|open|close|time)/.test(q)) {
    return `We're open Mon–Fri 10am–6pm and Sat 9am–5pm, closed Sundays. Right now you can call us at ${shop.phone} to confirm or just walk in!`;
  }
  if (/(where|location|address|find|johnson)/.test(q)) {
    return `Vic City Barbers is at ${shop.address} — right on Johnson Street in downtown Victoria. Tap the map below or hit "Directions" to get routed in.`;
  }
  if (/(price|cost|how much|\$)/.test(q)) {
    return `Here's the rundown:\n${services.map((s) => `• ${s.name} – ${s.price}`).join("\n")}`;
  }
  if (/(book|appointment|reserve|cut.*today|walk[- ]?in)/.test(q)) {
    return `We take walk-ins daily, but to guarantee your spot just call or text ${shop.phone}. Want me to pull up directions instead?`;
  }
  if (/(music|playing|song|esq|milz|brix|hip hop|playlist)/.test(q)) {
    return `That's Vic City Radio in the bottom-left player — we run a rotation of local Victoria, BC hip hop: Mr. Esq, Mr. Milz, and Benny Brix. Hit play and let it ride while you wait.`;
  }
  if (/(review|rating|star)/.test(q)) {
    return `We're rated ${shop.rating}★ from ${shop.reviewCount}+ reviews on Google. Check the Reviews section for the latest, or leave us one after your cut!`;
  }
  if (/(park|parking)/.test(q)) {
    return `There's metered street parking right along Johnson St, plus the Johnson Street parkade is a 2 minute walk away.`;
  }
  if (/(service|offer|cut|fade|beard|shave|kid)/.test(q)) {
    return `We do it all: classic cuts, skin fades, beard trims, hot towel shaves, and kids cuts. Check the Services section for full pricing.`;
  }
  if (/(phone|call|number|contact)/.test(q)) {
    return `You can reach the shop at ${shop.phone}.`;
  }
  if (/(hi|hello|hey|sup|yo)/.test(q)) {
    return `Yo, welcome to Vic City Barbers! Ask me about hours, prices, booking, parking, or what's bumping on the speakers right now.`;
  }
  if (/(thank|thanks|appreciate)/.test(q)) {
    return `Anytime! See you on Johnson Street. 💈`;
  }
  return `Good question! For anything specific I can't cover, give the shop a call at ${shop.phone}. Otherwise ask me about hours, prices, location, parking, or booking.`;
}

let idCounter = 1;

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: idCounter++,
      from: "bot",
      text: "Welcome to Vic City Barbers! I'm the shop's virtual assistant — ask me about hours, pricing, booking, or directions to Johnson Street.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { id: idCounter++, from: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: idCounter++, from: "bot", text: buildAnswer(trimmed) }]);
      setTyping(false);
    }, 550 + Math.random() * 400);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-20 right-4 z-50 flex h-[28rem] w-[20rem] sm:w-96 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 animate-[fadeIn_0.2s_ease-out]">
          <div className="flex items-center justify-between bg-zinc-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-zinc-900">
                <Scissors size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Vic City Assistant</p>
                <p className="text-[11px] text-emerald-400">● Online now</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-zinc-300 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-zinc-50 px-3 py-3">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm shadow-sm ${
                    m.from === "user"
                      ? "rounded-br-sm bg-amber-400 text-zinc-900"
                      : "rounded-bl-sm bg-white text-zinc-700 ring-1 ring-zinc-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-3 py-2.5 shadow-sm ring-1 ring-zinc-100">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-zinc-100 bg-white px-3 py-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] text-zinc-600 hover:border-amber-400 hover:text-amber-600 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-zinc-100 bg-white px-3 py-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about hours, prices, booking..."
              className="flex-1 rounded-full border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-zinc-900 shadow-2xl ring-4 ring-amber-400/20 hover:bg-amber-300 hover:scale-105 transition-all"
        aria-label="Toggle chat assistant"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </>
  );
}
