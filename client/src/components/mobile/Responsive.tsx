import { useSyncExternalStore, type ReactNode } from "react";
import useIsNarrowerThan from "../../hooks/useMediaQuery";

const never = () => () => {};

// Phones get their own layout. Built pages contain the desktop HTML, so on a phone it stays
// hidden until React has chosen the right one. The wrapper never changes shape, so the
// desktop layout is not remounted.
const Responsive = ({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) => {
  const ready = useSyncExternalStore(never, () => true, () => false);
  const isPhone = useIsNarrowerThan(768);

  return <div className={ready ? "contents" : "contents max-md:invisible"}>{ready && isPhone ? mobile : desktop}</div>;
};

export default Responsive;
