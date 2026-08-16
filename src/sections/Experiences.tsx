import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { IMAGES, VENUES } from "../lib/content";

const EXPERIENCES = [
  {
    title: "Grand AC Halls",
    desc: "Elegant, comfortable and designed for large celebrations, whatever the season outside.",
    img: IMAGES.dining8,
  },
  {
    title: "In-House Catering",
    desc: "Kapoor Palace provides its own catering services, so your wedding dining is part of one complete experience.",
    img: IMAGES.food8,
  },
  {
    title: "Grand Wedding Setups",
    desc: "A sophisticated wedding atmosphere with décor and event setups suited to grand celebrations.",
    img: IMAGES.mandap1,
  },
  {
    title: "Parking Without the Stress",
    desc: "One of Ambala's largest parking facilities — designed for convenient guest arrival, even during large celebrations.",
    img: IMAGES.parkingMain,
    to: `${VENUES.castle.path}#parking`,
  },
  {
    title: "Premium Hospitality",
    desc: "Attentive service focused on guest comfort and smooth, memorable event execution.",
    img: IMAGES.celebration1,
  },
  {
    title: "Complete Celebration Experience",
    desc: "A venue where multiple wedding requirements can be handled together, under one roof.",
    img: IMAGES.ceremony2,
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Signature Experiences</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
            Everything Your Celebration Deserves
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp, i) => {
            const CardInner = (
              <>
                <div className="relative h-72 w-full overflow-hidden">
                  <img
                    src={exp.img}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-xl text-ivory">{exp.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">{exp.desc}</p>
                  {exp.to && (
                    <span className="mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-gold-light">
                      Learn More →
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold-light/50" />
              </>
            );

            return exp.to ? (
              <Reveal
                key={exp.title}
                delay={(i % 3) * 120}
                as={Link}
                to={exp.to}
                className="group relative overflow-hidden rounded-sm bg-charcoal"
              >
                {CardInner}
              </Reveal>
            ) : (
              <Reveal key={exp.title} delay={(i % 3) * 120} className="group relative overflow-hidden rounded-sm bg-charcoal">
                {CardInner}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
