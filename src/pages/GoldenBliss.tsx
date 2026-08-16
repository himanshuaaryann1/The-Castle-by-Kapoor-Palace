import { useState } from "react";
import { Link } from "react-router-dom";
import useScrollToHash from "../hooks/useScrollToHash";
import VenueHero from "../components/VenueHero";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import Locations from "../sections/Locations";
import { IMAGES, VENUES } from "../lib/content";
import { buildGenericWhatsAppUrl } from "../lib/whatsapp";

const FACILITIES = [
  { title: "Elegant AC Halls", desc: "Comfortable, beautifully finished halls suited for weddings and family celebrations.", img: IMAGES.goldenInterior1 },
  { title: "Wedding Setups", desc: "Tasteful décor possibilities for ceremonies, receptions and engagements.", img: IMAGES.mandap2 },
  { title: "In-House Catering", desc: "Coordinate your wedding dining directly with the Kapoor Palace team.", img: IMAGES.food7 },
  { title: "Guest Parking & Access", desc: "Convenient arrival for guests, designed with large celebrations in mind.", img: IMAGES.parking3 },
];

const GALLERY = [IMAGES.goldenInterior1, IMAGES.goldenExterior, IMAGES.goldenInterior2, IMAGES.goldenInterior3, IMAGES.dining2, IMAGES.dining4];

export default function GoldenBliss() {
  useScrollToHash();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <main>
      <VenueHero
        image={IMAGES.goldenHero}
        kicker="A Kapoor Palace Destination • Ambala, Haryana"
        title="Golden Bliss by Kapoor Palace"
        subtitle="An Elegant Setting for Celebrations That Matter."
      />

      {/* About */}
      <section className="bg-ivory px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal delay={100} className="order-2 overflow-hidden rounded-sm lg:order-1">
            <img src={IMAGES.goldenInterior2} alt="Elegant interior at Golden Bliss by Kapoor Palace" className="h-[420px] w-full object-cover sm:h-[520px]" />
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <p className="kicker mb-4 text-xs text-gold-deep">About Golden Bliss</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
              A Warm, Elegant Address for Kapoor Palace Weddings
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/65 sm:text-lg">
              {VENUES.goldenBliss.blurb} Golden Bliss carries the same Kapoor Palace commitment to hospitality
              and celebration, with its own distinct, intimate charm — ideal for weddings, receptions and
              family gatherings.
            </p>
            <p className="mt-4 font-display text-xl italic text-gold-deep">{VENUES.goldenBliss.highlight}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Weddings", "Receptions", "Engagements", "Family Celebrations"].map((tag) => (
                <span key={tag} className="rounded-full border border-charcoal/15 px-4 py-2 text-xs uppercase tracking-[0.12em] text-charcoal/60">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-charcoal px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-4 text-xs text-gold-light">Facilities</p>
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Everything for a Beautiful Celebration</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 100} className="group relative overflow-hidden rounded-sm">
                <div className="relative h-72 w-full overflow-hidden">
                  <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover opacity-85 transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/10" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-serif text-lg text-ivory">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Experience */}
      <section className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="kicker mb-4 text-xs text-gold-deep">Wedding Experience</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">Every Detail, Thoughtfully Hosted</h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/65 sm:text-lg">
              From arrival to farewell, Golden Bliss offers attentive hospitality — spacious halls, graceful
              décor and a team focused on making your celebration smooth and memorable.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {["Ceremonies", "Receptions", "Family Events"].map((item) => (
                <div key={item} className="border-t border-charcoal/15 pt-4">
                  <p className="font-serif text-lg text-charcoal">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <img src={IMAGES.ceremony3} alt="Wedding ceremony décor at Golden Bliss" className="h-64 w-full rounded-sm object-cover" loading="lazy" />
            <img src={IMAGES.celebration6} alt="Celebration atmosphere at Golden Bliss" className="mt-8 h-64 w-full rounded-sm object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Catering */}
      <section className="bg-ivory px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="kicker mb-4 text-xs text-gold-deep">Catering</p>
            <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl">Dining, Handled with Care</h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/65 sm:text-lg">
              Golden Bliss offers in-house catering as part of the Kapoor Palace experience, so your wedding
              dining can be planned directly with our team.
            </p>
            <a
              href={buildGenericWhatsAppUrl("Hello Kapoor Palace, I'd like to discuss catering at Golden Bliss.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 inline-block rounded-full border border-gold-deep/60 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep transition-colors hover:bg-gold-deep hover:text-ivory"
            >
              Discuss Catering
            </a>
          </Reveal>
          <Reveal delay={150} className="overflow-hidden rounded-sm">
            <img src={IMAGES.food3} alt="Catering presentation at Golden Bliss" className="h-[380px] w-full object-cover sm:h-[440px]" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-charcoal px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-4 text-xs text-gold-light">Gallery</p>
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Inside Golden Bliss</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {GALLERY.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 100} as="button" onClick={() => setLightbox(i)} className="group relative aspect-[4/5] overflow-hidden rounded-sm">
                <img src={src} alt="Golden Bliss by Kapoor Palace gallery image" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </Reveal>
            ))}
          </div>
        </div>
        {lightbox !== null && (
          <Lightbox
            src={GALLERY[lightbox]}
            alt="Golden Bliss by Kapoor Palace"
            onClose={() => setLightbox(null)}
            onPrev={() => setLightbox((i) => (i! - 1 + GALLERY.length) % GALLERY.length)}
            onNext={() => setLightbox((i) => (i! + 1) % GALLERY.length)}
          />
        )}
      </section>

      <Locations />

      {/* Booking CTA */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
        <img src={IMAGES.celebration3} alt="Celebration at Golden Bliss by Kapoor Palace" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">Bring Your Celebration to Golden Bliss</h2>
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
