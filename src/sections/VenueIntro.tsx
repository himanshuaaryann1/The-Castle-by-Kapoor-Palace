import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { IMAGES, VENUES } from "../lib/content";

export default function VenueIntro() {
  return (
    <section id="venues" className="bg-ivory px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Kapoor Palace</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
            Two Venues. One Grand Wedding Experience.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/60 sm:text-lg">
            Kapoor Palace brings two premium wedding destinations to Ambala, Haryana — each designed with
            grandeur, comfort and hospitality in mind, and each carrying the same promise of an exceptional
            celebration.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* The Castle */}
          <Reveal className="group relative overflow-hidden rounded-sm">
            <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px]">
              <img
                src={IMAGES.castleCard}
                alt="The Castle by Kapoor Palace exterior"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
              <p className="kicker text-xs text-gold-light">Flagship Venue</p>
              <h3 className="mt-3 font-serif text-2xl text-ivory sm:text-3xl">{VENUES.castle.name}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
                {VENUES.castle.blurb}
              </p>
              <p className="mt-3 max-w-md text-sm font-medium text-gold-light">{VENUES.castle.highlight}</p>
              <Link
                to={VENUES.castle.path}
                className="btn-gold mt-7 inline-block rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-deep via-gold to-gold-light px-7 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-charcoal shadow-md transition-transform hover:scale-[1.03]"
              >
                Explore Venue
              </Link>
            </div>
          </Reveal>

          {/* Golden Bliss */}
          <Reveal delay={150} className="group relative overflow-hidden rounded-sm">
            <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px]">
              <img
                src={IMAGES.goldenInterior1}
                alt="Elegant interior of Golden Bliss by Kapoor Palace"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
              <p className="kicker text-xs text-gold-light">Second Address</p>
              <h3 className="mt-3 font-serif text-2xl text-ivory sm:text-3xl">{VENUES.goldenBliss.name}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
                {VENUES.goldenBliss.blurb}
              </p>
              <p className="mt-3 max-w-md text-sm font-medium text-gold-light">{VENUES.goldenBliss.highlight}</p>
              <Link
                to={VENUES.goldenBliss.path}
                className="btn-gold mt-7 inline-block rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-deep via-gold to-gold-light px-7 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-charcoal shadow-md transition-transform hover:scale-[1.03]"
              >
                Explore Golden Bliss
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
