import { Link } from "react-router-dom";

interface VenueHeroProps {
  image: string;
  kicker: string;
  title: string;
  subtitle: string;
}

export default function VenueHero({ image, kicker, title, subtitle }: VenueHeroProps) {
  return (
    <section className="relative flex h-[85vh] min-h-[560px] w-full items-end overflow-hidden bg-charcoal">
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8">
        <p className="reveal reveal-visible kicker mb-5 flex items-center gap-3 text-xs text-gold-light">
          <span className="h-px w-10 bg-gold-light" />
          {kicker}
        </p>
        <h1 className="reveal reveal-visible max-w-3xl font-serif text-4xl leading-[1.1] text-ivory sm:text-6xl">
          {title}
        </h1>
        <p className="reveal reveal-visible mt-6 max-w-xl font-display text-xl italic text-ivory/85 sm:text-2xl" style={{ transitionDelay: "150ms" }}>
          {subtitle}
        </p>
        <div className="reveal reveal-visible mt-9 flex flex-wrap gap-4" style={{ transitionDelay: "300ms" }}>
          <Link
            to="/#enquiry"
            className="btn-gold rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
          >
            Check Availability
          </Link>
          <Link
            to="/"
            className="rounded-full border border-ivory/40 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
          >
            Back to Kapoor Palace
          </Link>
        </div>
      </div>
    </section>
  );
}
