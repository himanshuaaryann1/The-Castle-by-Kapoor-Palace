import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Smoothly scrolls to an in-page anchor whenever the location hash changes,
// or scrolls to top when there is none. Also runs on initial mount.
export default function useScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      // slight delay to ensure the section has rendered/mounted
      const timeout = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);
}
