import { useEffect, useState } from "react";

// 0 at the top of the page, 1 after scrolling two screen heights.
const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const ratio = window.scrollY / (window.innerHeight * 2);
      setProgress(Math.min(Math.max(ratio, 0), 1));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return progress;
};

export default useScrollProgress;
