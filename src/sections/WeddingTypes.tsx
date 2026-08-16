import Reveal from "../components/Reveal";
import { IMAGES } from "../lib/content";

const TYPES = [
  { title: "Weddings", img: IMAGES.ceremony5 },
  { title: "Receptions", img: IMAGES.dining3 },
  { title: "Engagements", img: IMAGES.ceremony3 },
  { title: "Ring Ceremonies", img: IMAGES.ceremony4 },
  { title: "Anniversaries", img: IMAGES.couple8 },
  { title: "Family Celebrations", img: IMAGES.ceremony1 },
  { title: "Large Social Gatherings", img: IMAGES.celebration1 },
  { title: "Corporate / Private Events", img: IMAGES.dining8 },
];

export default function WeddingTypes() {
  return (
    <section className="bg-ivory-dim px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Occasions</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">Celebrate Every Milestone</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {TYPES.map((type, i) => (
            <Reveal key={type.title} delay={(i % 4) * 100} className="group relative aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={type.img}
                alt={type.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent transition-opacity group-hover:from-charcoal/95" />
              <span className="absolute inset-x-0 bottom-0 p-5 font-serif text-lg text-ivory sm:text-xl">
                {type.title}
              </span>
              <div className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold-light/50" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
