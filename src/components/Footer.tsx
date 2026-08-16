import { Link } from "react-router-dom";
import { BRAND, VENUES } from "../lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-line bg-charcoal px-5 pb-10 pt-16 text-ivory/70 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/60 font-serif text-lg text-gold-light">
              K
            </span>
            <span className="font-serif text-xl text-ivory">Kapoor Palace</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/50">
            Two grand wedding destinations in Ambala, Haryana — crafted for celebrations that deserve to be
            remembered.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <span className="text-ivory/80">{VENUES.castle.name}</span>
            <span className="text-ivory/80">{VENUES.goldenBliss.name}</span>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/#top" className="hover:text-gold-light">Home</Link></li>
            <li><Link to="/#venues" className="hover:text-gold-light">Venues</Link></li>
            <li><Link to="/#gallery" className="hover:text-gold-light">Gallery</Link></li>
            <li><Link to="/#catering" className="hover:text-gold-light">Catering</Link></li>
            <li><Link to="/#location" className="hover:text-gold-light">Location</Link></li>
            <li><Link to="/#enquiry" className="hover:text-gold-light">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Venues</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to={VENUES.castle.path} className="hover:text-gold-light">The Castle by Kapoor Palace</Link></li>
            <li><Link to={VENUES.goldenBliss.path} className="hover:text-gold-light">Golden Bliss by Kapoor Palace</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-gold-light">
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li>{BRAND.city}</li>
            <li>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                {BRAND.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="gold-divider mx-auto mt-12 max-w-7xl" />

      <p className="mx-auto mt-6 max-w-7xl text-center text-xs tracking-wide text-ivory/40 sm:text-left">
        © 2026 Kapoor Palace. All Rights Reserved.
      </p>
    </footer>
  );
}
