import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 90;

// Goes to the top on a new page, or to the #section named in the address.
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (!hash) {
      if (changedPage) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return undefined;
    }

    // the page may still be loading, so look for the section a few times
    let attempts = 0;
    let timer = window.setTimeout(function find() {
      const element = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top, behavior: "smooth" });
      } else if (++attempts < 20) {
        timer = window.setTimeout(find, 150);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
