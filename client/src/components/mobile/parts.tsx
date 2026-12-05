import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";

// Building blocks of the phone layout.

export const Page = ({ children }: { children: ReactNode }) => (
  // flow-root keeps the last margin inside the background, so nothing behind shows through
  <div className="popins flow-root bg-background text-[15px] leading-[1.65] text-[#171717]">{children}</div>
);

export const SectionTitle = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`fontMon self-start border-b-2 border-primary text-[21px] font-bold leading-snug ${className}`}>{children}</h2>
);

export const YellowLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`block rounded-lg bg-primary px-5 py-3.5 text-center font-semibold text-primary-foreground ${className}`}>
    {children}
  </Link>
);

// Swipeable row.
export const Rail = ({ children }: { children: ReactNode }) => (
  <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [&>*]:shrink-0 [&>*]:snap-start">{children}</div>
);

// The rounded inner corner where a title tab meets a picture.
// `at` says where the corner sits; `color` must match the background behind the picture.
export const Notch = ({ at, color, className }: { at: "top-left" | "top-right" | "bottom-left" | "bottom-right"; color: string; className: string }) => {
  // the curve is centred on the corner opposite to the one that stays filled
  const centre = { "top-left": "100% 100%", "top-right": "0 100%", "bottom-left": "100% 0", "bottom-right": "0 0" }[at];
  const style: CSSProperties = { background: `radial-gradient(circle at ${centre}, transparent 15.5px, ${color} 16px)` };
  return <span aria-hidden="true" className={`absolute h-4 w-4 ${className}`} style={style} />;
};

// Photo banner with the heading in the middle.
export const Banner = ({ image, height, position = "50% 50%", children }: { image: string; height: number; position?: string; children: ReactNode }) => (
  <section className="relative bg-ink" style={{ height }}>
    <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
    <div className="absolute inset-0 bg-black/50" />
    <div className="absolute inset-x-5 inset-y-0 flex flex-col justify-center gap-3 text-white">{children}</div>
  </section>
);
