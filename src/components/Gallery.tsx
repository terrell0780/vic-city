import { Camera, ExternalLink, Star, MessageSquare } from "lucide-react";
import { shop, reviews } from "../data/shop";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-zinc-900 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Photos &amp; Reviews</p>
            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">The Shop</h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              920 Johnson Street, Victoria BC — home of the sharpest fades in the city.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950 px-4 py-2">
              <Star className="fill-amber-400 text-amber-400" size={16} />
              <span className="text-sm font-bold text-white">{shop.rating}</span>
              <span className="text-xs text-zinc-400">({shop.reviewCount} Google reviews)</span>
            </div>
            <a
              href={shop.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-amber-300 transition-colors"
            >
              <ExternalLink size={14} /> View on Google
            </a>
          </div>
        </div>

        {/* Main storefront photo (first photo from Google Maps listing) */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          <a
            href={shop.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative block"
          >
            <img
              src="https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=JXOF7uDAQ3-yILsD4WfGXQ&cb_client=maps_sv.tactile&w=1600&h=900&pitch=1.6058199999999943&yaw=355.79932"
              alt="Vic City Barbers storefront, 920 Johnson Street, Victoria BC"
              className="h-[520px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-7">
              <div className="text-white">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                  <Camera size={12} /> Main Photo · Google Street View
                </p>
                <h3 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
                  Vic City Barbers
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  920 Johnson Street · Victoria, BC · {shop.phone}
                </p>
              </div>
              <div className="hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur sm:flex">
                Open in Google Maps <ExternalLink size={14} />
              </div>
            </div>
          </a>
        </div>

        {/* Reviews row (no map) */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-950 p-6">
          <div className="flex items-center gap-2">
            <MessageSquare className="text-amber-400" size={18} />
            <p className="text-sm font-bold uppercase tracking-wider text-white">
              What customers say on Google
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r) => (
              <div key={r.name} className="rounded-xl border border-white/5 bg-zinc-900/60 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-white">{r.name}</p>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-700"}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-xs text-zinc-500">{r.time}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">&ldquo;{r.text}&rdquo;</p>
              </div>
            ))}
          </div>
          <a
            href={shop.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300"
          >
            Read all {shop.reviewCount} reviews on Google <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
