import { useCallback, useSyncExternalStore } from "react";

// True while the window is narrower than `width`. Use only when the markup must differ;
// otherwise prefer CSS breakpoints. Returns false during prerendering.
const useIsNarrowerThan = (width: number) => {
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener("resize", onChange);
    return () => window.removeEventListener("resize", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < width,
    () => false,
  );
};

export default useIsNarrowerThan;
