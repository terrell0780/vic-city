import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { shop } from "../data/shop";

export default function Location() {
  return (
    <section id="location" className="bg-zinc-900 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Find Us</p>
          <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">On Johnson Street</h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Vic City Barbers Google Map"
              src={shop.mapsEmbedUrl}
              className="h-[420px] w-full grayscale-[0.2]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-zinc-950/50 p-5">
              <MapPin className="mt-0.5 shrink-0 text-amber-400" size={20} />
              <div>
                <p className="font-bold text-white">Address</p>
                <p className="text-sm text-zinc-400">{shop.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-zinc-950/50 p-5">
              <Phone className="mt-0.5 shrink-0 text-amber-400" size={20} />
              <div>
                <p className="font-bold text-white">Phone</p>
                <a href={`tel:${shop.phoneHref}`} className="text-sm text-zinc-400 hover:text-amber-400">
                  {shop.phone}
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950/50 p-5">
              <div className="mb-3 flex items-center gap-3">
                <Clock className="text-amber-400" size={20} />
                <p className="font-bold text-white">Hours</p>
              </div>
              <ul className="space-y-1.5 text-sm">
                {shop.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-zinc-400">
                    <span>{h.day}</span>
                    <span className={h.time === "Closed" ? "text-zinc-600" : "text-zinc-300"}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={shop.mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-zinc-900 hover:bg-amber-300 transition-colors"
            >
              <Navigation size={16} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
