import Reveal from "../components/Reveal";
import { IMAGES } from "../lib/content";

const STEPS = [
  { n: "01", title: "Arrival", desc: "Guests arrive to a grand entrance, elegant lighting and effortless parking.", img: IMAGES.mandap3 },
  { n: "02", title: "Venue Experience", desc: "Spacious, air-conditioned halls set the tone for a truly premium celebration.", img: IMAGES.castleInterior1 },
  { n: "03", title: "Ceremony", desc: "Traditional rituals and heartfelt moments, framed by beautiful décor.", img: IMAGES.ceremony2 },
  { n: "04", title: "Celebration", desc: "Music, dance and joy shared among family and friends.", img: IMAGES.celebration4 },
  { n: "05", title: "Dining", desc: "An elegant in-house catering experience served with care.", img: IMAGES.food8 },
  { n: "06", title: "Memories", desc: "Moments that families will treasure for a lifetime.", img: IMAGES.celebration3 },
];

export default function WeddingJourney() {
  return (
    <section id="weddings" className="bg-ivory px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">The Wedding Experience</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
            From First Arrival to Final Farewell
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={(i % 3) * 120}>
              <div className="group relative mb-5 overflow-hidden rounded-sm">
                <img
                  src={step.img}
                  alt={step.title}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 font-serif text-3xl text-ivory drop-shadow-md">{step.n}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              </div>
              <h3 className="font-serif text-xl text-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
