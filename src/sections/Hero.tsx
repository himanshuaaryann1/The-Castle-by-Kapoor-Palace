import { Link } from "react-router-dom";
import { IMAGES } from "../lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-charcoal">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={IMAGES.heroVideo}
        poster={IMAGES.heroPoster}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-28">
        <p className="reveal reveal-visible kicker mb-5 flex items-center gap-3 text-xs text-gold-light">
          <span className="h-px w-10 bg-gold-light" />
          A Grand Wedding Destination in Ambala
        </p>

        <h1 className="reveal reveal-visible max-w-4xl font-serif text-4xl leading-[1.08] text-ivory sm:text-6xl md:text-7xl">
          The Castle <span className="text-gradient-gold">by Kapoor Palace</span>
        </h1>

        <p className="reveal reveal-visible mt-6 max-w-xl font-display text-xl italic text-ivory/85 sm:text-2xl" style={{ transitionDelay: "150ms" }}>
          Where grand celebrations become unforgettable memories.
        </p>

        <div className="reveal reveal-visible mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" style={{ transitionDelay: "300ms" }}>
          <Link
            to="/#enquiry"
            className="btn-gold rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-center text-[13px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
          >
            Plan Your Wedding
          </Link>
          <Link
            to="/#venues"
            className="rounded-full border border-ivory/40 px-8 py-4 text-center text-[13px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
          >
            Explore Our Venues
          </Link>
        </div>

        <div className="reveal reveal-visible mt-12 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-ivory/60" style={{ transitionDelay: "450ms" }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-gold-light">
            <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 6.19 11.2 7.03 11.98a.66.66 0 0 0 .94 0c.84-.78 7.03-6.73 7.03-11.98C19.5 5.36 16.14 2 12 2Zm0 10.25a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z" />
          </svg>
          Ambala, Haryana
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/50">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold-light to-transparent" />
      </div>
    </section>
  );
}
