import type { CSSProperties, ReactNode } from "react";

// Scrolls its children forever. Two identical halves move by exactly one half, so the loop has no jump.
// `groupClassName` must give the same value to the gap and the right padding, e.g. "gap-4 pr-4".
type MarqueeProps = {
  // pass a function to know which half is the repeat (to keep it out of the tab order)
  children: ReactNode | ((isRepeat: boolean) => ReactNode);
  duration?: number;
  groupClassName?: string;
};

const Marquee = ({ children, duration = 20, groupClassName = "gap-4 pr-4" }: MarqueeProps) => (
  <div className="marquee-track" style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
    {[0, 1].map((copy) => (
      <div key={copy} className={`flex shrink-0 ${groupClassName}`} aria-hidden={copy === 1}>
        {typeof children === "function" ? children(copy === 1) : children}
      </div>
    ))}
  </div>
);

export default Marquee;
