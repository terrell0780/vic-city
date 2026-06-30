import { MapPin, Star, Phone, Calendar } from "lucide-react";
import { shop } from "../data/shop";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950">
      <img
        src="https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=JXOF7uDAQ3-yILsD4WfGXQ&cb_client=maps_sv.tactile&w=900&h=600&pitch=1.6058199999999943&yaw=355.79932"
        alt="Vic City Barbers storefront on Johnson Street, Victoria BC"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-24 pb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
          <MapPin size={13} /> 920 Johnson St, Victoria BC
        </div>

        <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Sharp Cuts. <span className="text-amber-400">Real Culture.</span> Johnson Street.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-zinc-300">
          Vic City Barbers is downtown Victoria's go-to barbershop — fades, beard work, and hot towel
          shaves in a shop that runs on local hip hop and good conversation.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={15}
                className={i < Math.round(shop.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-500"}
              />
            ))}
            <span className="ml-1 text-sm font-semibold text-white">{shop.rating}</span>
            <span className="text-sm text-zinc-300">({shop.reviewCount} Google reviews)</span>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href={`tel:${shop.phoneHref}`}
            className="flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-zinc-900 shadow-lg shadow-amber-400/20 hover:bg-amber-300 transition-colors"
          >
            <Phone size={17} /> Call to Book
          </a>
          <a
            href="#services"
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/15 transition-colors"
          >
            <Calendar size={17} /> View Services
          </a>
        </div>
      </div>
    </section>
  );
}
