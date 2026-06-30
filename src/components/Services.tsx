import { Scissors, Clock } from "lucide-react";
import { services, shop } from "../data/shop";

export default function Services() {
  return (
    <section id="services" className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">What We Do</p>
          <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">Services &amp; Pricing</h2>
          <p className="mt-4 text-zinc-400">
            Walk-ins welcome on Johnson Street, or call {shop.phone} to lock in your spot.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className="group rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-amber-400/40 hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-900 transition-colors">
                  <Scissors size={18} />
                </span>
                <span className="text-2xl font-black text-amber-400">{s.price}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{s.name}</h3>
              <p className="mt-1.5 text-sm text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-900 to-zinc-900/50 p-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3 text-white">
            <Clock className="text-amber-400" size={22} />
            <div>
              <p className="font-bold">Open today</p>
              <p className="text-sm text-zinc-400">Mon–Fri 10–6 · Sat 9–5 · Sun Closed</p>
            </div>
          </div>
          <a
            href={`tel:${shop.phoneHref}`}
            className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-900 hover:bg-amber-300 transition-colors"
          >
            Call {shop.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
