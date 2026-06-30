import { useEffect, useState } from "react";
import { Menu, X, Scissors, Phone } from "lucide-react";
import { shop } from "../data/shop";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled ? "bg-zinc-950/95 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-zinc-900">
            <Scissors size={18} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white">
            VIC CITY <span className="text-amber-400">BARBERS</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-zinc-200 hover:text-amber-400 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={`tel:${shop.phoneHref}`}
          className="hidden items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-amber-300 transition-colors md:flex"
        >
          <Phone size={15} /> {shop.phone}
        </a>

        <button onClick={() => setOpen((o) => !o)} className="text-white md:hidden" aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="space-y-1 bg-zinc-950/98 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${shop.phoneHref}`}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-amber-400 px-4 py-2.5 text-sm font-semibold text-zinc-900"
          >
            <Phone size={15} /> {shop.phone}
          </a>
        </div>
      )}
    </header>
  );
}
