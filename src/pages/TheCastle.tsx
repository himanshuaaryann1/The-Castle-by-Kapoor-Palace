import { useState } from "react";
import { Link } from "react-router-dom";
import useScrollToHash from "../hooks/useScrollToHash";
import VenueHero from "../components/VenueHero";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import Locations from "../sections/Locations";
import { IMAGES, VENUES } from "../lib/content";
import { buildGenericWhatsAppUrl } from "../lib/whatsapp";

const FEATURES = [
  { title: "Grand Interiors", desc: "Ornate halls with chandeliers and rich detailing set the scene for a truly royal celebration.", img: IMAGES.castleInterior1 },
  { title: "AC Halls", desc: "Spacious, air-conditioned halls that keep guests comfortable through every event.", img: IMAGES.dining8 },
  { title: "Spacious Event Areas", desc: "Room to host large gatherings without feeling crowded.", img: IMAGES.castleInterior3 },
  { title: "Wedding Stage", desc: "A grand stage designed for ceremonies, receptions and unforgettable entrances.", img: IMAGES.mandap1 },
  { title: "Dining Arrangements", desc: "Elegant dining spaces designed for comfortable, memorable meals.", img: IMAGES.dining5 },
  { title: "Décor Possibilities", desc: "A flexible canvas for florals, lighting and thematic wedding décor.", img: IMAGES.mandap2 },
];

const GALLERY = [IMAGES.castleInterior1, IMAGES.castleInterior2, IMAGES.castleInterior3, IMAGES.castleInterior4, IMAGES.castleRoyalCourt, IMAGES.castleExterior];

export default function TheCastle() {
  useScrollToHash();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <main>
      <VenueHero
        image={IMAGES.castleHero}
        kicker="Flagship Venue • Ambala, Haryana"
        title="The Castle by Kapoor Palace"
        subtitle="A Grand Setting for Extraordinary Celebrations."
      />

      {/* About */}
      <section className="bg-ivory px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="kicker mb-4 text-xs text-gold-deep">About The Castle</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
              One of Ambala's Grandest Wedding Destinations
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/65 sm:text-lg">
              {VENUES.castle.blurb} Designed for weddings, receptions, engagements and grand family celebrations,
              The Castle brings together spacious halls, thoughtful hospitality and an atmosphere built for
              milestone moments.
            </p>
            <p className="mt-4 font-display text-xl italic text-gold-deep">{VENUES.castle.highlight}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Weddings", "Receptions", "Engagements", "Corporate & Social Events"].map((tag) => (
                <span key={tag} className="rounded-full border border-charcoal/15 px-4 py-2 text-xs uppercase tracking-[0.12em] text-charcoal/60">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150} className="overflow-hidden rounded-sm">
            <img src={IMAGES.castleRoyalCourt} alt="Royal styled hall at The Castle by Kapoor Palace" className="h-[420px] w-full object-cover sm:h-[520px]" />
          </Reveal>
        </div>
      </section>

      {/* Feature grid */}
      <section className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-4 text-xs text-gold-deep">The Castle Experience</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">Built for Grand Celebrations</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 100} className="group relative overflow-hidden rounded-sm bg-charcoal">
                <div className="relative h-64 w-full overflow-hidden">
                  <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover opacity-80 transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-lg text-ivory">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Parking */}
      <section id="parking" className="relative overflow-hidden bg-charcoal px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 overflow-hidden rounded-sm lg:order-1">
            <img src={IMAGES.parkingMain} alt="Spacious parking facility at The Castle by Kapoor Palace" className="h-[320px] w-full object-cover sm:h-[440px]" loading="lazy" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              <img src={IMAGES.parking2} alt="Guest parking area" className="h-24 w-full object-cover" loading="lazy" />
              <img src={IMAGES.parking3} alt="Aerial view of parking area" className="h-24 w-full object-cover" loading="lazy" />
              <img src={IMAGES.parking4} alt="Cars parked comfortably for a wedding event" className="h-24 w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={150} className="order-1 lg:order-2">
            <p className="kicker mb-4 text-xs text-gold-light">Guest Convenience</p>
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Parking Without the Stress</h2>
            <p className="mt-6 text-base leading-relaxed text-ivory/65 sm:text-lg">
              The Castle by Kapoor Palace is Ambala's largest palace, with one of the largest parking facilities
              in Ambala. Guests arrive with ease, without the frustration of searching for space — even during
              the largest of celebrations.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" /> Convenient, spacious guest arrival area</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" /> Designed to support large wedding gatherings</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" /> Easy access on and off the Ambala – Hisar Road</li>
            </ul>
            <Link
              to="/#enquiry"
              className="btn-gold mt-9 inline-block rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
            >
              Plan Your Visit
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Catering */}
      <section className="bg-ivory px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="overflow-hidden rounded-sm">
            <img src={IMAGES.food8} alt="In-house catering presentation at The Castle" className="h-[380px] w-full object-cover sm:h-[460px]" loading="lazy" />
          </Reveal>
          <Reveal delay={150}>
            <p className="kicker mb-4 text-xs text-gold-deep">Catering</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">A Complete Dining Experience</h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/65 sm:text-lg">
              The Castle offers in-house catering, allowing you to plan your entire celebration — venue and
              dining — with one dedicated team.
            </p>
            <a
              href={buildGenericWhatsAppUrl("Hello Kapoor Palace, I'd like to discuss catering at The Castle.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 inline-block rounded-full border border-gold-deep/60 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep transition-colors hover:bg-gold-deep hover:text-ivory"
            >
              Discuss Catering
            </a>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-charcoal px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-4 text-xs text-gold-light">Gallery</p>
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Inside The Castle</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {GALLERY.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 100} as="button" onClick={() => setLightbox(i)} className="group relative aspect-[4/5] overflow-hidden rounded-sm">
                <img src={src} alt="The Castle by Kapoor Palace gallery image" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </Reveal>
            ))}
          </div>
        </div>
        {lightbox !== null && (
          <Lightbox
            src={GALLERY[lightbox]}
            alt="The Castle by Kapoor Palace"
            onClose={() => setLightbox(null)}
            onPrev={() => setLightbox((i) => (i! - 1 + GALLERY.length) % GALLERY.length)}
            onNext={() => setLightbox((i) => (i! + 1) % GALLERY.length)}
          />
        )}
      </section>

      <Locations />

      {/* Booking CTA */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
        <img src={IMAGES.ceremony2} alt="Wedding ceremony at The Castle by Kapoor Palace" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Bring Your Celebration to The Castle</h2>
          <p className="mt-5 text-base text-ivory/75 sm:text-lg">Tell us your date and let's begin planning together.</p>
          <Link
            to="/#enquiry"
            className="btn-gold mt-9 inline-block rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
          >
            Check Availability
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
