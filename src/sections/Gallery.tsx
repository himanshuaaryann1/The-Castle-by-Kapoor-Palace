import { useState } from "react";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "../lib/content";

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <section id="gallery" className="bg-charcoal px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-light">Gallery</p>
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">A Glimpse Into Kapoor Palace</h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/55 sm:text-lg">
            Curated visuals across both venues — later to be replaced with real celebrations from The Castle and
            Golden Bliss.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors sm:text-xs ${
                active === cat
                  ? "border-gold-light bg-gold-light/10 text-gold-light"
                  : "border-ivory/15 text-ivory/55 hover:border-gold-light/50 hover:text-gold-light"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 sm:gap-5 lg:columns-4">
          {filtered.map((item, i) => (
            <button
              key={item.src + i}
              onClick={() => setLightboxIndex(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-sm sm:mb-5"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="p-4 text-[10px] uppercase tracking-[0.2em] text-gold-light">{item.category}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          src={filtered[lightboxIndex].src}
          alt={filtered[lightboxIndex].alt}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((idx) => (idx! - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((idx) => (idx! + 1) % filtered.length)}
        />
      )}
    </section>
  );
}
