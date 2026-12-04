import { useEffect, useRef, useState } from "react";

// Hides the header while scrolling down and shows it again while scrolling up.
// On the home page it stays visible and transparent over the hero video.
const useHeaderScroll = (isHome: boolean) => {
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;

      if (y <= 5) {
        setVisible(true);
        setAtTop(true);
        lastY.current = 0;
        return;
      }

      if (isHome) {
        setAtTop(y < vh);
        if (y < vh * 0.9) {
          setVisible(true);
          lastY.current = y;
          return;
        }
      } else {
        setAtTop(false);
      }

      setVisible(y <= lastY.current);
      lastY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return { visible, atTop };
};

export default useHeaderScroll;
