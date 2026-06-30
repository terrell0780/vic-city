import { galleryImages } from "../data/shop";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-zinc-900 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Inside The Shop</p>
            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">Photo Gallery</h2>
            <p className="mt-3 max-w-lg text-zinc-400">
              Straight from our Google Business profile — see the shop before you walk in.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <a
              key={img.src}
              href={img.src}
              target="_blank"
              rel="noreferrer"
              className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110 lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                {img.alt}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
