import { Sparkles, Headphones, Users } from "lucide-react";

const points = [
  {
    icon: Sparkles,
    title: "Local Since Day One",
    desc: "A true Johnson Street fixture — chairs always full, walls always loud with local art.",
  },
  {
    icon: Headphones,
    title: "Victoria Hip Hop Vibes",
    desc: "We run our own in-shop station spinning Mr. Esq, Mr. Milz & Benny Brix on repeat.",
  },
  {
    icon: Users,
    title: "Barbers Who Listen",
    desc: "No rushed cuts. We talk it through and dial in exactly the look you came for.",
  },
];

export default function About() {
  return (
    <section className="bg-zinc-900 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Our Story</p>
            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">More Than a Barbershop</h2>
            <p className="mt-5 text-zinc-400 leading-relaxed">
              Tucked into 920 Johnson St, Vic City Barbers built its name on sharp fades, straight-razor
              shaves, and an atmosphere that feels like home. Bright green walls, local art on every
              surface, and a soundtrack stacked with homegrown Victoria, BC hip hop — this shop is a
              community spot first, barbershop second.
            </p>

            <div className="mt-8 space-y-5">
              {points.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                    <p.icon size={20} />
                  </span>
                  <div>
                    <p className="font-bold text-white">{p.title}</p>
                    <p className="text-sm text-zinc-400">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
