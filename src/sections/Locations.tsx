import Reveal from "../components/Reveal";
import { BRAND, VENUES } from "../lib/content";

function VenueLocationCard({ venue, delay }: { venue: typeof VENUES.castle; delay: number }) {
  return (
    <Reveal delay={delay} className="overflow-hidden rounded-sm border border-charcoal/10 bg-ivory">
      <div className="h-64 w-full">
        <iframe
          title={`Map to ${venue.name}`}
          src={venue.mapsEmbed}
          className="h-full w-full grayscale-[15%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="p-7 sm:p-8">
        <h3 className="font-serif text-2xl text-charcoal">{venue.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/60">{venue.address}</p>
        <p className="mt-4 flex items-center gap-2 text-sm text-charcoal/70">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-gold-deep">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" />
          </svg>
          <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-gold-deep">
            {BRAND.phoneDisplay}
          </a>
        </p>
        <a
          href={venue.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-6 inline-block rounded-full border border-gold-deep/60 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep transition-colors hover:bg-gold-deep hover:text-ivory"
        >
          Get Directions
        </a>
      </div>
    </Reveal>
  );
}

export default function Locations() {
  return (
    <section id="location" className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Location</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">Find Your Kapoor Palace</h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/60 sm:text-lg">
            Both venues are located in Ambala, Haryana, within a few kilometres of one another.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <VenueLocationCard venue={VENUES.castle} delay={0} />
          <VenueLocationCard venue={VENUES.goldenBliss} delay={150} />
        </div>
      </div>
    </section>
  );
}
