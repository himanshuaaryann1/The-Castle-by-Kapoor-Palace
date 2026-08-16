import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { IMAGES } from "../lib/content";
import { buildGenericWhatsAppUrl } from "../lib/whatsapp";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <img
        src={IMAGES.ceremony1}
        alt="Grand Indian wedding celebration at Kapoor Palace"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-charcoal/80" />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="kicker mb-5 text-xs text-gold-light">Kapoor Palace</p>
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">
            Your Celebration Deserves a Grand Beginning.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/75 sm:text-lg">
            Choose your venue. Tell us your date. Let's create an unforgettable celebration.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/#enquiry"
              className="btn-gold rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.03]"
            >
              Check Availability
            </Link>
            <a
              href={buildGenericWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ivory/40 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
            >
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
