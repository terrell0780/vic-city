import { Scissors, AtSign, Phone, MapPin } from "lucide-react";
import { shop } from "../data/shop";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-zinc-900">
              <Scissors size={18} />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-white">
              VIC CITY <span className="text-amber-400">BARBERS</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-amber-400" /> {shop.address}
            </span>
            <a href={`tel:${shop.phoneHref}`} className="flex items-center gap-1.5 hover:text-amber-400">
              <Phone size={14} className="text-amber-400" /> {shop.phone}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-300 hover:border-amber-400 hover:text-amber-400 transition-colors"
            >
              <AtSign size={16} />
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} Vic City Barbers · Johnson Street, Victoria BC · Site soundtrack supports local
          Victoria hip hop artists Mr. Esq, Mr. Milz &amp; Benny Brix.
        </p>
      </div>
    </footer>
  );
}
