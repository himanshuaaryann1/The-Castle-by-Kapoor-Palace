import Reveal from "../components/Reveal";

const STATS = [
  { value: "2", label: "Premium Wedding Venues" },
  { value: "Ambala", label: "Prime Local Destination" },
  { value: "Grand Parking", label: "Built for Large Celebrations" },
  { value: "AC Halls", label: "Comfort Throughout the Event" },
  { value: "In-House Catering", label: "A More Complete Experience" },
];

export default function WhyKapoorPalace() {
  return (
    <section className="relative overflow-hidden bg-charcoal px-5 py-24 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, #d9bd82 0, transparent 40%), radial-gradient(circle at 80% 60%, #d9bd82 0, transparent 45%)"
      }} />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-light">The Kapoor Palace Promise</p>
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">Why Kapoor Palace?</h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/60 sm:text-lg">
            A dependable, premium wedding brand built on grand spaces, genuine hospitality and a complete
            celebration experience across two Ambala destinations.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100} className="border-t border-charcoal-line pt-6 text-center">
              <p className="font-serif text-2xl text-gold-light sm:text-3xl">{stat.value}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.15em] text-ivory/55">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
