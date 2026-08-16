import { useEffect } from "react";

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function Lightbox({ src, alt, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-charcoal/95 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition hover:border-gold-light hover:text-gold-light sm:right-8 sm:top-8"
      >
        ✕
      </button>

      {onPrev && (
        <button
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition hover:border-gold-light hover:text-gold-light sm:left-8"
        >
          ‹
        </button>
      )}

      <img
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-[92vw] rounded-sm object-contain shadow-2xl"
      />

      {onNext && (
        <button
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition hover:border-gold-light hover:text-gold-light sm:right-8"
        >
          ›
        </button>
      )}

      <p className="absolute bottom-6 left-1/2 max-w-lg -translate-x-1/2 text-center text-xs tracking-wide text-ivory/60">
        {alt}
      </p>
    </div>
  );
}
