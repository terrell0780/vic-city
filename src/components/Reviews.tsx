import { Star, ExternalLink } from "lucide-react";
import { shop, reviews } from "../data/shop";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Google Reviews</p>
          <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">What Victoria Says</h2>

          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/70 px-6 py-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              alt="Google"
              className="h-8 w-8"
            />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black text-white">{shop.rating}</span>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.round(shop.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-600"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-zinc-400">Based on {shop.reviewCount} Google reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div key={r.name} className="flex flex-col rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-600"} />
                ))}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-sm font-semibold text-white">{r.name}</span>
                <span className="text-xs text-zinc-500">{r.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={shop.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-zinc-900 hover:bg-amber-300 transition-colors"
          >
            Read &amp; leave a review on Google <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
