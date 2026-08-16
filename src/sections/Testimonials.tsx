import Reveal from "../components/Reveal";

const PLACEHOLDERS = [
  {
    quote:
      "This is a placeholder testimonial for the demo. Real feedback from Kapoor Palace families will be added here.",
    name: "Guest Name",
    event: "Wedding at The Castle",
  },
  {
    quote:
      "This is a placeholder testimonial for the demo. Real feedback from Kapoor Palace families will be added here.",
    name: "Guest Name",
    event: "Reception at Golden Bliss",
  },
  {
    quote:
      "This is a placeholder testimonial for the demo. Real feedback from Kapoor Palace families will be added here.",
    name: "Guest Name",
    event: "Engagement at The Castle",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Kind Words</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">Voices of Kapoor Palace</h2>
          <p className="mt-5 text-sm uppercase tracking-[0.2em] text-charcoal/40">
            Demo Placeholder — Real Reviews Coming Soon
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {PLACEHOLDERS.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 120}
              className="rounded-sm border border-charcoal/10 bg-ivory p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
            >
              <div className="mb-4 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <svg key={idx} viewBox="0 0 20 20" className="h-4 w-4 fill-gold">
                    <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.79L10 14.9l-5.21 2.61 1-5.79-4.21-4.1 5.82-.85L10 1.5Z" />
                  </svg>
                ))}
              </div>
              <p className="font-display text-lg italic leading-relaxed text-charcoal/75">"{t.quote}"</p>
              <div className="mt-6 border-t border-charcoal/10 pt-4">
                <p className="font-serif text-base text-charcoal">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.15em] text-charcoal/45">{t.event}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-12 text-center">
          <a
            href="https://www.google.com/search?q=Kapoor+Palace+Ambala+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm uppercase tracking-[0.18em] text-gold-deep underline decoration-gold-deep/40 underline-offset-4 hover:text-gold"
          >
            Read More on Google Reviews →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
