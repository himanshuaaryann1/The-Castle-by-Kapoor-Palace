import { buildGenericWhatsAppUrl } from "../lib/whatsapp";
import Reveal from "../components/Reveal";
import { IMAGES } from "../lib/content";

const FOOD_IMAGES = [IMAGES.food1, IMAGES.food2, IMAGES.food3, IMAGES.food4, IMAGES.food5, IMAGES.food7];

export default function Catering() {
  return (
    <section id="catering" className="relative overflow-hidden bg-charcoal px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="kicker mb-4 text-xs text-gold-light">Catering</p>
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">
            Crafted for Celebrations. <br /> Served with Care.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/65 sm:text-lg">
            Kapoor Palace offers in-house catering across both venues, allowing you to coordinate your entire
            wedding dining experience directly with our team — from elegant buffet presentation to attentive
            service on the day.
          </p>
          <a
            href={buildGenericWhatsAppUrl(
              "Hello Kapoor Palace, I would like to discuss catering requirements for my celebration."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-9 inline-block rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
          >
            Discuss Your Catering Requirements
          </a>
        </Reveal>

        <Reveal delay={150} className="grid grid-cols-3 gap-3 sm:gap-4">
          {FOOD_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`overflow-hidden rounded-sm ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              style={{ aspectRatio: i === 0 ? "1/1" : "1/1" }}
            >
              <img
                src={src}
                alt="Kapoor Palace catering presentation"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
