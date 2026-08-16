import Reveal from "../components/Reveal";
import { BRAND, IMAGES } from "../lib/content";

const POSTS = [
  IMAGES.ceremony2,
  IMAGES.mandap1,
  IMAGES.food8,
  IMAGES.celebration3,
  IMAGES.castleRoyalCourt,
  IMAGES.celebration4,
  IMAGES.dining3,
  IMAGES.ceremony4,
];

export default function Instagram() {
  return (
    <section className="bg-ivory px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">@ {BRAND.instagramHandle.replace("@", "")}</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">Follow the Celebrations</h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/60 sm:text-lg">
            See the latest weddings, décor and celebrations at Kapoor Palace.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {POSTS.map((src, i) => (
            <a
              key={src + i}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <img
                src={src}
                alt="Kapoor Palace Instagram celebration post"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/50">
                <svg viewBox="0 0 24 24" className="h-7 w-7 fill-ivory opacity-0 transition-opacity group-hover:opacity-100">
                  <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 0 1 1.77 1.15 4.9 4.9 0 0 1 1.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 0 1 1.15-1.77A4.9 4.9 0 0 1 5.6 1.8c.46-.16 1.26-.35 2.43-.4C9.3 1.34 9.68 1.33 12 1.33Zm0 4.3a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 10.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4Zm6.76-10.96a1.52 1.52 0 1 1-3.04 0 1.52 1.52 0 0 1 3.04 0Z" />
                </svg>
              </div>
            </a>
          ))}
        </Reveal>

        <Reveal delay={200} className="mt-10 text-center">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-block rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-md transition-transform hover:scale-[1.03]"
          >
            Follow on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
