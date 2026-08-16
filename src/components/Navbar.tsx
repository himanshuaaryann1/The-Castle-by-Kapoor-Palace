import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BRAND, NAV_LINKS } from "../lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-charcoal/90 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/#top" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-light/60 font-serif text-lg text-gold-light">
            K
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg tracking-wide text-ivory sm:text-xl">Kapoor Palace</span>
            <span className="hidden text-[10px] uppercase tracking-[0.3em] text-gold-light/80 sm:block">
              Ambala, Haryana
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="relative text-[13px] uppercase tracking-[0.18em] text-ivory/85 transition-colors hover:text-gold-light after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold-light after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/#enquiry"
            className="btn-gold hidden rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-deep via-gold to-gold-light px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-charcoal shadow-md transition-transform hover:scale-[1.03] lg:inline-block"
          >
            Check Availability
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`h-px w-6 bg-ivory transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-ivory transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-ivory transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-0 z-40 flex flex-col bg-charcoal/98 px-8 pt-24 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          open ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-charcoal-line pb-4 font-serif text-2xl text-ivory/90 transition-colors hover:text-gold-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/#enquiry"
          onClick={() => setOpen(false)}
          className="mt-10 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-6 py-3 text-center text-sm font-medium uppercase tracking-[0.18em] text-charcoal"
        >
          Check Availability
        </Link>
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="mt-6 text-center text-sm tracking-wide text-ivory/60"
        >
          Call {BRAND.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
